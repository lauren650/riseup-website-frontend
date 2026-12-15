import type { Metadata } from "next";
import Link from "next/link";
import { SubNavigation } from "@/components/ui/sub-navigation";
import { EditableHeroImage } from "@/components/sections/editable-hero-image";
import { EditableText } from "@/components/editable/editable-text";
import { NewsletterSignup } from "@/components/forms/newsletter-signup";
import { Timeline } from "@/components/ui/quick-reference";
import { getImageContent } from "@/lib/content/queries";
import {
  NORTH_MOORE_CONTACT_EMAIL,
  NORTH_MOORE_DONATE_URL,
  NORTH_MOORE_INSTAGRAM_HANDLE,
  NORTH_MOORE_INSTAGRAM_URL,
  NORTH_MOORE_INTEREST_SIGNUP_URL,
  REGISTER_ENDZONE_URL,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "RiseUp is Coming to North Moore | RiseUp Youth Football League",
  description:
    "RiseUp Moore is bringing free or reduced-cost developmental youth tackle football to North Moore families in 2027. Colts 10U and Broncos 12U, $95 North Moore rate, registration opens February 14, 2027.",
};

const subNavItems = [
  { id: "who-we-are", label: "Who We Are" },
  { id: "more-than-a-game", label: "More Than a Game" },
  { id: "north-moore-2027", label: "2027 Teams" },
  { id: "season", label: "Season" },
  { id: "safety", label: "Safety" },
  { id: "cost", label: "Cost" },
  { id: "register", label: "Register" },
  { id: "clinic", label: "Clinic" },
  { id: "get-involved", label: "Get Involved" },
  { id: "faqs", label: "FAQs" },
  { id: "next-steps", label: "Next Steps" },
];

const endzoneLinkClassName =
  "font-semibold text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:text-accent/80 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black rounded-sm";

const endzoneButtonClassName =
  "inline-flex items-center rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black";

