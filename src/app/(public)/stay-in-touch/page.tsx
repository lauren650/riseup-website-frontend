import type { Metadata } from "next";
import { EditableHeroImage } from "@/components/sections/editable-hero-image";
import { NewsletterSignup } from "@/components/forms/newsletter-signup";

export const metadata: Metadata = {
  title: "Stay in the Loop | RiseUp Youth Football League",
  description:
    "Get RiseUp news, registration dates, and events in your inbox. Join our email list to stay connected with RiseUp Moore.",
};

export default function StayInTouchPage() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[calc(500px+7rem)] overflow-hidden pt-[7rem] md:min-h-[500px] md:pt-0">
        <EditableHeroImage
          contentKey="tackle_football.hero"
          src="/images/tackle-football-hero.jpg"
          alt="RiseUp Tackle Football Players"
          page="tackle-football"
          section="hero"
          mobileTranslateY="18%"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />
        <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-12 text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            Stay in the loop
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
            News, registration dates, and events — straight to your inbox.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-xl px-6">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
            <NewsletterSignup variant="full" showHeading={false} />
          </div>
        </div>
      </section>
    </>
  );
}
