export const CONTACT_TOPICS = [
  { value: "general", label: "General", query: "general" },
  {
    value: "clinic",
    label: "Youth Sports Clinic & Academies",
    query: "clinic",
  },
  { value: "tackle", label: "Tackle Football", query: "tackle" },
  {
    value: "girls-flag",
    label: "Girls Flag Football",
    query: "girls-flag",
  },
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number]["value"];

const TOPIC_VALUES = new Set<string>(CONTACT_TOPICS.map((topic) => topic.value));

export function isContactTopic(value: string | undefined | null): value is ContactTopic {
  return typeof value === "string" && TOPIC_VALUES.has(value);
}

export function parseContactTopic(
  value: string | string[] | undefined
): ContactTopic | "" {
  const raw = Array.isArray(value) ? value[0] : value;
  return isContactTopic(raw) ? raw : "";
}

export function getContactTopicLabel(topic: ContactTopic): string {
  return CONTACT_TOPICS.find((item) => item.value === topic)?.label ?? topic;
}

export function contactHref(topic: ContactTopic): string {
  return `/contact?topic=${topic}`;
}
