"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Eye,
  EyeOff,
  LogOut,
  MailCheck,
  Pencil,
  Pin,
  Plus,
  Search,
  Trash2,
  User,
  X,
} from "lucide-react";
import {
  deleteApplication,
  getApplications,
  updateApplication,
} from "../server";
import { images } from "@/app/images";

type ApplicationStatus = "submitted" | "reviewed" | "contacted";
type ApplicationSource = "general" | "trainforlife";
type GHLDeliveryStatus = "pending" | "sent" | "failed" | "untracked";

type GHLDeliveryState = {
  status: Exclude<GHLDeliveryStatus, "untracked">;
  attempts?: number;
  updatedAt?: string;
  lastAttemptAt?: string;
  deliveredAt?: string;
  failedAt?: string;
  lastHttpStatus?: number;
  lastResponseBody?: string;
  lastError?: string;
};

type AdminTask = {
  id: string;
  body: string;
  createdAt: string;
  createdBy?: string;
  updatedAt?: string;
  pinned?: boolean;
};

type ApplicationEntry = {
  id: string;
  email: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
  status: ApplicationStatus;
  source: ApplicationSource;
  program: string;
  fullName: string;
  data: any;
  ghlDelivery: GHLDeliveryState | null;
};

const GENERAL_QUESTION_MAP: Record<string, string> = {
  fullName: "Full Name",
  whatsapp: "WhatsApp Number",
  countryOfResidence: "Country Of Residence",
  role: "Current Role",
  incomeBand: "Annual Income",
  timeline: "When Are You Looking To Come?",
  stayLength: "Length Of Stay",
  currentStateTags: "What Feels True Right Now?",
  whyNow: "Why Now?",
  depositReady: "Deposit Readiness",
  investmentAcknowledged: "Investment Acknowledged",
  source: "How They Heard About Thybrid",
  referrerName: "Referral Name",
};

const TRAIN_FOR_LIFE_QUESTION_MAP: Record<string, string> = {
  fullName: "Full name *",
  whatsapp: "WhatsApp with country code *",
  location: "City, country, timezone *",
  social: "Instagram or LinkedIn",
  company: "What are you building? *",
  bodySlip: "Where has your body slipped while the business grew?",
  hardestHit: "Which hits hardest right now?",
  triedBefore: "What have you tried, and why has it not stuck?",
  fullCapacity:
    "What would full capacity change for you — in the business and at home?",
  standardFit:
    "Train For Life is a standard you hold for years. Is that what you want?",
  whyNow: "Why now? What made this the moment?",
  investmentReady: "Are you ready to invest if it is the right fit?",
  healthHistory:
    "Anything I should know about your health, injuries, or training history?",
  whyYou: "Why you, for one of five spots? *",
  source: "Source",
  program: "Program",
  page: "Page",
  submittedAt: "Submitted At",
};

const hiddenDataFields = [
  "score",
  "tier",
  "tags",
  "hardGateFailed",
  "ghlDelivery",
  "adminNotes",
  "adminNotesUpdatedAt",
  "adminTasks",
  "adminTasksUpdatedAt",
];

const FontStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
        @font-face {
          font-family: 'EditorialNew';
          src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }

        @font-face {
          font-family: 'EditorialNewItalic';
          src: url('/assets/PPEditorialNew-UltralightItalic-BF644b214ff1e9b-0283fcc4a9d0e5fb.woff2') format('woff2');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }

        .f-editorial {
          font-family: 'EditorialNew', serif !important;
          -webkit-font-smoothing: antialiased;
        }

        .f-editorial-italic {
          font-family: 'EditorialNewItalic', serif !important;
          -webkit-font-smoothing: antialiased;
        }
      `,
    }}
  />
);

const statusTone: Record<ApplicationStatus, string> = {
  submitted: "border-[#9a5d21]/25 bg-[#8a5b22]/15 text-[#9a5d21]",
  reviewed: "border-[#2d6b7e]/25 bg-[#1f4f5f]/15 text-[#2d6b7e]",
  contacted: "border-[#3d7546]/25 bg-[#315b37]/15 text-[#3d7546]",
};

const ghlTone: Record<GHLDeliveryStatus, string> = {
  sent: "border-[#3d7546]/25 bg-[#315b37]/15 text-[#3d7546]",
  pending: "border-[#9a5d21]/25 bg-[#8a5b22]/15 text-[#9a5d21]",
  failed: "border-[#9a3f2d]/25 bg-[#9a3f2d]/10 text-[#9a3f2d]",
  untracked: "border-[#8c8274]/25 bg-[#8c8274]/10 text-[#62594c]",
};

const useIsMobile = () => {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 1024);

    check();
    window.addEventListener("resize", check);

    return () => window.removeEventListener("resize", check);
  }, []);

  return mobile;
};

const formatDate = (date: Date | null) => {
  if (!date) return "No date";

  return `${date.toLocaleDateString()} · ${
    date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  }`;
};

const formatDateTime = (value?: string) => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return formatDate(date);
};

const getGHLStatus = (delivery?: GHLDeliveryState | null): GHLDeliveryStatus =>
  delivery?.status || "untracked";

const formatValue = (value: unknown) => {
  if (value === true) return "Yes";
  if (value === false) return "No";
  if (value === null || value === undefined || value === "") return "—";

  return String(value);
};

const getQuestionLabel = (submission: ApplicationEntry, key: string) => {
  const map = submission.source === "trainforlife"
    ? TRAIN_FOR_LIFE_QUESTION_MAP
    : GENERAL_QUESTION_MAP;

  return map[key] || key.replace(/([A-Z])/g, " $1");
};

const getAdminNotes = (submission: ApplicationEntry) =>
  typeof submission.data?.adminNotes === "string"
    ? submission.data.adminNotes
    : "";

const createClientId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const parseTimestamp = (value?: string) => {
  if (!value) return 0;

  const timestamp = new Date(value).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
};

const sortAdminTasks = (tasks: AdminTask[]) =>
  [...tasks].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) {
      return a.pinned ? -1 : 1;
    }

    return parseTimestamp(b.createdAt) - parseTimestamp(a.createdAt);
  });

const normalizeAdminTasks = (value: unknown): AdminTask[] => {
  if (!Array.isArray(value)) return [];

  return sortAdminTasks(
    value
      .map((entry, index) => {
        if (!entry || typeof entry !== "object") return null;

        const record = entry as Record<string, unknown>;
        const body = typeof record.body === "string"
          ? record.body.trim()
          : typeof record.note === "string"
          ? record.note.trim()
          : "";

        if (!body) return null;

        const createdAt = typeof record.createdAt === "string" &&
            record.createdAt
          ? record.createdAt
          : new Date().toISOString();

        return {
          id: typeof record.id === "string" && record.id
            ? record.id
            : `legacy-${index}-${createdAt}`,
          body,
          createdAt,
          createdBy: typeof record.createdBy === "string"
            ? record.createdBy.trim()
            : "",
          updatedAt: typeof record.updatedAt === "string"
            ? record.updatedAt
            : undefined,
          pinned: Boolean(record.pinned),
        };
      })
      .filter((task): task is AdminTask => Boolean(task)),
  );
};

type SectionCardProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

const SectionCard = ({
  eyebrow,
  title,
  description,
  action,
  children,
  className = "",
}: SectionCardProps) => (
  <section
    className={`rounded-[26px] border border-[#d8d0c0] bg-[#fbf7ee] p-5 shadow-[0_18px_55px_rgba(21,19,15,0.045)] sm:p-6 ${className}`}
  >
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8c8274]">
            {eyebrow}
          </p>
        )}
        <h2 className="text-[15px] font-semibold uppercase tracking-[0.12em] text-[#15130f]">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-[620px] text-[12px] leading-relaxed text-[#62594c]">
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>

    {children}
  </section>
);

