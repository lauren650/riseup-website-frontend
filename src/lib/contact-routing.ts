import type { ContactTopic } from "@/lib/contact-topics";

const DEFAULT_ADMIN_EMAIL = "admin@riseupfootball.org";
const DEFAULT_TACKLE_EMAIL = "tackle@riseupfootball.org";
const DEFAULT_GIRLS_FLAG_EMAIL = "girlsflag@riseupfootball.org";

function adminInbox(): string {
  return process.env.CONTACT_EMAIL || DEFAULT_ADMIN_EMAIL;
}

/**
 * Server-only destination for a contact-form topic.
 * Never import this module from client components.
 */
export function getContactRecipient(topic: ContactTopic): string {
  switch (topic) {
    case "tackle":
      return process.env.CONTACT_EMAIL_TACKLE || DEFAULT_TACKLE_EMAIL;
    case "girls-flag":
      return process.env.CONTACT_EMAIL_GIRLS_FLAG || DEFAULT_GIRLS_FLAG_EMAIL;
    case "clinic":
    case "general":
    default:
      return adminInbox();
  }
}
