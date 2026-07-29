"use server";

// app/server.ts
import { v4 as uuid } from "uuid";
import { db } from "./db";

export type ApplicationStatus = "submitted" | "reviewed" | "contacted";

export type ApplicationTier =
  | "TIER 1 · PRIORITY"
  | "TIER 2 · STANDARD"
  | "TIER 3 · EDGE"
  | "WODII";

export type GHLDeliveryStatus = "pending" | "sent" | "failed";

export type GHLDeliveryState = {
  status: GHLDeliveryStatus;
  attempts: number;
  updatedAt: string;
  lastAttemptAt?: string;
  deliveredAt?: string;
  failedAt?: string;
  lastHttpStatus?: number;
  lastResponseBody?: string;
  lastError?: string;
};

export type ApplicationInput = {
  fullName: string;
  email: string;
  whatsapp: string;
  countryOfResidence?: string;
  role?: string;
  incomeBand?: string;
  timeline?: string;
  stayLength?: string;
  currentStateTags?: string[];
  whyNow?: string;
  depositReady?: string;
  investmentAcknowledged?: boolean;
  source?: string;
  referrerName?: string;

  // Legacy /apply/form fields. These are still accepted so old and current
  // form variants can flow into the same GHL webhook safely.
  energyType?: string;
  drivingReason?: string;
  interestedElements?: string[];
  trainingExperience?: string;
  preparedForEnvironment?: string;
  rebuildOrUnlock?: string;
  anythingElse?: string;
  whatAvoiding?: string;
  canStepAway?: string;
  duration?: string;
  whenJoining?: string;
  financialStanding?: string;
  howDidYouHear?: string;
  currentStandard?: string;
  whyYouBelong?: string;
  occupation?: string;
  howToFeel?: string;
  highPerformanceMeaning?: string;
  openToSchedule?: string;
  openToVideoCall?: string;

  [key: string]: unknown;
};

export type TrainForLifeApplicationInput = {
  fullName: string;
  email: string;
  whatsapp: string;
  location: string;
  social: string;
  company: string;
  bodySlip: string;
  hardestHit: string;
  triedBefore: string;
  fullCapacity: string;
  standardFit: string;
  whyNow: string;
  investmentReady: string;
  healthHistory: string;
  whyYou: string;
};

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
type JsonRecord = { [key: string]: JsonValue };

type NormalizedApplicationInput = {
  fullName: string;
  email: string;
  whatsapp: string;
  countryOfResidence: string;
  role: string;
  incomeBand: string;
  timeline: string;
  stayLength: string;
  currentStateTags: string[];
  whyNow: string;
  depositReady: string;
  investmentAcknowledged: boolean;
  source: string;
  referrerName: string;
  pageUrl: string;
  formVariant: "general_application" | "legacy_apply_form";
};

const GHL_WEBHOOK_URL =
  "https://services.leadconnectorhq.com/hooks/Q1Hw7xq3hbdQtJeehyez/webhook-trigger/7d81000e-841a-4eee-b5ac-9616676bcdd3";

const rolePoints: Record<string, number> = {
  "Founder / Business Owner": 5,
  "C-Suite Executive (CEO, CFO, CTO, COO)": 5,
  "Investor / Private Wealth": 4,
  "Professional Athlete / Competitor": 4,
  "Senior Leader / VP / Director": 3,
  "Self-Employed / Freelance Professional": 2,
  "Employee / Mid-Level Manager": 1,
  Other: 1,
};

const incomePoints: Record<string, number> = {
  "$500k+": 10,
  "$250k - $500k": 7,
  "$100k - $250k": 4,
};

const timelinePoints: Record<string, number> = {
  "Within 30 days": 5,
  "Within 60 days": 3,
  "Within 90 days": 2,
  "3 to 6 months out": 1,
  "Just exploring": 0,
};

const stayPoints: Record<string, number> = {
  "28+ days": 5,
  "21 days": 4,
  "14 days": 3,
  "7 days": 1,
  "Not sure yet": 0,
};

const depositPoints: Record<string, number> = {
  "Yes — ready to move forward if accepted": 3,
  "Yes — I'd need a few days to arrange": 1,
  "Not yet — still evaluating": 0,
};

const asText = (value: unknown) => {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.trim();
  return String(value).trim();
};

const asStringArray = (value: unknown) => {
  if (Array.isArray(value)) {
    return value.map(asText).filter(Boolean);
  }

  const text = asText(value);
  return text ? [text] : [];
};