const MetricTile = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="min-w-0 rounded-[20px] border border-[#e0d8ca] bg-[#f3eee5] p-4">
    <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8c8274]">
      {label}
    </p>
    <p className="mt-2 break-words text-[13px] font-semibold leading-relaxed text-[#15130f]">
      {value}
    </p>
  </div>
);

const LoginScreen = ({ onSuccess }: { onSuccess: () => void }) => {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();

    if (password === "Thybrid1") {
      onSuccess();
      return;
    }

    setPassword("");
    setError("Incorrect password");
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#e9e4d9] px-5 py-12 text-[#15130f]">
      <FontStyles />

      <div className="w-full max-w-[430px]">
        <img
          src={images.logoMark}
          alt="Thybrid"
          className="mx-auto mb-10 w-36 drop-shadow-[0_0_2px_black]"
        />

        <div className="rounded-[30px] border border-[#d4cec0] bg-[#f7f2e9] p-7 shadow-[0_20px_70px_rgba(21,19,15,0.08)] sm:p-10">
          <p className="mb-5 text-center text-[10px] uppercase tracking-[0.32em] text-[#8c8274]">
            Admin Access
          </p>

          <h1 className="f-editorial mb-8 text-center text-[42px] leading-none sm:text-[46px]">
            Private registry
          </h1>

          <form onSubmit={submit} className="space-y-5">
            <div className="relative">
              <input
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                type={show ? "text" : "password"}
                placeholder="Password"
                className="h-14 w-full rounded-[18px] border border-[#d0c8b9] bg-[#eee9df] px-5 pr-12 text-[13px] outline-none transition focus:border-[#15130f]"
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8c8274]"
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <p className="text-center text-[11px] text-[#9a3f2d]">
                {error}
              </p>
            )}

            <button className="h-12 w-full rounded-full bg-[#15130f] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3efe5] transition hover:bg-[#2b281f]">
              Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

const StatusBadge = ({ status }: { status: ApplicationStatus }) => (
  <span
    className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] ${
      statusTone[status] || statusTone.submitted
    }`}
  >
    {status}
  </span>
);

const GHLBadge = ({ delivery }: { delivery?: GHLDeliveryState | null }) => {
  const status = getGHLStatus(delivery);

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] ${
        ghlTone[status]
      }`}
    >
      {status === "failed" && <AlertTriangle size={11} />}
      GHL {status}
    </span>
  );
};

