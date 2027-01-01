import Link from "next/link";
import {
  contactHref,
  type ContactTopic,
} from "@/lib/contact-topics";

export function RegistrationHelpLine({
  topic,
  className = "mt-6 text-center text-sm text-muted-foreground",
}: {
  topic: ContactTopic;
  className?: string;
}) {
  return (
    <p className={className}>
      Need help with registration?{" "}
      <Link
        href={contactHref(topic)}
        className="font-semibold text-accent underline hover:text-accent/80"
      >
        Contact us
      </Link>
      .
    </p>
  );
}
