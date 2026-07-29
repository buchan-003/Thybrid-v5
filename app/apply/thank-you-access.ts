export const THANK_YOU_ACCESS_KEY = "thybrid:application-submitted";

export const grantThankYouAccess = () => {
  if (typeof window === "undefined") return;

  try {
    window.sessionStorage.setItem(THANK_YOU_ACCESS_KEY, "true");
  } catch {
    // If sessionStorage is unavailable, fail closed and do not grant access.
  }
};

export const hasThankYouAccess = () => {
  if (typeof window === "undefined") return false;

  try {
    return window.sessionStorage.getItem(THANK_YOU_ACCESS_KEY) === "true";
  } catch {
    return false;
  }
};