const ApplicationListItem = ({
  item,
  active,
  onClick,
}: {
  item: ApplicationEntry;
  active: boolean;
  onClick: () => void;
}) => {
  const meta = item.source === "trainforlife"
    ? item.data?.location || item.data?.investmentReady || "Train For Life"
    : item.data?.timeline || item.data?.incomeBand || "General";
  const taskCount = normalizeAdminTasks(item.data?.adminTasks).length;

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-[22px] border p-4 text-left transition sm:p-5 ${
        active
          ? "border-[#15130f] bg-[#15130f] text-[#f3efe5] shadow-[0_18px_45px_rgba(21,19,15,0.14)]"
          : "border-[#ded6c9] bg-[#fbf7ee] hover:border-[#c9c0b0] hover:bg-[#f6f0e7]"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p
            className={`mb-2 text-[9px] font-semibold uppercase tracking-[0.2em] ${
              active ? "text-[#d8d0c0]" : "text-[#8c8274]"
            }`}
          >
            {item.program}
          </p>

          <h3 className="truncate text-[13px] font-semibold uppercase tracking-[0.11em]">
            {item.fullName}
          </h3>

          <p
            className={`mt-2 truncate text-[12px] ${
              active ? "text-[#d8d0c0]" : "text-[#62594c]"
            }`}
          >
            {item.email || "No email"}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-2">
          <StatusBadge status={item.status} />
          <GHLBadge delivery={item.ghlDelivery} />
          {taskCount > 0 && (
            <span className="inline-flex shrink-0 rounded-full border border-[#15130f]/15 bg-[#15130f]/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#15130f]">
              Tasks {taskCount}
            </span>
          )}
          {item.data?.adminNotes && (
            <span className="inline-flex shrink-0 rounded-full border border-[#6d5b3d]/25 bg-[#6d5b3d]/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#6d5b3d]">
              Notes
            </span>
          )}
        </div>
      </div>

      <p
        className={`mt-4 line-clamp-2 text-[10px] uppercase leading-relaxed tracking-[0.14em] ${
          active ? "text-[#d8d0c0]" : "text-[#8c8274]"
        }`}
      >
        {formatDate(item.createdAt)} · {meta}
      </p>
    </button>
  );
};