function EndzoneRegisterCta({
  note,
  buttonLabel = "Set up your household",
}: {
  note: string;
  buttonLabel?: string;
}) {
  return (
    <div className="mt-8 space-y-4 text-center">
      <p className="mx-auto max-w-2xl text-muted-foreground">{note}</p>
      <p className="text-sm text-muted-foreground">
        RiseUp uses our{" "}
        <Link
          href={REGISTER_ENDZONE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={endzoneLinkClassName}
        >
          Endzone portal
        </Link>
        .
      </p>
      <Link
        href={REGISTER_ENDZONE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={endzoneButtonClassName}
      >
        {buttonLabel}
      </Link>
    </div>
  );
}

const values = [
  {
    key: "resilience",
    title: "Resilience",
    description: "Overcoming challenges in the face of adversity.",
  },
  {
    key: "integrity",
    title: "Integrity",
    description: "Importance of character and moral responsibility.",
  },
  {
    key: "social",
    title: "Social Intelligence",
    description: "Adapting & integrating as part of a team.",
  },
  {
    key: "emotional",
    title: "Emotional Regulation",
    description:
      "Appropriate behaviors and responses in context of the environment.",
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

const seasonDates = [
  {
    date: "Feb 14 – Jun 1",
    title: "Registration",
    description:
      "Set up your household in Endzone now. Registration opens Sunday, Feb 14, 2027. North Moore will register into their own registration pool. Spaces are still limited.",
    important: true,
  },
  {
    date: "Jul 28–30",
    title: "Equipment",
    description: "Checkout: 10U Wed, Jul 28; 12U Thu, Jul 29",
    important: true,
  },
  {
    date: "Jul 31",
    title: "First Practice",
    description: "Season practices begin",
    important: true,
  },
  {
    date: "Aug 21",
    title: "Jamboree",
    description: "Planned at North Moore High School",
    important: true,
  },
  {
    date: "Aug 28 – Oct 9",
    title: "Games",
    description: "Six regular-season games",
    important: true,
  },
];

const faqs = [
  {
    question: "What ages can play?",
    answer:
      "10U: ages 9–10. 12U: ages 11–12. Age is as of August 1.",
  },
  {
    question: "When and where are practices?",
    answer:
      "Practice days and times are the same across the league. The North Moore practice location is still TBD.",
  },
  {
    question: "How much will my child play?",
    answer:
      "All players will receive meaningful playing time. Coaches make playing-time decisions within league guidelines.",
  },
  {
    question: "Do we travel for games?",
    answer:
      "Games are in the RiseUp Moore league, held at local schools. We’ll share details soon.",
  },
];

export default async function NorthMoorePage() {
  const earthBackground = await getImageContent(
    "scroll_reveal.earth_background"
  );

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[calc(500px+7rem)] md:min-h-[500px] overflow-hidden pt-[7rem] md:pt-0">
        <EditableHeroImage
          contentKey="tackle_football.hero"
          src="/images/tackle-football-hero.jpg"
          alt="RiseUp Tackle Football Players"
          page="tackle-football"
          section="hero"
          mobileTranslateY="18%"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-12 text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">
            <EditableText
              contentKey="north_moore.hero.title"
              as="span"
              page="north-moore"
              section="hero"
            >
              RiseUp is Coming to North Moore
            </EditableText>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60 md:text-base">
            <EditableText
              contentKey="north_moore.hero.meeting"
              as="span"
              page="north-moore"
              section="hero"
            >
              Parent interest meeting · Wednesday, December 16, 2026 · 6:00 PM ·
              North Moore High School Cafeteria
            </EditableText>
          </p>
        </div>
      </section>

      <SubNavigation items={subNavItems} showRegisterButton={false} />

      {/* Mission */}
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
          <EditableText
            contentKey="north_moore.mission.line"
            as="p"
            className="text-2xl font-bold uppercase leading-tight tracking-tight text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] md:text-4xl lg:text-5xl"
            page="north-moore"
            section="mission"
          >
            Building the greatest generation that has ever existed in the
            history of the world.
          </EditableText>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-xl px-6">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
            <NewsletterSignup variant="full" />
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section id="who-we-are" className="scroll-mt-52 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-8 text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.who.title"
              as="span"
              page="north-moore"
              section="who-we-are"
            >
              Who We Are
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.who.body"
            as="p"
            className="text-lg leading-relaxed text-muted-foreground"
            page="north-moore"
            section="who-we-are"
          >
            RiseUp Moore is a 501(c)(3) nonprofit providing free or reduced-cost
            developmental youth tackle football to improve the mental and
            physical wellness of children in Moore County.
          </EditableText>
          <EditableText
            contentKey="north_moore.who.now"
            as="p"
            className="mt-6 text-xl font-semibold text-white"
            page="north-moore"
            section="who-we-are"
          >
            Now bringing RiseUp to North Moore families.
          </EditableText>
        </div>
      </section>

      {/* More Than a Game */}
      <section
        id="more-than-a-game"
        className="scroll-mt-52 bg-white/5 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.values.title"
              as="span"
              page="north-moore"
              section="more-than-a-game"
            >
              More Than a Game
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.values.intro"
            as="p"
            className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground"
            page="north-moore"
            section="more-than-a-game"
          >
            Football isn’t just a sport - it’s our tool to teach discipline,
            teamwork, and resilience.
          </EditableText>

          <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.key}
                className="rounded-xl border border-white/10 bg-background p-6 transition-colors hover:border-accent/50"
              >
                <h3 className="mb-3 text-xl font-bold text-accent">
                  <EditableText
                    contentKey={`north_moore.values.${value.key}.title`}
                    as="span"
                    page="north-moore"
                    section="more-than-a-game"
                  >
                    {value.title}
                  </EditableText>
                </h3>
                <EditableText
                  contentKey={`north_moore.values.${value.key}.description`}
                  as="p"
                  className="text-sm leading-relaxed text-muted-foreground"
                  page="north-moore"
                  section="more-than-a-game"
                >
                  {value.description}
                </EditableText>
              </div>
            ))}
          </div>

          <blockquote className="mx-auto max-w-3xl rounded-xl border border-accent/30 bg-accent/5 p-6 md:p-8">
            <EditableText
              contentKey="north_moore.values.quote"
              as="p"
              className="text-lg leading-relaxed text-white"
              page="north-moore"
              section="more-than-a-game"
            >
              “I was not expecting the character development that we saw in our
              son during the Rise Up season. Manners, encouraging others,
              leading prayers, and overall boldness. These things are
              priceless. His athleticism also increased, but honestly even if
              it didn&apos;t we&apos;d be just as happy!”
            </EditableText>
            <footer className="mt-4 text-sm font-semibold text-muted-foreground">
              <EditableText
                contentKey="north_moore.values.quote_attr"
                as="span"
                page="north-moore"
                section="more-than-a-game"
              >
                — RiseUp parent
              </EditableText>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* North Moore 2027 */}
      <section
        id="north-moore-2027"
        className="scroll-mt-52 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.teams.title"
              as="span"
              page="north-moore"
              section="north-moore-2027"
            >
              North Moore 2027
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.teams.intro"
            as="p"
            className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground"
            page="north-moore"
            section="north-moore-2027"
          >
            Two new North Moore teams join the RiseUp Moore league.
          </EditableText>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
              <p className="mb-2 text-sm font-semibold text-accent">01</p>
              <h3 className="text-2xl font-bold text-white">
                <EditableText
                  contentKey="north_moore.teams.colts.name"
                  as="span"
                  page="north-moore"
                  section="north-moore-2027"
                >
                  Colts
                </EditableText>
              </h3>
              <p className="mt-2 text-lg font-semibold text-accent">
                <EditableText
                  contentKey="north_moore.teams.colts.division"
                  as="span"
                  page="north-moore"
                  section="north-moore-2027"
                >
                  10U
                </EditableText>
              </p>
              <EditableText
                contentKey="north_moore.teams.colts.note"
                as="p"
                className="mt-2 text-muted-foreground"
                page="north-moore"
                section="north-moore-2027"
              >
                North Moore team
              </EditableText>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
              <p className="mb-2 text-sm font-semibold text-accent">02</p>
              <h3 className="text-2xl font-bold text-white">
                <EditableText
                  contentKey="north_moore.teams.broncos.name"
                  as="span"
                  page="north-moore"
                  section="north-moore-2027"
                >
                  Broncos
                </EditableText>
              </h3>
              <p className="mt-2 text-lg font-semibold text-accent">
                <EditableText
                  contentKey="north_moore.teams.broncos.division"
                  as="span"
                  page="north-moore"
                  section="north-moore-2027"
                >
                  12U
                </EditableText>
              </p>
              <EditableText
                contentKey="north_moore.teams.broncos.note"
                as="p"
                className="mt-2 text-muted-foreground"
                page="north-moore"
                section="north-moore-2027"
              >
                North Moore team
              </EditableText>
            </div>

            <div className="rounded-xl border border-accent/30 bg-accent/5 p-6 md:p-8">
              <p className="mb-2 text-sm font-semibold text-accent">03</p>
              <h3 className="mb-4 text-2xl font-bold text-white">
                <EditableText
                  contentKey="north_moore.teams.where.title"
                  as="span"
                  page="north-moore"
                  section="north-moore-2027"
                >
                  Where We Play
                </EditableText>
              </h3>
              <dl className="space-y-3 text-muted-foreground">
                <div>
                  <dt className="font-semibold text-white">Practices</dt>
                  <dd>In North Moore (location TBD)</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Games</dt>
                  <dd>In the RiseUp Moore league</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Jamboree</dt>
                  <dd>At North Moore High School</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Your 2027 Season */}
      <section
        id="season"
        className="scroll-mt-52 bg-white/5 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.season.title"
              as="span"
              page="north-moore"
              section="season"
            >
              Your 2027 Season
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.season.intro"
            as="p"
            className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground"
            page="north-moore"
            section="season"
          >
            Key dates for North Moore tackle families.
          </EditableText>

          <div className="mx-auto mb-12 max-w-3xl">
            <Timeline items={seasonDates} />
          </div>

          <div className="mx-auto max-w-3xl rounded-xl border border-accent/30 bg-accent/5 p-6 md:p-8">
            <p className="mb-3 inline-flex rounded-full bg-accent px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              Subject to change
            </p>
            <EditableText
              contentKey="north_moore.season.practice"
              as="p"
              className="text-lg text-white"
              page="north-moore"
              section="season"
            >
              Practice days and times are the same across the league. M, Tu, Th,
              Sat · 5:30–7:30
            </EditableText>
          </div>
        </div>
      </section>

      {/* Safety First */}
      <section
        id="safety"
        className="scroll-mt-52 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.safety.title"
              as="span"
              page="north-moore"
              section="safety"
            >
              Safety First
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.safety.intro"
            as="p"
            className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground"
            page="north-moore"
            section="safety"
          >
            RiseUp Moore is committed to player safety above all else.
          </EditableText>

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

      {/* Cost, Equipment & Scholarships */}
      <section
        id="cost"
        className="scroll-mt-52 bg-white/5 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.cost.title"
              as="span"
              page="north-moore"
              section="cost"
            >
              Cost, Equipment &amp; Scholarships
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.cost.intro"
            as="p"
            className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground"
            page="north-moore"
            section="cost"
          >
            What it costs, and what your child needs to play.
          </EditableText>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-6 md:p-8">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent">
                Cost
              </h3>
              <p className="text-5xl font-bold text-white">$95</p>
              <EditableText
                contentKey="north_moore.cost.rate_note"
                as="p"
                className="mt-2 text-muted-foreground"
                page="north-moore"
                section="cost"
              >
                North Moore discounted rate
              </EditableText>
            </div>

            <div className="rounded-xl border border-white/10 bg-background p-6 md:p-8">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                RiseUp Provides
              </h3>
              <ul className="space-y-2 text-white">
                <li>Helmet</li>
                <li>Shoulder pads</li>
                <li>Jersey</li>
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-background p-6 md:p-8">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                You Bring
              </h3>
              <ul className="space-y-2 text-white">
                <li>Cleats</li>
                <li>Mouthguard</li>
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-background p-6 md:p-8">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                Scholarships
              </h3>
              <p className="text-2xl font-bold text-white">
                Full scholarships are possible
              </p>
            </div>
          </div>

          <EditableText
            contentKey="north_moore.cost.scholarship_note"
            as="p"
            className="mx-auto mt-8 max-w-3xl text-center text-muted-foreground"
            page="north-moore"
            section="cost"
          >
            No family should miss out because of cost. Ask us about
            scholarships.
          </EditableText>
        </div>
      </section>

      {/* How to Register */}
      <section
        id="register"
        className="scroll-mt-52 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.register.title"
              as="span"
              page="north-moore"
              section="register"
            >
              How to Register
            </EditableText>
          </h2>

          <div className="mb-4 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-accent/30 bg-accent/5 p-6 md:p-8">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                Where
              </h3>
              <p className="text-xl font-bold text-white">
                Online at RiseUp Endzone
              </p>
              <p className="mt-2">
                <Link
                  href={REGISTER_ENDZONE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={endzoneLinkClassName}
                >
                  endzone.riseupfootball.org
                </Link>
              </p>
              <EditableText
                contentKey="north_moore.register.opens"
                as="p"
                className="mt-4 text-muted-foreground"
                page="north-moore"
                section="register"
              >
                Set up your household in Endzone now. Registration opens
                Sunday, Feb 14, 2027.
              </EditableText>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                What You Need
              </h3>
              <ul className="space-y-2 text-white">
                <li>Birth certificate</li>
                <li>Current physical</li>
                <li>Form of payment</li>
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                Need Help?
              </h3>
              <EditableText
                contentKey="north_moore.register.help"
                as="p"
                className="text-white"
                page="north-moore"
                section="register"
              >
                No wifi or device? We’ll help you register.
              </EditableText>
              <EditableText
                contentKey="north_moore.register.night"
                as="p"
                className="mt-4 text-sm text-muted-foreground"
                page="north-moore"
                section="register"
              >
                More to come on a registration night offered at North Moore.
              </EditableText>
            </div>
          </div>

          <EndzoneRegisterCta note="Set up your household in Endzone now. Registration opens Sunday, Feb 14, 2027. Spaces are limited." />
        </div>
      </section>

      {/* 2027 Youth Sports Clinic */}
      <section
        id="clinic"
        className="scroll-mt-52 bg-white/5 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-wider text-accent">
            Get started early
          </p>
          <h2 className="mb-8 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.clinic.title"
              as="span"
              page="north-moore"
              section="clinic"
            >
              2027 Youth Sports Clinic
            </EditableText>
          </h2>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/10 bg-background p-6 md:p-8">
            <div className="space-y-3 text-muted-foreground">
              <p>
                <strong className="text-white">When:</strong> Monday, February
                15, 2027 · 8 AM – Noon
              </p>
              <p>
                <strong className="text-white">Where:</strong> Union Pines High
                School
              </p>
              <p>
                <strong className="text-white">Who:</strong> Grades K–8
              </p>
              <p>
                <strong className="text-white">Clinic registration:</strong> Jan
                1 – Feb 12 on RiseUp Endzone
              </p>
            </div>
          </div>

          <EndzoneRegisterCta note="Clinic registration is planned for January 1 through February 12, 2027 on RiseUp Endzone." />
        </div>
      </section>

      {/* Get Involved */}
      <section
        id="get-involved"
        className="scroll-mt-52 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.involved.title"
              as="span"
              page="north-moore"
              section="get-involved"
            >
              Get Involved
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.involved.intro"
            as="p"
            className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground"
            page="north-moore"
            section="get-involved"
          >
            North Moore teams need local coaches and volunteers.
          </EditableText>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
              <p className="mb-2 text-sm font-semibold text-accent">01</p>
              <h3 className="mb-4 text-2xl font-bold text-white">Coaches</h3>
              <EditableText
                contentKey="north_moore.involved.coaches"
                as="p"
                className="mb-4 text-muted-foreground"
                page="north-moore"
                section="get-involved"
              >
                We’re recruiting locally: North Moore parents, high school
                alumni, and community leaders.
              </EditableText>
              <p className="mb-3 text-sm font-semibold text-white">
                Every coach is trained and certified:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>USA Football certification</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>Heads Up concussion training</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-accent">•</span>
                  <span>RiseUp Coaches Clinic</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
              <p className="mb-2 text-sm font-semibold text-accent">02</p>
              <h3 className="mb-4 text-2xl font-bold text-white">
                Team Parents
              </h3>
              <EditableText
                contentKey="north_moore.involved.parents"
                as="p"
                className="text-muted-foreground"
                page="north-moore"
                section="get-involved"
              >
                Every North Moore team needs team parents.
              </EditableText>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
              <p className="mb-2 text-sm font-semibold text-accent">03</p>
              <h3 className="mb-4 text-2xl font-bold text-white">
                Game-Day Volunteers
              </h3>
              <EditableText
                contentKey="north_moore.involved.gameday"
                as="p"
                className="text-muted-foreground"
                page="north-moore"
                section="get-involved"
              >
                Join the game-day crew.
              </EditableText>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section
        id="faqs"
        className="scroll-mt-52 bg-white/5 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.faqs.title"
              as="span"
              page="north-moore"
              section="faqs"
            >
              FAQs
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.faqs.intro"
            as="p"
            className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground"
            page="north-moore"
            section="faqs"
          >
            Questions parents ask most.
          </EditableText>

          <dl className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-white/10 bg-background p-6"
              >
                <dt className="text-lg font-semibold text-white">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-muted-foreground">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Next Steps */}
      <section
        id="next-steps"
        className="scroll-mt-52 pt-12 pb-16 md:scroll-mt-56 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="north_moore.next.title"
              as="span"
              page="north-moore"
              section="next-steps"
            >
              Next Steps
            </EditableText>
          </h2>
          <EditableText
            contentKey="north_moore.next.intro"
            as="p"
            className="mb-10 text-lg text-muted-foreground"
            page="north-moore"
            section="next-steps"
          >
            Support North Moore and stay connected as we build these teams.
          </EditableText>

          <div className="flex flex-wrap justify-center gap-4">
            {NORTH_MOORE_INTEREST_SIGNUP_URL && (
              <Link
                href={NORTH_MOORE_INTEREST_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-white px-8 py-4 text-lg font-semibold text-black transition-opacity hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black"
              >
                Sign up to stay informed
              </Link>
            )}
            <a
              href={NORTH_MOORE_DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black"
            >
              Support North Moore
            </a>
            {NORTH_MOORE_CONTACT_EMAIL && (
              <a
                href={`mailto:${NORTH_MOORE_CONTACT_EMAIL}`}
                className="inline-flex items-center rounded-full border border-white px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black"
              >
                Email us
              </a>
            )}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-muted-foreground">
            <a
              href={NORTH_MOORE_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black rounded-sm"
            >
              Instagram {NORTH_MOORE_INSTAGRAM_HANDLE}
            </a>
            <Link
              href="/"
              className="transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black rounded-sm"
            >
              riseupfootball.org
            </Link>
            {NORTH_MOORE_CONTACT_EMAIL && (
              <a
                href={`mailto:${NORTH_MOORE_CONTACT_EMAIL}`}
                className="transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black rounded-sm"
              >
                {NORTH_MOORE_CONTACT_EMAIL}
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
