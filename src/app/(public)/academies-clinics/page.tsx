import type { Metadata } from "next";
import Link from "next/link";
import { SubNavigation } from "@/components/ui/sub-navigation";
import { EditableHeroImage } from "@/components/sections/editable-hero-image";
import { EditableText } from "@/components/editable/editable-text";
import { REGISTER_ENDZONE_URL } from "@/lib/site-config";
import { RegistrationHelpLine } from "@/components/sections/registration-help-line";

export const metadata: Metadata = {
  title: "Academies & Clinics | RiseUp Youth Football League",
  description:
    "2027 Youth Sports Clinic, Football Training Academy, and Girls Performance Academy. Specialized training for young athletes in Moore County.",
};

const subNavItems = [
  { id: "clinic", label: "2027 Clinic" },
  { id: "football-academy", label: "Football Training Academy" },
  { id: "girls-performance-academy", label: "Girls Performance Academy" },
];

const endzoneLinkClassName =
  "font-semibold text-accent underline decoration-accent/40 underline-offset-2 transition-colors hover:text-accent/80 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black rounded-sm";

const endzoneButtonClassName =
  "inline-flex items-center rounded-full bg-accent px-8 py-4 text-lg font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black";

function EndzoneRegisterCta({ note }: { note: string }) {
  return (
    <div className="mt-8 space-y-4 text-center">
      <p className="mx-auto max-w-2xl text-muted-foreground">{note}</p>
      <p className="text-sm text-muted-foreground">
        RiseUp registers through our{" "}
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
        Register at Endzone
      </Link>
      <RegistrationHelpLine topic="clinic" className="text-sm text-muted-foreground" />
    </div>
  );
}