const AdminNotesSection = ({
  submission,
  onNotesSave,
}: {
  submission: ApplicationEntry;
  onNotesSave: (notes: string) => Promise<void>;
}) => {
  const initialNotes = getAdminNotes(submission);
  const updatedAt = typeof submission.data?.adminNotesUpdatedAt === "string"
    ? submission.data.adminNotesUpdatedAt
    : "";
  const [draft, setDraft] = useState(initialNotes);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft(initialNotes);
    setSaved(false);
    setError("");
  }, [submission.id, initialNotes]);

  const hasChanges = draft !== initialNotes;

  const save = async () => {
    setSaving(true);
    setError("");

    try {
      await onNotesSave(draft);
      setSaved(true);
    } catch {
      setError("Could not save notes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-[22px] border border-[#e0d8ca] bg-[#f3eee5] p-4 sm:p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8c8274]">
            General notes
          </p>
          <p className="mt-2 text-[12px] leading-relaxed text-[#62594c]">
            Private application notes for follow-ups, interview feedback, and payment status.
          </p>
        </div>

        <p className="shrink-0 text-[10px] uppercase tracking-[0.16em] text-[#8c8274]">
          {saved
            ? "Saved just now"
            : hasChanges
            ? "Unsaved changes"
            : updatedAt
            ? `Last saved ${formatDateTime(updatedAt)}`
            : "No notes yet"}
        </p>
      </div>

      <textarea
        value={draft}
        onChange={(event) => {
          setDraft(event.target.value);
          setSaved(false);
          setError("");
        }}
        rows={5}
        placeholder="Add internal notes about this application..."
        className="mt-4 min-h-[140px] w-full resize-y rounded-[20px] border border-[#d0c8b9] bg-[#fbf7ee] p-4 text-[13px] leading-[1.7] text-[#15130f] outline-none placeholder:text-[#8c8274] transition focus:border-[#15130f]"
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-relaxed text-[#8c8274]">
          Keep these notes internal to the admin team.
        </p>

        <button
          type="button"
          onClick={save}
          disabled={!hasChanges || saving}
          className={`shrink-0 rounded-full px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] transition ${
            hasChanges && !saving
              ? "bg-[#15130f] text-[#f3efe5] hover:bg-[#2b281f]"
              : "bg-[#d0c8b9] text-[#8c8274]"
          }`}
        >
          {saving ? "Saving..." : "Save notes"}
        </button>
      </div>

      {error && <p className="mt-3 text-[11px] text-[#9a3f2d]">{error}</p>}
    </div>
  );
};

const AdminTasksSection = ({
  submission,
  onTasksSave,
  onNotesSave,
}: {
  submission: ApplicationEntry;
  onTasksSave: (tasks: AdminTask[]) => Promise<void>;
  onNotesSave: (notes: string) => Promise<void>;
}) => {
  const tasks = normalizeAdminTasks(submission.data?.adminTasks);
  const [body, setBody] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingBody, setEditingBody] = useState("");
  const [editingBy, setEditingBy] = useState("");
  const [savingAction, setSavingAction] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setBody("");
    setEditingId(null);
    setEditingBody("");
    setEditingBy("");
    setSavingAction(null);
    setError("");
  }, [submission.id]);

  const isSaving = Boolean(savingAction);

  const saveTasks = async (nextTasks: AdminTask[], action: string) => {
    setSavingAction(action);
    setError("");

    try {
      await onTasksSave(sortAdminTasks(nextTasks));
      return true;
    } catch {
      setError("Could not save admin tasks. Please try again.");
      return false;
    } finally {
      setSavingAction(null);
    }
  };

  const addTask = async () => {
    const trimmedBody = body.trim();
    if (!trimmedBody) return;

    const now = new Date().toISOString();
    const nextTask: AdminTask = {
      id: createClientId(),
      body: trimmedBody,
      createdAt: now,
      createdBy: createdBy.trim(),
      pinned: false,
    };

    const saved = await saveTasks([nextTask, ...tasks], "add");

    if (saved) {
      setBody("");
    }
  };

  const startEdit = (task: AdminTask) => {
    setEditingId(task.id);
    setEditingBody(task.body);
    setEditingBy(task.createdBy || "");
    setError("");
  };

  const saveEdit = async (task: AdminTask) => {
    const trimmedBody = editingBody.trim();
    if (!trimmedBody) return;

    const saved = await saveTasks(
      tasks.map((entry) =>
        entry.id === task.id
          ? {
            ...entry,
            body: trimmedBody,
            createdBy: editingBy.trim(),
            updatedAt: new Date().toISOString(),
          }
          : entry
      ),
      `edit-${task.id}`,
    );

    if (saved) {
      setEditingId(null);
      setEditingBody("");
      setEditingBy("");
    }
  };

  const deleteTask = (task: AdminTask) =>
    saveTasks(tasks.filter((entry) => entry.id !== task.id), `delete-${task.id}`);

  const togglePin = (task: AdminTask) =>
    saveTasks(
      tasks.map((entry) =>
        entry.id === task.id
          ? {
            ...entry,
            pinned: !entry.pinned,
            updatedAt: new Date().toISOString(),
          }
          : entry
      ),
      `pin-${task.id}`,
    );

  return (
    <SectionCard
      eyebrow="Internal"
      title="Admin tasks & notes"
      description="Internal-only reminders, follow-ups, and coaching notes for this user's program."
      action={
        <p className="text-[10px] uppercase tracking-[0.16em] text-[#8c8274]">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          {getAdminNotes(submission) ? " · notes saved" : ""}
        </p>
      }
    >
      <div className="rounded-[22px] border border-[#e0d8ca] bg-[#f3eee5] p-4">
        <textarea
          value={body}
          onChange={(event) => {
            setBody(event.target.value);
            setError("");
          }}
          rows={3}
          placeholder="Add a reminder for the next interaction, e.g. discuss nutrition or review progress photos..."
          className="min-h-[112px] w-full resize-y rounded-[18px] border border-[#d0c8b9] bg-[#fbf7ee] p-4 text-[13px] leading-[1.7] text-[#15130f] outline-none placeholder:text-[#8c8274] transition focus:border-[#15130f]"
        />

        <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <input
            value={createdBy}
            onChange={(event) => setCreatedBy(event.target.value)}
            placeholder="Admin name (optional)"
            className="h-12 rounded-full border border-[#d0c8b9] bg-[#fbf7ee] px-4 text-[12px] outline-none transition placeholder:text-[#8c8274] focus:border-[#15130f]"
          />

          <button
            type="button"
            onClick={addTask}
            disabled={!body.trim() || isSaving}
            className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-[10px] font-semibold uppercase tracking-[0.14em] transition ${
              body.trim() && !isSaving
                ? "bg-[#15130f] text-[#f3efe5] hover:bg-[#2b281f]"
                : "bg-[#d0c8b9] text-[#8c8274]"
            }`}
          >
            <Plus size={14} />
            {savingAction === "add" ? "Adding..." : "Add task"}
          </button>
        </div>
      </div>

      {error && <p className="mt-3 text-[11px] text-[#9a3f2d]">{error}</p>}

      <div className="mt-5 space-y-3">
        {tasks.length === 0 && (
          <div className="rounded-[20px] border border-dashed border-[#d0c8b9] bg-[#f7f2e9] p-6 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8c8274]">
              No admin tasks yet
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-[#62594c]">
              Add internal reminders so the next check-in starts with clear context.
            </p>
          </div>
        )}

        {tasks.map((task) => {
          const editing = editingId === task.id;

          return (
            <article
              key={task.id}
              className={`rounded-[20px] border p-4 ${
                task.pinned
                  ? "border-[#15130f]/25 bg-[#efe7da]"
                  : "border-[#e0d8ca] bg-[#f7f2e9]"
              }`}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8c8274]">
                    {task.pinned && (
                      <span className="rounded-full border border-[#15130f]/15 bg-[#15130f]/10 px-2.5 py-1 text-[#15130f]">
                        Pinned
                      </span>
                    )}
                    <span>{formatDateTime(task.createdAt)}</span>
                    {task.createdBy && <span>By {task.createdBy}</span>}
                    {task.updatedAt && (
                      <span>Edited {formatDateTime(task.updatedAt)}</span>
                    )}
                  </div>

                  {editing
                    ? (
                      <div className="mt-3">
                        <textarea
                          value={editingBody}
                          onChange={(event) => setEditingBody(event.target.value)}
                          rows={3}
                          className="min-h-[104px] w-full resize-y rounded-[18px] border border-[#d0c8b9] bg-[#fbf7ee] p-4 text-[13px] leading-[1.7] text-[#15130f] outline-none transition focus:border-[#15130f]"
                        />

                        <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                          <input
                            value={editingBy}
                            onChange={(event) => setEditingBy(event.target.value)}
                            placeholder="Admin name (optional)"
                            className="h-11 rounded-full border border-[#d0c8b9] bg-[#fbf7ee] px-4 text-[12px] outline-none transition placeholder:text-[#8c8274] focus:border-[#15130f]"
                          />

                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => saveEdit(task)}
                              disabled={!editingBody.trim() || isSaving}
                              className={`rounded-full px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition ${
                                editingBody.trim() && !isSaving
                                  ? "bg-[#15130f] text-[#f3efe5] hover:bg-[#2b281f]"
                                  : "bg-[#d0c8b9] text-[#8c8274]"
                              }`}
                            >
                              {savingAction === `edit-${task.id}`
                                ? "Saving..."
                                : "Save"}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(null);
                                setEditingBody("");
                                setEditingBy("");
                              }}
                              className="inline-flex items-center gap-1 rounded-full border border-[#d0c8b9] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#62594c] transition hover:border-[#15130f] hover:text-[#15130f]"
                            >
                              <X size={13} /> Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                    : (
                      <p className="mt-3 whitespace-pre-wrap break-words text-[13px] leading-[1.75] text-[#15130f]">
                        {task.body}
                      </p>
                    )}
                </div>

                {!editing && (
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => togglePin(task)}
                      disabled={isSaving}
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] transition ${
                        task.pinned
                          ? "border-[#15130f] bg-[#15130f] text-[#f3efe5]"
                          : "border-[#d0c8b9] text-[#62594c] hover:border-[#15130f] hover:text-[#15130f]"
                      }`}
                    >
                      <Pin size={13} /> {task.pinned ? "Pinned" : "Pin"}
                    </button>

                    <button
                      type="button"
                      onClick={() => startEdit(task)}
                      disabled={isSaving}
                      className="inline-flex items-center gap-1 rounded-full border border-[#d0c8b9] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#62594c] transition hover:border-[#15130f] hover:text-[#15130f]"
                    >
                      <Pencil size={13} /> Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteTask(task)}
                      disabled={isSaving}
                      className="inline-flex items-center gap-1 rounded-full border border-[#9a3f2d]/25 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9a3f2d] transition hover:bg-[#9a3f2d] hover:text-white"
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 border-t border-[#e0d8ca] pt-6">
        <AdminNotesSection submission={submission} onNotesSave={onNotesSave} />
      </div>
    </SectionCard>
  );
};