const stripUndefined = <T>(value: T): T => {
  if (Array.isArray(value)) {
    return value
      .map((item) => stripUndefined(item))
      .filter((item) => item !== undefined) as T;
  }

  if (value && typeof value === "object" && !(value instanceof Date)) {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([, entryValue]) => entryValue !== undefined)
        .map(([key, entryValue]) => [key, stripUndefined(entryValue)]),
    ) as T;
  }

  return value;
};

const toJsonValue = (value: unknown): JsonValue | undefined => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (["string", "number", "boolean"].includes(typeof value)) {
    return value as JsonPrimitive;
  }
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) {
    return value
      .map((item) => toJsonValue(item))
      .filter((item): item is JsonValue => item !== undefined);
  }
  if (typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .map(([key, entryValue]) => [key, toJsonValue(entryValue)] as const)
        .filter(([, entryValue]) => entryValue !== undefined),
    ) as JsonRecord;
  }

  return String(value);
};

const toJsonRecord = (value: Record<string, unknown>): JsonRecord =>
  toJsonValue(value) as JsonRecord;

const truncate = (value: string, maxLength = 1600) =>
  value.length > maxLength ? `${value.slice(0, maxLength)}…` : value;

const splitName = (fullName: string) => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  const firstName = parts.shift() || "";

  return {
    firstName,
    lastName: parts.join(" "),
  };
};

const normalizeTimeline = (value: unknown) => {
  const text = asText(value);

  const aliases: Record<string, string> = {
    "1–3 months": "Within 90 days",
    "1-3 months": "Within 90 days",
    "3–6 months": "3 to 6 months out",
    "3-6 months": "3 to 6 months out",
  };

  return aliases[text] || text;
};

const normalizeStayLength = (value: unknown) => {
  const text = asText(value);

  const aliases: Record<string, string> = {
    "7 Days": "7 days",
    "14 Days": "14 days",
    "21 Days": "21 days",
    Custom: "Not sure yet",
  };

  return aliases[text] || text;
};

const normalizeDepositReady = (value: unknown) => {
  const text = asText(value);

  const aliases: Record<string, string> = {
    "I am financially prepared": "Yes — ready to move forward if accepted",
    "Need more details": "Not yet — still evaluating",
    "This is not within my means": "Not yet — still evaluating",
  };

  return aliases[text] || text;
};

const normalizeApplication = (
  data: ApplicationInput,
): NormalizedApplicationInput => {
  const hasLegacyFields = Boolean(
    asText(data.energyType) ||
      asText(data.drivingReason) ||
      asText(data.financialStanding) ||
      asText(data.howDidYouHear) ||
      asStringArray(data.interestedElements).length,
  );

  return {
    fullName: asText(data.fullName),
    email: asText(data.email),
    whatsapp: asText(data.whatsapp),
    countryOfResidence: asText(data.countryOfResidence),
    role: asText(data.role) || asText(data.occupation) ||
      asText(data.energyType),
    incomeBand: asText(data.incomeBand),
    timeline: normalizeTimeline(data.timeline || data.whenJoining),
    stayLength: normalizeStayLength(data.stayLength || data.duration),
    currentStateTags: asStringArray(data.currentStateTags).length
      ? asStringArray(data.currentStateTags)
      : asStringArray(data.interestedElements),
    whyNow: asText(data.whyNow) || asText(data.drivingReason),
    depositReady: normalizeDepositReady(
      data.depositReady || data.financialStanding,
    ),
    investmentAcknowledged: data.investmentAcknowledged === true ||
      Boolean(asText(data.financialStanding)),
    source: asText(data.source) || asText(data.howDidYouHear),
    referrerName: asText(data.referrerName),
    pageUrl: hasLegacyFields
      ? "https://thybridtraining.com/apply/form"
      : "https://thybridtraining.com/apply",
    formVariant: hasLegacyFields ? "legacy_apply_form" : "general_application",
  };
};

const createPendingGHLDelivery = (): GHLDeliveryState => ({
  status: "pending",
  attempts: 0,
  updatedAt: new Date().toISOString(),
});

const getRecordData = (record: { data?: unknown } | null | undefined) => {
  if (
    record?.data && typeof record.data === "object" &&
    !Array.isArray(record.data)
  ) {
    return record.data as Record<string, unknown>;
  }

  return {};
};

class GHLWebhookError extends Error {
  httpStatus?: number;
  responseBody?: string;

  constructor(
    message: string,
    options?: { httpStatus?: number; responseBody?: string },
  ) {
    super(message);
    this.name = "GHLWebhookError";
    this.httpStatus = options?.httpStatus;
    this.responseBody = options?.responseBody;
  }
}

