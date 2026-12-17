import { personalInfo } from "../data/portfolioData";

export interface DeliveryPayload {
  kind: "visitor-pass" | "project-enquiry";
  name: string;
  email: string;
  role?: string;
  company?: string;
  projectType?: string;
  budget?: string;
  message: string;
}

export interface DeliveryResult {
  ok: boolean;
  provider: "formspree" | "web3forms" | "formsubmit";
  detail?: string;
}

/**
 * Submits visitor check-ins and project enquiries using Formspree or Web3Forms
 * when configured via Vite environment variables, falling back to FormSubmit AJAX.
 */
export async function submitPortfolioForm(
  payload: DeliveryPayload
): Promise<DeliveryResult> {
  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();

  const subject =
    payload.kind === "visitor-pass"
      ? `Portfolio Visitor: ${payload.name} (${payload.role || "Visitor"})`
      : `Portfolio Enquiry: ${payload.projectType || "Project"} from ${payload.name}`;

  // 1. Formspree (if configured)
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

  // 2. Web3Forms (if configured)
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

  // 3. Default FormSubmit AJAX fallback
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
