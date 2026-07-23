const SESSION_TOKEN_KEY = "notifid.session.token";
const SESSION_LAST_ACTIVITY_KEY = "notifid.session.lastActivity";
const SESSION_MERCHANT_ID_KEY = "notifid.session.merchantId";

export const INACTIVITY_TIMEOUT_MS = 12 * 60 * 60 * 1000;
export const DEMO_CREDENTIALS = [
  {
    label: "Compte principal",
    email: "demo@notifid.fr",
    password: "Notifid123!",
    merchantId: "demo-merchant",
  },
  {
    label: "Compte points",
    email: "points@notifid.fr",
    password: "NotifidPoints123!",
    merchantId: "points-merchant",
  },
];

export function startMockSession(email = "mock-session", merchantId = "demo-merchant") {
  const now = Date.now().toString();

  localStorage.setItem(SESSION_TOKEN_KEY, email);
  localStorage.setItem(SESSION_LAST_ACTIVITY_KEY, now);
  localStorage.setItem(SESSION_MERCHANT_ID_KEY, merchantId);
}

export function isValidMockCredential(email, password) {
  return DEMO_CREDENTIALS.some(
    (credential) =>
      credential.email.toLowerCase() === email.toLowerCase() &&
      credential.password === password,
  );
}

export function getMockCredential(email, password) {
  return (
    DEMO_CREDENTIALS.find(
      (credential) =>
        credential.email.toLowerCase() === email.toLowerCase() &&
        credential.password === password,
    ) ?? null
  );
}

export function getMockSessionMerchantId() {
  return localStorage.getItem(SESSION_MERCHANT_ID_KEY) || "demo-merchant";
}

export function clearMockSession() {
  localStorage.removeItem(SESSION_TOKEN_KEY);
  localStorage.removeItem(SESSION_LAST_ACTIVITY_KEY);
  localStorage.removeItem(SESSION_MERCHANT_ID_KEY);
}

export function touchSessionActivity() {
  const token = localStorage.getItem(SESSION_TOKEN_KEY);

  if (token) {
    localStorage.setItem(SESSION_LAST_ACTIVITY_KEY, Date.now().toString());
  }
}

export function hasActiveSession() {
  const token = localStorage.getItem(SESSION_TOKEN_KEY);
  const lastActivityRaw = localStorage.getItem(SESSION_LAST_ACTIVITY_KEY);

  if (!token || !lastActivityRaw) {
    return false;
  }

  const lastActivity = Number(lastActivityRaw);

  if (Number.isNaN(lastActivity)) {
    clearMockSession();
    return false;
  }

  const isExpired = Date.now() - lastActivity > INACTIVITY_TIMEOUT_MS;

  if (isExpired) {
    clearMockSession();
    return false;
  }

  return true;
}