const scoreApplication = (data: ApplicationInput) => {
  const normalized = normalizeApplication(data);
  const hardGateFailed = normalized.incomeBand === "Under $100k" ||
    normalized.incomeBand === "Prefer not to disclose";

  let score = 0;

  score += incomePoints[normalized.incomeBand] || 0;
  score += rolePoints[normalized.role] || 0;
  score += timelinePoints[normalized.timeline] || 0;
  score += stayPoints[normalized.stayLength] || 0;
  score += depositPoints[normalized.depositReady] || 0;

  if (normalized.source === "Referral from a friend or previous client") {
    score += 3;
  }

  if (
    normalized.currentStateTags.includes(
      "I'm preparing for a specific event or challenge",
    )
  ) {
    score += 2;
  }

  if (normalized.whyNow.length > 200) score += 1;

  let tier: ApplicationTier = "WODII";

  if (!hardGateFailed) {
    if (score >= 22) tier = "TIER 1 · PRIORITY";
    else if (score >= 15) tier = "TIER 2 · STANDARD";
    else if (score >= 10) tier = "TIER 3 · EDGE";
  }

  const tags = [
    hardGateFailed || score < 10 ? "wodii" : null,
    normalized.incomeBand === "Prefer not to disclose"
      ? "undisclosed_income"
      : null,
    tier === "TIER 1 · PRIORITY" ? "HV" : null,
    tier === "TIER 2 · STANDARD" ? "Qualified" : null,
    tier === "TIER 3 · EDGE" ? "Review" : null,
  ].filter((tag): tag is string => Boolean(tag));

  return {
    score,
    tier,
    hardGateFailed: hardGateFailed || score < 10,
    tags,
  };
};

const postToGHL = async (payload: Record<string, unknown>) => {
  const response = await fetch(GHL_WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(stripUndefined(payload)),
  });

  const responseBody = await response.text().catch(() => "");

  if (!response.ok) {
    throw new GHLWebhookError(
      `GHL webhook failed: ${response.status} ${responseBody}`,
      { httpStatus: response.status, responseBody },
    );
  }

  if (responseBody) {
    try {
      const parsed = JSON.parse(responseBody) as {
        status?: unknown;
        message?: unknown;
      };
      const status = asText(parsed.status || parsed.message);

      if (status.toLowerCase().startsWith("error")) {
        throw new GHLWebhookError(`GHL webhook returned error: ${status}`, {
          httpStatus: response.status,
          responseBody,
        });
      }
    } catch (error) {
      if (error instanceof GHLWebhookError) throw error;
    }
  }

  return {
    httpStatus: response.status,
    responseBody,
  };
};

const buildGHLDelivery = (
  status: GHLDeliveryStatus,
  attempts: number,
  attemptStartedAt: string,
  result?: { httpStatus?: number; responseBody?: string; error?: unknown },
): GHLDeliveryState => {
  const now = new Date().toISOString();
  const error = result?.error;
  const responseBody = result?.responseBody ||
    (error instanceof GHLWebhookError ? error.responseBody : undefined);

  return stripUndefined({
    status,
    attempts,
    updatedAt: now,
    lastAttemptAt: attemptStartedAt,
    deliveredAt: status === "sent" ? now : undefined,
    failedAt: status === "failed" ? now : undefined,
    lastHttpStatus: result?.httpStatus ||
      (error instanceof GHLWebhookError ? error.httpStatus : undefined),
    lastResponseBody: responseBody ? truncate(responseBody) : undefined,
    lastError: error
      ? truncate(error instanceof Error ? error.message : String(error))
      : undefined,
  });
};

const saveGHLDelivery = async (
  id: string,
  delivery: GHLDeliveryState,
) => {
  try {
    const [existing] = await db.applications.read({ where: { id }, limit: 1 });
    if (!existing) return;

    const existingData = getRecordData(existing);

    await db.applications.update({
      where: { id },
      set: {
        data: toJsonRecord({
          ...existingData,
          ghlDelivery: delivery,
        }),
        updatedAt: new Date(),
      },
    });
  } catch (error) {
    console.error("Failed to persist GHL delivery status:", error);
  }
};

