import type { Metadata } from "next";
import Link from "next/link";
import { LeadershipGrid } from "@/components/sections/leadership-grid";
import { EditableHeroImage } from "@/components/sections/editable-hero-image";
import { SubNavigation } from "@/components/ui/sub-navigation";
import { boardMembers, programTeam } from "@/lib/team";
import { REGISTER_ENDZONE_URL } from "@/lib/site-config";
import { getImageContent } from "@/lib/content/queries";

export const metadata: Metadata = {
  title: "About RiseUp Moore | RiseUp Youth Football League",
  description:
    "RiseUp Moore is a 501(c)(3) nonprofit youth tackle and girls flag football league in Moore County, NC. Learn about our mission, the Rise Up Way, and how to register at Endzone.",
};

const subNavItems = [
  { id: "who-we-are", label: "Who We Are" },
  { id: "rise-up-way", label: "The Rise Up Way" },
  { id: "programs", label: "Programs" },
  { id: "safety", label: "Safety" },
  { id: "our-team", label: "Our Team" },
];

const riseUpWay = [
  {
    letter: "R",
    title: "Resilience",
    description:
      "Learning resilience through overcoming challenges in the face of adversity.",
  },
  {
    letter: "I",
    title: "Integrity",
    description:
      "Practicing integrity by focusing on character and moral responsibility.",
  },
  {
    letter: "S",
    title: "Social Intelligence",
    description:
      "Developing social intelligence by adapting and integrating as part of a team.",
  },
  {
    letter: "E",
    title: "Emotional Regulation",
    description:
      "Driving emotional regulation by requiring appropriate behaviors and responses in context of the environment.",
  },
];

const programs = [
  {
    href: "/flag-football",
    title: "Girl's Flag Football",
    description:
      "RiseUp Moore Girls Flag Football is officially aligned with the NFL FLAG program — a fun, supportive environment built on confidence, competition, and community.",
  },
  {
    href: "/tackle-football",
    title: "Tackle Football",
    description:
      "A developmental youth tackle football league in Moore County. Competitive play with character development, safety-first protocols, and certified coaching.",
  },
  {
    href: "/academies-clinics",
    title: "Academies & Clinics",
    description:
      "Specialized training including the Youth Sports Clinic, Football Training Academy, and Girls Performance Academy.",
  },
  {
    href: "/north-moore",
    title: "North Moore",
    description:
      "Now bringing RiseUp to North Moore families, with new 10U and 12U teams joining the RiseUp Moore league.",
  },
];

const safetyItems = [
  {
    what: "Background checks",
    who: "All coaches and volunteers",
    how: "Ankored",
  },
  {
    what: "USA Football certification",
    who: "All coaches",
    how: "USA Football",
  },
  {
    what: "Concussion training",
    who: "All coaches",
    how: "Heads Up concussion prevention & recognition",
  },
  {
    what: "Size-matched play",
    who: "All players",
    how: "Players face similar-sized opponents",
  },
  {
    what: "Developmental model",
    who: "All players",
    how: "Proper technique and safety fundamentals",
  },
];

const endzoneLinkClassName =
  "font-semibold text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:text-accent/80 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black rounded-sm";

const endzoneButtonClassName =
  "inline-flex items-center rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black";

