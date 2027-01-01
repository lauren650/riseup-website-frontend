"use server";

import { Resend } from "resend";
import { contactSchema, ContactFormData } from "@/lib/validations/contact";
import { getResolvedTemplate } from "@/lib/actions/email-templates";
import { sendWithRetry } from "@/lib/resend";
import { checkFormSpamSignals, verifyRecaptcha } from "@/lib/spam-protection";
import { getContactRecipient } from "@/lib/contact-routing";
import { getContactTopicLabel, isContactTopic } from "@/lib/contact-topics";
import { escapeHtml } from "@/lib/email-templates";

export interface ContactFormState {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
    topic?: string[];
    subject?: string[];
    message?: string[];
  };
}

const SUCCESS_MESSAGE =
  "Thank you for your message! We'll get back to you soon.";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function submitContactForm(
  prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  console.log("[Contact] Form submission received");

  const spam = checkFormSpamSignals(formData);
  if (spam.action === "silent_drop") {
    console.warn("[Contact] Blocked spam submission:", spam.reason);
    return { success: true, message: SUCCESS_MESSAGE };
  }
  if (spam.action === "reject") {
    console.warn("[Contact] Blocked spam submission:", spam.reason);
    return { success: false, message: spam.message };
  }

  // Parse form data
  const rawData: ContactFormData = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: (formData.get("phone") as string) || undefined,
    topic: formData.get("topic") as ContactFormData["topic"],
    subject: formData.get("subject") as string,
    message: formData.get("message") as string,
    recaptchaToken: (formData.get("recaptchaToken") as string) || undefined,
  };

  // Validate with Zod
  const validationResult = contactSchema.safeParse(rawData);

  if (!validationResult.success) {
    const errors = validationResult.error.flatten().fieldErrors;
    return {
      success: false,
      message: "Please fix the errors below",
      errors: {
        name: errors.name,
        email: errors.email,
        phone: errors.phone,
        topic: errors.topic,
        subject: errors.subject,
        message: errors.message,
      },
    };
  }

  const data = validationResult.data;
  if (!isContactTopic(data.topic)) {
    return {
      success: false,
      message: "Please fix the errors below",
      errors: { topic: ["Please tell us what you need help with"] },
    };
  }

  const recaptcha = await verifyRecaptcha(data.recaptchaToken, "contact_form");
  if (!recaptcha.ok) {
    console.warn("[Contact] reCAPTCHA blocked submission:", recaptcha.reason);
    return {
      success: false,
      message: recaptcha.message,
    };
  }

  const topicLabel = getContactTopicLabel(data.topic);
  const contactEmail = getContactRecipient(data.topic);

  // Send email via Resend
  try {
    if (!resend) {
      console.warn("[Contact] RESEND_API_KEY not set - email not sent");
      console.log("[Contact] Would route topic:", data.topic);
      return {
        success: true,
        message:
          "Thank you for your message! We'll get back to you soon. (Note: Email delivery not configured - set RESEND_API_KEY in Vercel)",
      };
    }

    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "RiseUp Website <noreply@riseupfootball.org>";
    console.log("[Contact] Routing topic:", data.topic);

    const contactTmpl = await getResolvedTemplate("contact_form_to_admin", {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      phone: data.phone,
      topic: topicLabel,
    });
    const subject = contactTmpl.subject.includes(topicLabel)
      ? contactTmpl.subject
      : `[${topicLabel}] ${contactTmpl.subject}`;
    const html = contactTmpl.html.includes(topicLabel)
      ? contactTmpl.html
      : `<p><strong>Help needed with:</strong> ${escapeHtml(topicLabel)}</p>${contactTmpl.html}`;
    const { data: sendData, error: sendError } = await sendWithRetry(resend, {
      from: fromEmail,
      to: contactEmail,
      subject,
      html,
      replyTo: data.email,
    });

    if (sendError) {
      console.error("[Contact] Resend API error:", sendError);
      return {
        success: false,
        message: `Failed to send: ${sendError.message}. Check Resend dashboard and domain verification.`,
      };
    }

    console.log("[Contact] Email sent successfully, id:", sendData?.id);
    return {
      success: true,
      message: SUCCESS_MESSAGE,
    };
  } catch (error) {
    const err = error as Error;
    console.error("[Contact] Unexpected error:", err);
    return {
      success: false,
      message: `Failed to send: ${err.message || "Please try again later."}`,
    };
  }
}