const sendTrackedGHLWebhook = async ({
  recordId,
  payload,
  logLabel,
}: {
  recordId: string;
  payload: Record<string, unknown>;
  logLabel: string;
}) => {
  const [existing] = await db.applications.read({
    where: { id: recordId },
    limit: 1,
  });
  const existingData = getRecordData(existing);
  const existingDelivery = existingData.ghlDelivery as
    | Partial<GHLDeliveryState>
    | undefined;
  const attempts = Number(existingDelivery?.attempts || 0) + 1;
  const attemptStartedAt = new Date().toISOString();

  await saveGHLDelivery(
    recordId,
    buildGHLDelivery("pending", attempts, attemptStartedAt),
  );

  try {
    const result = await postToGHL(payload);

    await saveGHLDelivery(
      recordId,
      buildGHLDelivery("sent", attempts, attemptStartedAt, {
        httpStatus: result.httpStatus,
        responseBody: result.responseBody,
      }),
    );
  } catch (error) {
    await saveGHLDelivery(
      recordId,
      buildGHLDelivery("failed", attempts, attemptStartedAt, { error }),
    );

    console.error(`Failed to send ${logLabel} to GHL:`, error);
  }
};

const buildGeneralApplicationPayload = ({
  data,
  recordId,
  score,
  tier,
  hardGateFailed,
  tags,
}: {
  data: ApplicationInput;
  recordId: string;
  score: number;
  tier: ApplicationTier;
  hardGateFailed: boolean;
  tags: string[];
}) => {
  const normalized = normalizeApplication(data);
  const { firstName, lastName } = splitName(normalized.fullName);
  const allTags = Array.from(
    new Set(
      [
        "thybrid-lead",
        "thybrid-application",
        normalized.formVariant === "legacy_apply_form"
          ? "legacy-apply-form"
          : null,
        ...tags,
      ].filter((tag): tag is string => Boolean(tag)),
    ),
  );
  const rawApplicationJson = JSON.stringify(stripUndefined(data));

  return stripUndefined({
    form_name: "Thybrid Application",
    form_type: normalized.formVariant,
    page_url: normalized.pageUrl,
    submitted_at: new Date().toISOString(),
    application_id: recordId,

    full_name: normalized.fullName,
    name: normalized.fullName,
    first_name: firstName,
    last_name: lastName,
    email: normalized.email,
    phone: normalized.whatsapp,
    whatsapp: normalized.whatsapp,
    country: normalized.countryOfResidence,
    country_of_residence: normalized.countryOfResidence,

    role: normalized.role,
    income_band: normalized.incomeBand,
    timeline: normalized.timeline,
    stay_length: normalized.stayLength,
    current_state_tags: normalized.currentStateTags,
    current_state_tags_text: normalized.currentStateTags.join(", "),
    why_now: normalized.whyNow,
    deposit_ready: normalized.depositReady,
    investment_acknowledged: normalized.investmentAcknowledged,
    source: normalized.source,
    referrer_name: normalized.referrerName,

    // Legacy /apply/form fields. These keep the GHL workflow usable for both
    // form variants and make future field mapping/backfill easier.
    energy_type: asText(data.energyType),
    driving_reason: asText(data.drivingReason),
    interested_elements: asStringArray(data.interestedElements),
    interested_elements_text: asStringArray(data.interestedElements).join(", "),
    training_experience: asText(data.trainingExperience),
    prepared_for_environment: asText(data.preparedForEnvironment),
    rebuild_or_unlock: asText(data.rebuildOrUnlock),
    anything_else: asText(data.anythingElse),
    what_avoiding: asText(data.whatAvoiding),
    can_step_away: asText(data.canStepAway),
    duration: asText(data.duration),
    when_joining: asText(data.whenJoining),
    financial_standing: asText(data.financialStanding),
    how_did_you_hear: asText(data.howDidYouHear),
    current_standard: asText(data.currentStandard),
    why_you_belong: asText(data.whyYouBelong),
    open_to_schedule: asText(data.openToSchedule),
    open_to_video_call: asText(data.openToVideoCall),

    qualification_score: score,
    tier,
    hard_gate_failed: hardGateFailed,
    tags: allTags,
    tags_text: allTags.join(", "),
    raw_application_json: rawApplicationJson,
  });
};

const buildTrainForLifeApplicationPayload = ({
  data,
  recordId,
}: {
  data: TrainForLifeApplicationInput;
  recordId: string;
}) => {
  const { firstName, lastName } = splitName(data.fullName);
  const tags = [
    "thybrid-lead",
    "train-for-life",
    "coaching-lead",
    "coaching-qualified-founder",
  ];

  return stripUndefined({
    form_name: "Train For Life Application",
    form_type: "trainforlife_application",
    page_url: "https://thybridtraining.com/trainforlife",
    submitted_at: new Date().toISOString(),
    application_id: recordId,

    full_name: data.fullName,
    name: data.fullName,
    first_name: firstName,
    last_name: lastName,
    email: data.email,
    phone: data.whatsapp,
    whatsapp: data.whatsapp,
    location: data.location,
    social: data.social,
    company: data.company,
    body_slip: data.bodySlip,
    hardest_hit: data.hardestHit,
    tried_before: data.triedBefore,
    full_capacity: data.fullCapacity,
    standard_fit: data.standardFit,
    why_now: data.whyNow,
    investment_ready: data.investmentReady,
    health_history: data.healthHistory,
    why_you: data.whyYou,

    source: "trainforlife",
    program: "Train For Life",
    tags,
    tags_text: tags.join(", "),
    raw_application_json: JSON.stringify(stripUndefined(data)),
  });
};