export default async function AboutPage() {
  const earthBackground = await getImageContent(
    "scroll_reveal.earth_background"
  );

  return (
    <>
      <section className="relative h-[60vh] min-h-[calc(500px+7rem)] md:min-h-[500px] overflow-hidden pt-[7rem] md:pt-0">
        <EditableHeroImage
          contentKey="about.hero"
          src="/images/tackle-football-hero.jpg"
          alt="RiseUp Moore youth football"
          page="about"
          section="hero"
          mobileTranslateY="18%"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-12 text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            About RiseUp Moore
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">
            A 501(c)(3) youth tackle and girls flag football league in Moore
            County, NC
          </p>
        </div>
      </section>

      <SubNavigation
        items={subNavItems}
        showRegisterButton
        registerLink={REGISTER_ENDZONE_URL}
        registerLabel="Register at Endzone"
      />

      <section className="relative flex min-h-[50vh] items-center overflow-hidden py-16 md:min-h-[60vh] md:py-24">
        {earthBackground.url && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${earthBackground.url})` }}
            role="img"
            aria-label={earthBackground.alt}
          />
        )}
        <div className="absolute inset-0 bg-black/75" />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <p className="text-2xl font-bold uppercase leading-tight tracking-tight text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] md:text-4xl lg:text-5xl">
            Building the greatest generation that has ever existed in the
            history of the world.
          </p>
        </div>
      </section>

      <section
        id="who-we-are"
        className="scroll-mt-52 pt-24 pb-16 md:scroll-mt-56 md:pt-28 md:pb-24"
      >
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-8 text-center text-3xl font-bold text-white md:text-4xl">
            Who We Are
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              RiseUp Moore is a 501(c)(3) nonprofit providing free or
              reduced-cost developmental youth tackle football to improve the
              mental and physical wellness of children in Moore County.
            </p>
            <p>
              We also run RiseUp Moore Girls Flag Football, officially aligned
              with the{" "}
              <a
                href="https://nflflag.com"
                target="_blank"
                rel="noopener noreferrer"
                className={endzoneLinkClassName}
              >
                NFL FLAG program
              </a>
              , in a supportive environment built on confidence, competition,
              and community.
            </p>
            <p>
              Football isn&apos;t just a sport — it&apos;s our tool to teach
              discipline, teamwork, and resilience.
            </p>
            <p>
              Families register through RiseUp EndZone at{" "}
              <Link
                href={REGISTER_ENDZONE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={endzoneLinkClassName}
              >
                endzone.riseupfootball.org
              </Link>
              . No family should miss out because of cost. Ask us about
              scholarships.
            </p>
          </div>
        </div>
      </section>

      <section
        id="rise-up-way"
        className="scroll-mt-52 bg-white/5 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            The Rise Up Way
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-muted-foreground">
            Football isn&apos;t just a sport — it&apos;s our tool to teach
            discipline, teamwork, and resilience.
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {riseUpWay.map((value) => (
              <div
                key={value.letter}
                className="group rounded-xl border border-white/10 bg-background p-6 text-center transition-all duration-300 hover:border-accent/50 hover:bg-white/10"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-3xl font-bold text-white">
                  {value.letter}
                </div>
                <h3 className="text-xl font-bold text-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          <blockquote className="mx-auto mt-12 max-w-3xl rounded-xl border border-accent/30 bg-accent/5 p-6 md:p-8">
            <p className="text-lg leading-relaxed text-white">
              &ldquo;I was not expecting the character development that we saw
              in our son during the Rise Up season. Manners, encouraging others,
              leading prayers, and overall boldness. These things are priceless.
              His athleticism also increased, but honestly even if it
              didn&apos;t we&apos;d be just as happy!&rdquo;
            </p>
            <footer className="mt-4 text-sm font-semibold text-muted-foreground">
              — RiseUp parent
            </footer>
          </blockquote>
        </div>
      </section>

      <section
        id="programs"
        className="scroll-mt-52 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            Our Programs
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-muted-foreground">
            Youth tackle football, girls flag football, and specialized training
            in Moore County.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {programs.map((program) => (
              <Link
                key={program.href}
                href={program.href}
                className="rounded-xl border border-white/10 bg-white/5 p-6 transition-colors duration-200 hover:border-accent/50 md:p-8"
              >
                <h3 className="text-xl font-bold text-white">{program.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {program.description}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-accent">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="safety"
        className="scroll-mt-52 bg-white/5 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            Safety First
          </h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground">
            RiseUp Moore is committed to player safety above all else.
          </p>

          <div className="grid gap-4 md:hidden">
            {safetyItems.map((item) => (
              <div
                key={item.what}
                className="rounded-xl border border-white/10 bg-background p-6"
              >
                <h3 className="font-semibold text-white">{item.what}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  <span className="font-medium text-white/80">Who: </span>
                  {item.who}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  <span className="font-medium text-white/80">How: </span>
                  {item.how}
                </p>
              </div>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-xl border border-white/10 bg-background md:block">
            <table className="w-full text-left">
              <caption className="sr-only">
                Safety practices, who they apply to, and how they are delivered
              </caption>
              <thead>
                <tr className="border-b border-white/10">
                  <th
                    scope="col"
                    className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-accent"
                  >
                    What we do
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-accent"
                  >
                    Who
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-accent"
                  >
                    How
                  </th>
                </tr>
              </thead>
              <tbody>
                {safetyItems.map((item) => (
                  <tr
                    key={item.what}
                    className="border-b border-white/10 last:border-0"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 font-semibold text-white"
                    >
                      {item.what}
                    </th>
                    <td className="px-6 py-4 text-muted-foreground">
                      {item.who}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {item.how}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Preview only: this page is not linked from nav or footer. */}
      <section
        id="our-team"
        className="scroll-mt-52 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            Our Team
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-muted-foreground">
            The people helping RiseUp Moore run, grow, and stay focused on
            young athletes.
          </p>

          <div id="board" className="mb-16">
            <h3 className="mb-8 text-center text-2xl font-bold text-white md:text-3xl">
              Board of Directors
            </h3>
            <LeadershipGrid leaders={boardMembers} />
          </div>

          <div id="program-team">
            <h3 className="mb-8 text-center text-2xl font-bold text-white md:text-3xl">
              Leadership &amp; Program Team
            </h3>
            <LeadershipGrid leaders={programTeam} />
          </div>
        </div>
      </section>

      <section className="bg-white/5 pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Join us
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Set up your household and register for RiseUp programs through
            Endzone.
          </p>
          <Link
            href={REGISTER_ENDZONE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={endzoneButtonClassName}
          >
            Register at Endzone
          </Link>
          <p className="mt-6 text-sm text-muted-foreground">
            <Link
              href={REGISTER_ENDZONE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={endzoneLinkClassName}
            >
              endzone.riseupfootball.org
            </Link>
            {" · "}
            <Link
              href="/"
              className="transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black rounded-sm"
            >
              riseupfootball.org
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