export default function AcademiesClinicsPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[calc(500px+7rem)] md:min-h-[500px] overflow-hidden pt-[7rem] md:pt-0">
        <EditableHeroImage
          contentKey="academies_clinics.hero"
          src="/images/academies-hero.jpg"
          alt="RiseUp Academies & Clinics"
          page="academies-clinics"
          section="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80 pointer-events-none" />
      </section>

      {/* Sub Navigation */}
      <SubNavigation items={subNavItems} showRegisterButton={false} />

      {/* 2027 Youth Sports Clinic */}
      <section id="clinic" className="scroll-mt-44 pt-12 pb-16 md:scroll-mt-48 md:pt-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="academies.clinic.title"
              as="span"
              page="academies-clinics"
              section="clinic"
            >
              2027 Youth Sports Clinic
            </EditableText>
          </h2>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 mb-12">
            <div className="space-y-6">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-4 text-xl font-bold text-accent">Event Details</h3>
                <div className="space-y-3 text-muted-foreground">
                  <EditableText
                    contentKey="academies.clinic.when"
                    as="p"
                    page="academies-clinics"
                    section="clinic"
                  >
                    <strong className="text-white">When:</strong> Monday, February 15, 2027
                    (Presidents&apos; Day)
                    <br />
                    8:00 AM to 12:00 PM
                  </EditableText>
                  <EditableText
                    contentKey="academies.clinic.where"
                    as="p"
                    page="academies-clinics"
                    section="clinic"
                  >
                    <strong className="text-white">Where:</strong> Union Pines High School
                    Stadium &amp; Practice Fields
                  </EditableText>
                  <EditableText
                    contentKey="academies.clinic.who"
                    as="p"
                    page="academies-clinics"
                    section="clinic"
                  >
                    <strong className="text-white">Who:</strong> Open to all boys and girls in
                    grades K–8
                  </EditableText>
                  <EditableText
                    contentKey="academies.clinic.cost"
                    as="p"
                    page="academies-clinics"
                    section="clinic"
                  >
                    <strong className="text-white">Cost:</strong> $55 per athlete, with $10
                    off each additional child. Payment plans and scholarships are available.
                  </EditableText>
                  <EditableText
                    contentKey="academies.clinic.arrival"
                    as="p"
                    page="academies-clinics"
                    section="clinic"
                  >
                    <strong className="text-white">Arrival:</strong> Walk-in registration is
                    7:30 to 7:45 AM, and registered participants arrive and check in at 7:45
                    AM. The clinic runs from 8:00 AM to 12:00 PM.
                  </EditableText>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
                <h3 className="mb-4 text-xl font-bold text-white">What We&apos;ll Cover</h3>
                <EditableText
                  contentKey="academies.clinic.description"
                  as="p"
                  className="text-muted-foreground mb-4"
                  page="academies-clinics"
                  section="clinic"
                >
                  Building core skills like speed, agility, and overall athletic
                  fundamentals—skills that benefit all young athletes, regardless of sport!
                </EditableText>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Speed and acceleration training</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Agility drills and footwork</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Athletic fundamentals for all sports</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Fun competitive games</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-accent/30 bg-accent/5 p-6 max-w-3xl mx-auto text-center">
            <EditableText
              contentKey="academies.clinic.registration_note"
              as="p"
              className="text-muted-foreground"
              page="academies-clinics"
              section="clinic"
            >
              Clinic registration opens January 1, 2027 and closes February 12, 2027 on
              RiseUp EndZone.
            </EditableText>
          </div>

          <EndzoneRegisterCta note="Clinic registration opens January 1, 2027 and closes February 12, 2027 on RiseUp EndZone." />
        </div>
      </section>

      {/* 2027 Football Training Academy */}
      <section
        id="football-academy"
        className="scroll-mt-44 bg-white/5 pt-12 pb-16 md:scroll-mt-48 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="academies.football.title"
              as="span"
              page="academies-clinics"
              section="football-academy"
            >
              2027 Football Training Academy
            </EditableText>
          </h2>

          <div className="mb-8 max-w-4xl mx-auto">
            <EditableText
              contentKey="academies.football.intro"
              as="p"
              className="text-lg leading-relaxed text-muted-foreground text-center mb-6"
              page="academies-clinics"
              section="football-academy"
            >
              Is your child interested in taking their spring football skills to the next
              level?{" "}
              <strong className="text-white">
                We are thrilled to present the 2027 RiseUp Football Training Academy!
              </strong>{" "}
              Our program offers encouraging yet intense sessions focused on football
              conditioning, character and team development, and football mechanics.
            </EditableText>
            <EditableText
              contentKey="academies.football.mission"
              as="p"
              className="text-lg leading-relaxed text-muted-foreground text-center"
              page="academies-clinics"
              section="football-academy"
            >
              At RiseUp, our mission is to instill the essential qualities of mind, heart,
              spirit, confidence, mental toughness, and leadership – preparing young athletes
              for success both on and off the field. Players will be grouped by position to
              receive specialized coaching in offensive and defensive skills.
            </EditableText>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 mb-12">
            <div className="space-y-6">
              <div className="rounded-xl border border-white/10 bg-background p-6">
                <h3 className="mb-4 text-xl font-bold text-accent">Program Details</h3>
                <p className="mb-4 text-sm text-accent">2027 dates</p>
                <div className="space-y-3 text-muted-foreground">
                  <EditableText
                    contentKey="academies.football.coach"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Head Coach:</strong> Chris Metzger
                  </EditableText>
                  <EditableText
                    contentKey="academies.football.when"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">When:</strong> Mondays and Wednesdays,{" "}
                    <span className="whitespace-nowrap">4–5 PM</span>
                    <br />
                    March 1 through July 28, 2027
                    <br />
                    <span className="text-sm">No sessions during spring break.</span>
                  </EditableText>
                  <EditableText
                    contentKey="academies.football.where"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Where:</strong> Rassie Wicker Park Turf
                    Field
                  </EditableText>
                  <EditableText
                    contentKey="academies.football.who"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Who:</strong> Football athletes
                  </EditableText>
                  <EditableText
                    contentKey="academies.football.cost"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Cost:</strong> Details and registration
                    coming soon
                  </EditableText>
                </div>
              </div>

              <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
                <h3 className="mb-4 text-xl font-bold text-white">What You Will Learn</h3>
                <EditableText
                  contentKey="academies.football.learn_intro"
                  as="p"
                  className="text-muted-foreground mb-4"
                  page="academies-clinics"
                  section="football-academy"
                >
                  This Academy will focus on the full fundamentals of football:
                </EditableText>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Footwork &amp; Technique</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Blocking</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Non-contact Tackling</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Offense, Defense, and Special Teams</span>
                  </li>
                </ul>
                <EditableText
                  contentKey="academies.football.learn_growth"
                  as="p"
                  className="text-muted-foreground mt-4"
                  page="academies-clinics"
                  section="football-academy"
                >
                  Each athlete will grow in their knowledge of the game and raise their
                  football IQ. They will learn the full rules, terminology, and basic
                  structure of the game.
                </EditableText>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-4 text-xl font-bold text-white">Program Notes</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <EditableText
                    contentKey="academies.football.note_arrival"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Arrival:</strong> Arriving just a little
                    before 4:00 pm would be helpful to make sure we get the full work with
                    our coaches.
                  </EditableText>
                  <EditableText
                    contentKey="academies.football.note_cleats"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Cleats:</strong> Encouraged if you have
                    them. If you don&apos;t own cleats, or if your child has grown out of
                    their last pair, athletic/running shoes (sneakers, tennis shoes) are
                    perfectly acceptable.
                  </EditableText>
                  <EditableText
                    contentKey="academies.football.note_football"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Football (Required):</strong> We ask each
                    athlete to bring their own football (age appropriately sized).
                    <br />
                    • Tackle: Junior Size for 9-12, Youth Size for ages 12-14, Official size
                    for 14+
                  </EditableText>
                  <EditableText
                    contentKey="academies.football.note_water"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Water &amp; Labels:</strong> Please bring a
                    water bottle and be sure to label it along with any layers of clothing,
                    personal items, etc. so we can always try to reunite them should your
                    athlete leave something behind.
                  </EditableText>
                  <EditableText
                    contentKey="academies.football.note_weather"
                    as="p"
                    page="academies-clinics"
                    section="football-academy"
                  >
                    <strong className="text-white">Weather:</strong> If we have to cancel or
                    reschedule due to weather, we will send you a text message and email as
                    soon as we can definitively make this decision through Endzone. Make ups
                    will be scheduled around the availability of the fields (determined by
                    Pinehurst Parks and Rec.)
                  </EditableText>
                </div>
              </div>

              <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
                <h3 className="mb-4 text-xl font-bold text-white">Character Development</h3>
                <EditableText
                  contentKey="academies.football.character"
                  as="p"
                  className="text-muted-foreground"
                  page="academies-clinics"
                  section="football-academy"
                >
                  Most importantly, our athletes will build character through targeted themes
                  and messages to build and improve effective habits for success.
                </EditableText>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-accent/30 bg-accent/5 p-6 max-w-3xl mx-auto text-center">
            <EditableText
              contentKey="academies.football.registration_note"
              as="p"
              className="text-muted-foreground"
              page="academies-clinics"
              section="football-academy"
            >
              Registration is month by month, so athletes can sign up for one month (March,
              April, May, June, or July), a few, or all five.
            </EditableText>
          </div>

          <EndzoneRegisterCta note="Academy registration is planned to open January 14, 2027 (proposed). Details and registration coming soon." />
        </div>
      </section>

      {/* 2027 Girls Performance Academy */}
      <section
        id="girls-performance-academy"
        className="scroll-mt-44 pt-12 pb-16 md:scroll-mt-48 md:pt-16 md:pb-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-8 text-center text-3xl font-bold text-white md:text-4xl">
            <EditableText
              contentKey="academies.girls.title"
              as="span"
              page="academies-clinics"
              section="girls-performance-academy"
            >
              2027 Girls Performance Academy
            </EditableText>
          </h2>

          <div className="mb-8 max-w-4xl mx-auto">
            <EditableText
              contentKey="academies.girls.intro"
              as="p"
              className="text-lg leading-relaxed text-muted-foreground text-center mb-6"
              page="academies-clinics"
              section="girls-performance-academy"
            >
              Is your athlete ready to build speed, agility, and confidence this spring?{" "}
              <strong className="text-white">
                We&apos;re excited to introduce the 2027 RiseUp Girls Performance Academy!
              </strong>{" "}
              This program delivers positive, high-energy training focused on speed, agility,
              and athletic performance in an encouraging yet challenging environment.
            </EditableText>
            <EditableText
              contentKey="academies.girls.mission"
              as="p"
              className="text-lg leading-relaxed text-muted-foreground text-center"
              page="academies-clinics"
              section="girls-performance-academy"
            >
              At RiseUp, our mission goes beyond the game. We emphasize mental toughness,
              leadership, confidence, and character, preparing athletes to succeed both on
              and off the field.
            </EditableText>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 mb-12">
            <div className="space-y-6">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-4 text-xl font-bold text-accent">Program Details</h3>
                <p className="mb-4 text-sm text-accent">2027 dates</p>
                <div className="space-y-3 text-muted-foreground">
                  <EditableText
                    contentKey="academies.girls.when"
                    as="p"
                    page="academies-clinics"
                    section="girls-performance-academy"
                  >
                    <strong className="text-white">When:</strong> Thursdays,{" "}
                    <span className="whitespace-nowrap">6:15–7:45 PM</span>
                    <br />
                    Session 1: February 18, 25, March 4, 11, 18, 25
                    <br />
                    Session 2: April 8, 15, 22, 29, May 6, 13
                    <br />
                    <span className="text-sm">
                      (no session April 1, spring break)
                    </span>
                  </EditableText>
                  <EditableText
                    contentKey="academies.girls.where"
                    as="p"
                    page="academies-clinics"
                    section="girls-performance-academy"
                  >
                    <strong className="text-white">Where:</strong> Optimist Field, Southern
                    Pines (we practice in the outfield; the field has lights)
                  </EditableText>
                  <EditableText
                    contentKey="academies.girls.who"
                    as="p"
                    page="academies-clinics"
                    section="girls-performance-academy"
                  >
                    <strong className="text-white">Who:</strong> Girls ages 11–14 (open to
                    every female athlete, not just flag football players)
                  </EditableText>
                  <EditableText
                    contentKey="academies.girls.cost"
                    as="p"
                    page="academies-clinics"
                    section="girls-performance-academy"
                  >
                    <strong className="text-white">Cost:</strong> Details and registration
                    coming soon
                  </EditableText>
                </div>
              </div>

              <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
                <h3 className="mb-4 text-xl font-bold text-white">What You Will Train</h3>
                <EditableText
                  contentKey="academies.girls.learn_intro"
                  as="p"
                  className="text-muted-foreground mb-4"
                  page="academies-clinics"
                  section="girls-performance-academy"
                >
                  This Academy will focus on speed, agility, and athletic performance:
                </EditableText>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Speed and acceleration training</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Agility drills and footwork</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-accent mr-2">•</span>
                    <span>Athletic fundamentals that transfer across sports</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-white/10 bg-background p-6">
                <h3 className="mb-4 text-xl font-bold text-white">Program Notes</h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <EditableText
                    contentKey="academies.girls.note_schedule"
                    as="p"
                    page="academies-clinics"
                    section="girls-performance-academy"
                  >
                    <strong className="text-white">Schedule:</strong> Thursdays,{" "}
                    <span className="whitespace-nowrap">6:15–7:45 PM</span> at Optimist Field
                    in Southern Pines. See the session dates above.
                  </EditableText>
                  <EditableText
                    contentKey="academies.girls.note_cleats"
                    as="p"
                    page="academies-clinics"
                    section="girls-performance-academy"
                  >
                    <strong className="text-white">Cleats:</strong> Encouraged if you have
                    them. If you don&apos;t own cleats, athletic/running shoes (sneakers,
                    tennis shoes) are perfectly acceptable.
                  </EditableText>
                  <EditableText
                    contentKey="academies.girls.note_water"
                    as="p"
                    page="academies-clinics"
                    section="girls-performance-academy"
                  >
                    <strong className="text-white">Water &amp; Labels:</strong> Please bring a
                    water bottle and be sure to label it along with any layers of clothing
                    and personal items.
                  </EditableText>
                  <EditableText
                    contentKey="academies.girls.note_weather"
                    as="p"
                    page="academies-clinics"
                    section="girls-performance-academy"
                  >
                    <strong className="text-white">Weather:</strong> If we have to cancel or
                    reschedule due to weather, we will send you a text message and email as
                    soon as we can definitively make this decision through Endzone. Make ups
                    will be scheduled around the availability of the fields (determined by
                    Southern Pines Parks and Rec.)
                  </EditableText>
                </div>
              </div>

              <div className="rounded-xl border border-accent/30 bg-accent/5 p-6">
                <h3 className="mb-4 text-xl font-bold text-white">Character Development</h3>
                <EditableText
                  contentKey="academies.girls.character"
                  as="p"
                  className="text-muted-foreground"
                  page="academies-clinics"
                  section="girls-performance-academy"
                >
                  Most importantly, our athletes will build character through targeted themes
                  and messages to build and improve effective habits for success.
                </EditableText>
              </div>
            </div>
          </div>

          <EndzoneRegisterCta note="Girls Performance Academy registration opens January 14, 2027 on RiseUp EndZone." />
        </div>
      </section>
    </main>
  );
}
