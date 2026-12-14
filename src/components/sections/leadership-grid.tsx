import Image from "next/image";
import { cn } from "@/lib/utils";

export interface Leader {
  name: string;
  /** Omit when a title has not been provided. */
  title?: string;
  bio?: string;
  imageUrl?: string;
  /** CSS object-position so faces stay in frame under object-cover. */
  imagePosition?: string;
  /** Defaults to cover. Use contain for already-tight headshots. */
  imageFit?: "cover" | "contain";
}

interface LeadershipGridProps {
  leaders: Leader[];
  className?: string;
}

/** Initials for the avatar fallback. Couples use the first letter of each first name. */
export function getInitials(name: string): string {
  const withoutNicknames = name.replace(/\(.*?\)/g, " ").replace(/\s+/g, " ").trim();

  if (withoutNicknames.includes("&")) {
    return withoutNicknames
      .split("&")
      .map((part) => part.trim().split(" ")[0]?.[0] ?? "")
      .join("")
      .toUpperCase()
      .slice(0, 2);
  }

  const words = withoutNicknames.split(" ").filter(Boolean);
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

function Avatar({ leader, size }: { leader: Leader; size: "sm" | "lg" }) {
  const alt = leader.title ? `${leader.name}, ${leader.title}` : leader.name;
  const dimension =
    size === "lg"
      ? "h-40 w-40 md:h-48 md:w-48"
      : "h-20 w-20";
  const initialsSize = size === "lg" ? "text-3xl md:text-4xl" : "text-xl";

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full bg-muted",
        dimension
      )}
    >
      {leader.imageUrl ? (
        <Image
          src={leader.imageUrl}
          alt={alt}
          fill
          sizes={size === "lg" ? "(max-width: 768px) 160px, 192px" : "80px"}
          className={
            leader.imageFit === "contain" ? "object-contain" : "object-cover"
          }
          style={{ objectPosition: leader.imagePosition ?? "50% 20%" }}
        />
      ) : (
        <div
          className={cn(
            "flex h-full w-full items-center justify-center font-bold text-white",
            initialsSize
          )}
          aria-hidden="true"
        >
          {getInitials(leader.name)}
        </div>
      )}
    </div>
  );
}

function FeaturedCard({ leader }: { leader: Leader }) {
  const paragraphs = (leader.bio ?? "").split("\n\n").filter(Boolean);

  return (
    <li className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
      <article className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:text-left">
        <Avatar leader={leader} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl font-bold text-white">{leader.name}</h3>
          {leader.title ? (
            <p className="mt-1 text-sm font-medium text-accent">{leader.title}</p>
          ) : null}
          {paragraphs.length > 0 ? (
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          ) : null}
        </div>
      </article>
    </li>
  );
}

function CompactCard({ leader }: { leader: Leader }) {
  return (
    <li className="w-full rounded-xl border border-white/10 bg-white/5 p-6 text-center transition-colors duration-200 hover:border-white/20 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
      <article className="flex flex-col items-center">
        <Avatar leader={leader} size="sm" />
        <h3 className="mt-4 text-lg font-bold text-white">{leader.name}</h3>
        {leader.title ? (
          <p className="mt-1 text-sm font-medium text-accent">{leader.title}</p>
        ) : null}
      </article>
    </li>
  );
}

export function LeadershipGrid({ leaders, className }: LeadershipGridProps) {
  const featured = leaders.filter((leader) => leader.bio || leader.imageUrl);
  const compact = leaders.filter((leader) => !leader.bio && !leader.imageUrl);

  return (
    <div className={cn("space-y-8", className)}>
      {featured.length > 0 ? (
        <ul className="mx-auto flex max-w-4xl flex-col gap-8">
          {featured.map((leader) => (
            <FeaturedCard key={leader.name} leader={leader} />
          ))}
        </ul>
      ) : null}
      {compact.length > 0 ? (
        <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-6">
          {compact.map((leader) => (
            <CompactCard key={leader.name} leader={leader} />
          ))}
        </ul>
      ) : null}
    </div>
  );
}
