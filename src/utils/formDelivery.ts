import { personalInfo } from "../data/portfolioData";

export interface DeliveryPayload {
  kind: "visitor-pass" | "project-enquiry";
  name: string;
  email: string;
  role?: string;
  company?: string;
  visitCount?: number;
  visitHistory?: string[];
  projectType?: string;
  budget?: string;
  message: string;
}

export interface DeliveryResult {
  ok: boolean;
  provider: "google-sheets" | "formspree" | "web3forms" | "formsubmit";
  detail?: string;
}

function formatISTTimestamp(date = new Date()): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

/**
 * Submits visitor check-ins to a private Google Sheets Apps Script webhook when configured
 * (zero emails, unlimited dashboard rows), and submits project enquiries to Formspree / Web3Forms.
 */
export async function submitPortfolioForm(
  payload: DeliveryPayload
): Promise<DeliveryResult> {
  const googleScriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL?.trim();
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();

  // 1. Private Google Sheets Visitor Log (for visitor-pass events when configured)
  if (payload.kind === "visitor-pass" && googleScriptUrl) {
    try {
      const sheetBody = JSON.stringify({
        timestampIso: new Date().toISOString(),
        istTime: formatISTTimestamp(),
        visitType:
          payload.visitCount && payload.visitCount > 1
            ? "Repeat Visitor"
            : "New Visitor",
        visitCount: payload.visitCount || 1,
        name: payload.name,
        email: payload.email,
        role: payload.role || "",
        company: payload.company || "",
        visitHistory: (payload.visitHistory || []).join(" | "),
        origin: typeof window !== "undefined" ? window.location.origin : "",
      });

      await fetch(googleScriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: sheetBody,
      });

      return { ok: true, provider: "google-sheets" };
    } catch {
      return {
        ok: false,
        provider: "google-sheets",
        detail: "Network error reaching Google Sheets webhook.",
      };
    }
  }

  const subject =
    payload.kind === "visitor-pass"
      ? `Portfolio Visitor: ${payload.name} (${payload.role || "Visitor"})`
      : `Portfolio Enquiry: ${payload.projectType || "Project"} from ${payload.name}`;

  // 2. Formspree (if configured)
  if (formspreeEndpoint) {
    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...payload,
          _subject: subject,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;
      if (response.ok) {
        return { ok: true, provider: "formspree" };
      }
      return {
        ok: false,
        provider: "formspree",
        detail: data?.error || `Formspree returned HTTP ${response.status}.`,
      };
    } catch {
      return {
        ok: false,
        provider: "formspree",
        detail: "Network error reaching Formspree endpoint.",
      };
    }
  }

  // 3. Web3Forms (if configured)
  if (web3FormsKey) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject,
          from_name: payload.name,
          name: payload.name,
          email: payload.email,
          role: payload.role || "",
          company: payload.company || "",
          project_type: payload.projectType || "",
          budget: payload.budget || "",
          message: payload.message,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;
      if (response.ok && data?.success) {
        return { ok: true, provider: "web3forms" };
      }
      return {
        ok: false,
        provider: "web3forms",
        detail: data?.message || `Web3Forms returned HTTP ${response.status}.`,
      };
    } catch {
      return {
        ok: false,
        provider: "web3forms",
        detail: "Network error reaching Web3Forms.",
      };
    }
  }

  // 4. Default FormSubmit AJAX fallback
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("email", payload.email);
  if (payload.role) formData.append("role", payload.role);
  if (payload.company) formData.append("company", payload.company);
  if (payload.projectType) formData.append("projectType", payload.projectType);
  if (payload.budget) formData.append("budget", payload.budget);
  formData.append("message", payload.message);
  formData.append("_subject", subject);
  formData.append("_template", "table");
  formData.append("_captcha", "false");

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${personalInfo.email}`,
      {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      }
    );
    const data = (await response.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null;

    if (response.ok && (data?.success === "true" || data?.success === true)) {
      return { ok: true, provider: "formsubmit" };
    }

    return {
      ok: false,
      provider: "formsubmit",
      detail: data?.message?.trim() || `FormSubmit returned HTTP ${response.status}.`,
    };
  } catch {
    return {
      ok: false,
      provider: "formsubmit",
      detail: "Unable to reach form service from this origin.",
    };
  }
}
