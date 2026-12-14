import Image from "next/image";
import { cn } from "@/lib/utils";

export interface Leader {
  name: string;
  /** Omit when a title has not been provided. */
  title?: string;
  bio: string;
  imageUrl: string;
  /** CSS object-position so faces stay in frame under object-cover. */
  imagePosition?: string;
  /** Defaults to cover. Use contain for already-tight headshots. */
  imageFit?: "cover" | "contain";
}

interface LeadershipGridProps {
  leaders: Leader[];
  className?: string;
}

export function LeadershipGrid({ leaders, className }: LeadershipGridProps) {
  return (
    <ul className={cn("mx-auto flex max-w-4xl flex-col gap-8", className)}>
      {leaders.map((leader) => {
        const alt = leader.title
          ? `${leader.name}, ${leader.title}`
          : leader.name;
        const paragraphs = leader.bio.split("\n\n").filter(Boolean);

        return (
          <li
            key={leader.name}
            className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8"
          >
            <article className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:text-left">
              <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full bg-white/10 md:h-48 md:w-48">
                <Image
                  src={leader.imageUrl}
                  alt={alt}
                  fill
                  sizes="(max-width: 768px) 160px, 192px"
                  className={
                    leader.imageFit === "contain"
                      ? "object-contain"
                      : "object-cover"
                  }
                  style={{ objectPosition: leader.imagePosition ?? "50% 20%" }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-2xl font-bold text-white">{leader.name}</h3>
                {leader.title ? (
                  <p className="mt-1 text-sm font-medium text-accent">
                    {leader.title}
                  </p>
                ) : null}
                <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