const DetailPane = ({
  submission,
  onBack,
  onStatusChange,
  onNotesSave,
  onTasksSave,
  onDelete,
}: {
  submission: ApplicationEntry;
  onBack?: (() => void) | null;
  onStatusChange: (status: ApplicationStatus) => void;
  onNotesSave: (notes: string) => Promise<void>;
  onTasksSave: (tasks: AdminTask[]) => Promise<void>;
  onDelete: () => void;
}) => {
  const summaryItems = [
    submission.source === "trainforlife"
      ? ["Location", submission.data?.location || "—"]
      : ["Income", submission.data?.incomeBand || "—"],
    submission.source === "trainforlife"
      ? ["Company", submission.data?.company || "—"]
      : ["Timeline", submission.data?.timeline || "—"],
    submission.source === "trainforlife"
      ? ["Investment", submission.data?.investmentReady || "—"]
      : ["Stay", submission.data?.stayLength || "—"],
    ["WhatsApp", submission.data?.whatsapp || "—"],
  ];

  const responseEntries = Object.entries(submission.data || {})
    .filter(([key]) => !hiddenDataFields.includes(key));

  const ghlStatus = getGHLStatus(submission.ghlDelivery);

  return (
    <section className="flex min-h-[calc(100dvh-72px)] flex-col bg-[#f4efe6] lg:h-full lg:min-h-0 lg:overflow-hidden lg:rounded-[28px] lg:border lg:border-[#d4cec0]">
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 border-b border-[#d4cec0] bg-[#fbf7ee] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.18em]"
        >
          <ArrowLeft size={16} /> Back to applications
        </button>
      )}

      <div className="flex-1 overflow-y-auto p-4 sm:p-5 lg:p-6">
        <div className="space-y-5">
          <div className="rounded-[28px] border border-[#d8d0c0] bg-[#fbf7ee] p-5 shadow-[0_18px_60px_rgba(21,19,15,0.055)] sm:p-7">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
              <div className="min-w-0">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8c8274]">
                  {submission.program} Application
                </p>

                <h1 className="f-editorial max-w-[760px] break-words text-[44px] leading-[0.92] tracking-[-0.045em] text-[#15130f] sm:text-[58px] lg:text-[66px]">
                  {submission.fullName}
                </h1>

                <p className="mt-4 break-words text-[13px] leading-relaxed text-[#62594c]">
                  {submission.email || "No email"}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2 xl:justify-end">
                <StatusBadge status={submission.status} />
                <GHLBadge delivery={submission.ghlDelivery} />
                {getAdminNotes(submission) && (
                  <span className="inline-flex shrink-0 rounded-full border border-[#6d5b3d]/25 bg-[#6d5b3d]/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#6d5b3d]">
                    Notes saved
                  </span>
                )}
              </div>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {summaryItems.map(([label, value]) => (
                <MetricTile key={label as string} label={label as string} value={value as string} />
              ))}
            </div>
          </div>

          <SectionCard
            eyebrow="Workflow"
            title="Status and delivery"
            description="Update the application stage and review the GoHighLevel delivery state in one place."
          >
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(260px,0.9fr)]">
              <div className="rounded-[22px] border border-[#e0d8ca] bg-[#f3eee5] p-4">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8c8274]">
                  Application stage
                </p>

                <div className="flex flex-wrap gap-2">
                  {(["submitted", "reviewed", "contacted"] as ApplicationStatus[]).map(
                    (status) => (
                      <button
                        key={status}
                        onClick={() => onStatusChange(status)}
                        className={`rounded-full border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition sm:px-5 ${
                          submission.status === status
                            ? "border-[#15130f] bg-[#15130f] text-[#f3efe5]"
                            : "border-[#d0c8b9] bg-[#fbf7ee] text-[#62594c] hover:border-[#15130f]"
                        }`}
                      >
                        {status}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className={`rounded-[22px] border p-4 ${ghlTone[ghlStatus]}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                      GHL delivery
                    </p>
                    <p className="mt-2 text-[12px] leading-relaxed">
                      {ghlStatus === "sent"
                        ? `Delivered ${formatDateTime(submission.ghlDelivery?.deliveredAt)}`
                        : ghlStatus === "failed"
                        ? `Failed ${formatDateTime(submission.ghlDelivery?.failedAt)}`
                        : ghlStatus === "pending"
                        ? `Pending since ${formatDateTime(submission.ghlDelivery?.updatedAt)}`
                        : "Not tracked for this older submission"}
                    </p>
                  </div>

                  <p className="rounded-full border border-current/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    {submission.ghlDelivery?.attempts || 0} attempts
                  </p>
                </div>

                {(submission.ghlDelivery?.lastHttpStatus ||
                  submission.ghlDelivery?.lastError) && (
                  <div className="mt-4 space-y-2 border-t border-current/20 pt-4 text-[12px] leading-relaxed">
                    {submission.ghlDelivery?.lastHttpStatus && (
                      <p>HTTP status: {submission.ghlDelivery.lastHttpStatus}</p>
                    )}
                    {submission.ghlDelivery?.lastError && (
                      <p className="break-words">
                        Error: {submission.ghlDelivery.lastError}
                      </p>
                    )}
                    {submission.ghlDelivery?.lastResponseBody && (
                      <p className="break-words">
                        Response: {submission.ghlDelivery.lastResponseBody}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </SectionCard>

          <AdminTasksSection
            submission={submission}
            onTasksSave={onTasksSave}
            onNotesSave={onNotesSave}
          />

          <SectionCard
            eyebrow="Application"
            title="Submitted responses"
            description="All candidate answers are grouped below for quick review."
          >
            <dl className="grid gap-3 xl:grid-cols-2">
              {responseEntries.map(([key, value]) => (
                <div
                  key={key}
                  className="min-w-0 rounded-[20px] border border-[#e0d8ca] bg-[#f3eee5] p-4 sm:p-5"
                >
                  <dt className="text-[10px] font-semibold uppercase leading-relaxed tracking-[0.15em] text-[#8c8274]">
                    {getQuestionLabel(submission, key)}
                  </dt>

                  <dd className="mt-3 text-[14px] leading-[1.75] text-[#15130f]">
                    {Array.isArray(value)
                      ? (
                        <div className="flex flex-wrap gap-2">
                          {value.length > 0
                            ? value.map((item) => (
                              <span
                                key={item}
                                className="max-w-full break-words rounded-full border border-[#c9c0b0] bg-[#fbf7ee] px-3 py-1 text-[11px]"
                              >
                                {item}
                              </span>
                            ))
                            : "—"}
                        </div>
                      )
                      : <span className="break-words">{formatValue(value)}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </SectionCard>

          <SectionCard
            eyebrow="Danger zone"
            title="Remove application"
            description="Deleting a submission is permanent and cannot be undone."
            className="border-[#9a3f2d]/25 bg-[#fbf3ef]"
          >
            <button
              onClick={onDelete}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#9a3f2d]/30 bg-[#9a3f2d]/10 px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9a3f2d] transition hover:bg-[#9a3f2d] hover:text-white"
            >
              <Trash2 size={14} /> Delete Application Permanently
            </button>
          </SectionCard>
        </div>
      </div>
    </section>
  );
};

const EmptyState = () => (
  <div className="flex h-full min-h-[420px] items-center justify-center bg-[#f4efe6] px-6 text-center lg:rounded-[28px] lg:border lg:border-[#d4cec0]">
    <div className="rounded-[28px] border border-[#d8d0c0] bg-[#fbf7ee] p-10 shadow-[0_18px_60px_rgba(21,19,15,0.055)]">
      <User className="mx-auto mb-6 text-[#8c8274]" size={34} />
      <p className="text-[10px] uppercase tracking-[0.24em] text-[#8c8274]">
        Select a submission
      </p>
      <p className="mt-3 max-w-[260px] text-[12px] leading-relaxed text-[#62594c]">
        Choose an application from the queue to review details, update status, or add notes.
      </p>
    </div>
  </div>
);

const AdminPage = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [items, setItems] = useState<ApplicationEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sourceFilter, setSourceFilter] = useState<ApplicationSource>(
    "general",
  );
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | "all">(
    "all",
  );
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (sessionStorage.getItem("thybrid_admin") === "true") {
      setAuthenticated(true);
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authenticated) return;

    const load = async () => {
      setLoading(true);

      try {
        const data = await getApplications();

        const mapped = data.map((entry: any) => {
          const source: ApplicationSource =
            entry.data?.source === "trainforlife" ||
              entry.data?.page === "/trainforlife"
              ? "trainforlife"
              : "general";

          return {
            id: entry.id,
            email: entry.email,
            createdAt: entry.createdAt ? new Date(entry.createdAt) : null,
            updatedAt: entry.updatedAt ? new Date(entry.updatedAt) : null,
            status: (entry.status || "submitted") as ApplicationStatus,
            source,
            program: source === "trainforlife" ? "Train For Life" : "General",
            fullName: entry.data?.fullName || "Anonymous Candidate",
            data: entry.data || {},
            ghlDelivery: entry.data?.ghlDelivery || null,
          };
        });

        setItems(mapped);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [authenticated]);

  const currentSourceItems = useMemo(() => {
    return items.filter((item) => item.source === sourceFilter);
  }, [items, sourceFilter]);

  const filtered = useMemo(() => {
    return currentSourceItems.filter((item) => {
      const matchesStatus = statusFilter === "all" ||
        item.status === statusFilter;

      const haystack = `${item.fullName} ${item.email || ""} ${item.program} ${
        item.data?.timeline || ""
      } ${item.data?.incomeBand || ""} ${item.data?.location || ""} ${
        item.data?.company || ""
      } ${item.data?.investmentReady || ""} ${item.data?.whyYou || ""} ${
        item.data?.adminNotes || ""
      } ${
        normalizeAdminTasks(item.data?.adminTasks)
          .map((task) => `${task.body} ${task.createdBy || ""}`)
          .join(" ")
      } ${getGHLStatus(item.ghlDelivery)}`.toLowerCase();

      return matchesStatus && haystack.includes(search.toLowerCase());
    });
  }, [currentSourceItems, statusFilter, search]);

  const selected = items.find((item) => item.id === selectedId);

  useEffect(() => {
    setStatusFilter("all");
    setSearch("");

    if (isMobile) {
      setSelectedId(null);
    }
  }, [sourceFilter, isMobile]);

  useEffect(() => {
    if (isMobile) return;

    setSelectedId((current) => {
      if (current && currentSourceItems.some((item) => item.id === current)) {
        return current;
      }

      return currentSourceItems[0]?.id || null;
    });
  }, [currentSourceItems, isMobile]);

  const changeStatus = async (status: ApplicationStatus) => {
    if (!selected) return;

    const previous = items;

    setItems((current) =>
      current.map((item) =>
        item.id === selected.id ? { ...item, status } : item
      )
    );

    try {
      await updateApplication(selected.id, { status });
    } catch {
      setItems(previous);
      alert("Could not update status.");
    }
  };

  const saveNotes = async (notes: string) => {
    if (!selected) return;

    const previous = items;
    const normalizedNotes = notes.trim();
    const adminNotesUpdatedAt = new Date().toISOString();

    setItems((current) =>
      current.map((item) =>
        item.id === selected.id
          ? {
            ...item,
            data: {
              ...item.data,
              adminNotes: normalizedNotes,
              adminNotesUpdatedAt,
            },
          }
          : item
      )
    );

    try {
      await updateApplication(selected.id, {
        adminNotes: normalizedNotes,
        adminNotesUpdatedAt,
      });
    } catch (error) {
      setItems(previous);
      throw error;
    }
  };

  const saveAdminTasks = async (tasks: AdminTask[]) => {
    if (!selected) return;

    const previous = items;
    const normalizedTasks = sortAdminTasks(tasks);
    const adminTasksUpdatedAt = new Date().toISOString();

    setItems((current) =>
      current.map((item) =>
        item.id === selected.id
          ? {
            ...item,
            data: {
              ...item.data,
              adminTasks: normalizedTasks,
              adminTasksUpdatedAt,
            },
          }
          : item
      )
    );

    try {
      await updateApplication(selected.id, {
        adminTasks: normalizedTasks,
        adminTasksUpdatedAt,
      } as any);
    } catch (error) {
      setItems(previous);
      throw error;
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    const previous = items;

    setItems((current) => current.filter((item) => item.id !== deleteId));
    setSelectedId(null);

    try {
      await deleteApplication(deleteId);
    } catch {
      setItems(previous);
      alert("Could not delete application.");
    } finally {
      setDeleteId(null);
    }
  };

  const sourceTabs = [
    {
      id: "general",
      label: "General",
      count: items.filter((item) => item.source === "general").length,
    },
    {
      id: "trainforlife",
      label: "Train For Life",
      count: items.filter((item) => item.source === "trainforlife").length,
    },
  ] as const;

  const statusTabs = [
    ["all", "All", currentSourceItems.length, CheckCircle2],
    [
      "submitted",
      "Submitted",
      currentSourceItems.filter((x) => x.status === "submitted").length,
      Clock3,
    ],
    [
      "reviewed",
      "Reviewed",
      currentSourceItems.filter((x) => x.status === "reviewed").length,
      Eye,
    ],
    [
      "contacted",
      "Contacted",
      currentSourceItems.filter((x) => x.status === "contacted").length,
      MailCheck,
    ],
  ] as const;

  const activeSourceLabel = sourceFilter === "trainforlife"
    ? "Train For Life"
    : "General";

  if (!authenticated) {
    return (
      <LoginScreen
        onSuccess={() => {
          sessionStorage.setItem("thybrid_admin", "true");
          setAuthenticated(true);
        }}
      />
    );
  }

  if (loading) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-[#e9e4d9] px-5 text-center text-[10px] uppercase tracking-[0.32em] text-[#15130f]">
        Loading registry...
      </main>
    );
  }

  return (
    <>
      <FontStyles />

      <main className="min-h-dvh overflow-x-hidden bg-[#e9e4d9] text-[#15130f] lg:h-dvh lg:overflow-hidden">
        <header className="sticky top-0 z-40 border-b border-[#d4cec0] bg-[#e9e4d9]/95 backdrop-blur-md">
          <div className="flex h-[76px] items-center justify-between gap-5 px-5 sm:px-6 lg:h-20 lg:px-8">
            <div className="flex min-w-0 items-center gap-5">
              <img
                src={images.logoMark}
                alt="Thybrid"
                className="w-28 shrink-0 drop-shadow-[0_0_2px_black] sm:w-36"
              />

              <div className="hidden min-w-0 border-l border-[#d4cec0] pl-5 md:block">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8c8274]">
                  Admin dashboard
                </p>
                <p className="mt-1 text-[12px] text-[#62594c]">
                  {items.length} total applications · {activeSourceLabel} queue
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                sessionStorage.removeItem("thybrid_admin");
                setAuthenticated(false);
              }}
              className="flex shrink-0 items-center gap-2 rounded-full bg-[#15130f] px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#f3efe5] transition hover:bg-[#2b281f] sm:px-5 sm:text-[10px]"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <div className="lg:grid lg:h-[calc(100dvh-80px)] lg:grid-cols-[260px_minmax(340px,410px)_minmax(0,1fr)] lg:gap-4 lg:p-4">
          <aside className="hidden rounded-[28px] border border-[#d4cec0] bg-[#f4efe6] p-4 shadow-[0_18px_60px_rgba(21,19,15,0.045)] lg:flex lg:flex-col lg:overflow-y-auto">
            <div className="border-b border-[#d4cec0] pb-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8c8274]">
                Filters
              </p>
              <h2 className="f-editorial mt-3 text-[34px] leading-none tracking-[-0.035em]">
                Registry controls
              </h2>
            </div>

            <div className="mt-6 space-y-7">
              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8c8274]">
                  Program
                </p>

                <nav className="space-y-2">
                  {sourceTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSourceFilter(tab.id)}
                      className={`flex w-full items-center justify-between rounded-[18px] px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                        sourceFilter === tab.id
                          ? "bg-[#15130f] text-[#f3efe5] shadow-[0_14px_30px_rgba(21,19,15,0.12)]"
                          : "bg-[#fbf7ee] text-[#62594c] hover:bg-[#efe7dc]"
                      }`}
                    >
                      <span className="truncate">{tab.label}</span>
                      <span>{tab.count}</span>
                    </button>
                  ))}
                </nav>
              </div>

              <div>
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8c8274]">
                  Status
                </p>

                <nav className="space-y-2">
                  {statusTabs.map(([id, label, count, Icon]: any) => (
                    <button
                      key={id}
                      onClick={() => setStatusFilter(id)}
                      className={`flex w-full items-center justify-between rounded-[18px] px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                        statusFilter === id
                          ? "bg-[#15130f] text-[#f3efe5] shadow-[0_14px_30px_rgba(21,19,15,0.12)]"
                          : "bg-[#fbf7ee] text-[#62594c] hover:bg-[#efe7dc]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon size={14} />
                        <span className="truncate">{label}</span>
                      </span>
                      <span>{count}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            <div className="mt-auto rounded-[22px] border border-[#d8d0c0] bg-[#fbf7ee] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8c8274]">
                Current view
              </p>
              <p className="mt-3 text-[26px] font-semibold tracking-[-0.04em]">
                {filtered.length}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-[#62594c]">
                shown from {currentSourceItems.length} {activeSourceLabel} submissions
              </p>
            </div>
          </aside>

          <section
            className={`${
              selected && isMobile ? "hidden" : "flex"
            } min-h-[calc(100dvh-72px)] w-full flex-col bg-[#f4efe6] lg:h-full lg:min-h-0 lg:overflow-hidden lg:rounded-[28px] lg:border lg:border-[#d4cec0] lg:shadow-[0_18px_60px_rgba(21,19,15,0.045)]`}
          >
            <div className="border-b border-[#d4cec0] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8c8274]">
                    Candidate queue
                  </p>
                  <h2 className="mt-2 text-[16px] font-semibold uppercase tracking-[0.12em]">
                    {activeSourceLabel}
                  </h2>
                  <p className="mt-2 text-[12px] text-[#62594c]">
                    {filtered.length} shown · {currentSourceItems.length} total
                  </p>
                </div>
              </div>

              <div className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
                {sourceTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSourceFilter(tab.id)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] ${
                      sourceFilter === tab.id
                        ? "border-[#15130f] bg-[#15130f] text-[#f3efe5]"
                        : "border-[#d0c8b9] bg-[#fbf7ee] text-[#62594c]"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </div>

              <div className="relative mt-4">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8c8274]"
                  size={16}
                />

                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={`Search ${activeSourceLabel}...`}
                  className="h-12 w-full rounded-full border border-[#d0c8b9] bg-[#fbf7ee] pl-11 pr-4 text-[12px] outline-none transition focus:border-[#15130f]"
                />
              </div>

              <div className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
                {(["all", "submitted", "reviewed", "contacted"] as const).map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => setStatusFilter(item)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] ${
                        statusFilter === item
                          ? "border-[#15130f] bg-[#15130f] text-[#f3efe5]"
                          : "border-[#d0c8b9] bg-[#fbf7ee] text-[#62594c]"
                      }`}
                    >
                      {item}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 sm:p-4">
              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {filtered.map((item) => (
                    <ApplicationListItem
                      key={item.id}
                      item={item}
                      active={selectedId === item.id}
                      onClick={() => setSelectedId(item.id)}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {filtered.length === 0 && (
                <div className="px-5 py-16 text-center">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#8c8274]">
                    No submissions found
                  </p>
                  <p className="mt-3 text-[12px] text-[#62594c]">
                    Try adjusting the search or status filter.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section
            className={`${
              !selected && isMobile ? "hidden" : "block"
            } min-w-0 lg:h-full lg:overflow-hidden`}
          >
            {selected
              ? (
                <DetailPane
                  submission={selected}
                  onBack={isMobile ? () => setSelectedId(null) : null}
                  onStatusChange={changeStatus}
                  onNotesSave={saveNotes}
                  onTasksSave={saveAdminTasks}
                  onDelete={() => setDeleteId(selected.id)}
                />
              )
              : <EmptyState />}
          </section>
        </div>
      </main>

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#15130f]/70 px-5 py-8">
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="w-full max-w-[430px] rounded-[28px] border border-[#d4cec0] bg-[#f7f2e9] p-7 text-center shadow-[0_24px_80px_rgba(0,0,0,0.24)] sm:p-8"
          >
            <h2 className="f-editorial text-[42px] leading-none">
              Delete file?
            </h2>

            <p className="mt-5 text-[13px] leading-[1.7] text-[#62594c]">
              This action is permanent.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={() => setDeleteId(null)}
                className="rounded-full border border-[#d0c8b9] px-6 py-3 text-[10px] uppercase tracking-[0.16em]"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="rounded-full bg-[#9a3f2d] px-6 py-3 text-[10px] uppercase tracking-[0.16em] text-white"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default AdminPage;