const buildGeneralRecordData = (
  data: ApplicationInput,
  result: ReturnType<typeof scoreApplication>,
) => {
  const normalized = normalizeApplication(data);

  return stripUndefined({
    ...data,
    fullName: normalized.fullName,
    whatsapp: normalized.whatsapp,
    countryOfResidence: normalized.countryOfResidence || undefined,
    role: normalized.role || undefined,
    incomeBand: normalized.incomeBand || undefined,
    timeline: normalized.timeline || undefined,
    stayLength: normalized.stayLength || undefined,
    currentStateTags: normalized.currentStateTags.length
      ? normalized.currentStateTags
      : undefined,
    whyNow: normalized.whyNow || undefined,
    depositReady: normalized.depositReady || undefined,
    investmentAcknowledged: normalized.investmentAcknowledged,
    source: normalized.source || undefined,
    referrerName: normalized.referrerName || undefined,
    page: normalized.formVariant === "legacy_apply_form"
      ? "/apply/form"
      : "/apply",
    formVariant: normalized.formVariant,
    score: result.score,
    tier: result.tier,
    tags: result.tags,
    hardGateFailed: result.hardGateFailed,
    ghlDelivery: createPendingGHLDelivery(),
  });
};

export const createApplication = async (data: ApplicationInput) => {
  const result = scoreApplication(data);
  const { email, ...rest } = data;
  const normalized = normalizeApplication(data);
  const recordId = uuid();

  const record = await db.applications.create({
    id: recordId,
    email: normalized.email || asText(email) || null,
    data: toJsonRecord(
      buildGeneralRecordData(rest as ApplicationInput, result),
    ),
    createdAt: new Date(),
    updatedAt: new Date(),
    status: "submitted",
  });

  await sendTrackedGHLWebhook({
    recordId,
    payload: buildGeneralApplicationPayload({
      data,
      recordId,
      score: result.score,
      tier: result.tier,
      hardGateFailed: result.hardGateFailed,
      tags: result.tags,
    }),
    logLabel: "application",
  });

  return { record, ...result };
};

export const createTrainForLifeApplication = async (
  data: TrainForLifeApplicationInput,
) => {
  const { email, ...rest } = data;
  const recordId = uuid();

  const record = await db.applications.create({
    id: recordId,
    email: email || null,
    data: toJsonRecord(stripUndefined({
      ...rest,
      source: "trainforlife",
      program: "Train For Life",
      page: "/trainforlife",
      tags: ["coaching-lead", "coaching-qualified-founder"],
      submittedAt: new Date().toISOString(),
      ghlDelivery: createPendingGHLDelivery(),
    })),
    createdAt: new Date(),
    updatedAt: new Date(),
    status: "submitted",
  });

  await sendTrackedGHLWebhook({
    recordId,
    payload: buildTrainForLifeApplicationPayload({
      data,
      recordId,
    }),
    logLabel: "Train For Life application",
  });

  return { record };
};

export const getApplications = async (filters?: { email?: string }) => {
  return await db.applications.read({
    where: filters?.email ? { email: filters.email } : {},
    order: { createdAt: "desc" },
    limit: 3000,
  });
};

export const updateApplication = async (
  id: string,
  updates: Partial<
    & ApplicationInput
    & TrainForLifeApplicationInput
    & {
      status?: ApplicationStatus;
      email?: string;
    }
  >,
) => {
  const [existing] = await db.applications.read({ where: { id }, limit: 1 });
  if (!existing) throw new Error("Application not found");

  const { email, status, ...dataUpdates } = updates;

  return await db.applications.update({
    where: { id },
    set: {
      email: email !== undefined ? email : existing.email,
      data: toJsonRecord({
        ...getRecordData(existing),
        ...dataUpdates,
      }),
      updatedAt: new Date(),
      status: status ?? existing.status,
    },
  });
};

export const deleteApplication = async (id: string) => {
  try {
    const deleted = await db.applications.delete({ where: { id } });

    return { success: true, data: deleted };
  } catch (error) {
    console.error("Failed to delete application:", error);

    return { success: false, message: "Database error." };
  }
};
