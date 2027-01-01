import type { Leader } from "@/components/sections/leadership-grid";

/**
 * RiseUp Moore team shown on /about.
 *
 * Confirmed names and titles from the Dec 2, 2026 org chart, after the
 * owner's leadership review. Open, proposed, and not-final roles are omitted.
 * Compensation labels (paid staff, contractor, contracted) are never shown.
 *
 * The About page is intentionally unlinked from nav/footer until the team
 * section is approved to go live.
 *
 * Add a bio and imageUrl when they are provided; LeadershipGrid will switch
 * that person from an initials card to a photo/bio card.
 */

export const boardMembers: Leader[] = [
  {
    name: "Andy Davis",
    title: "President & Founder",
    // TODO: Needs a bio and photo.
  },
  {
    name: "Travis Greene",
    title: "Vice President",
    // TODO: Needs a bio and photo.
  },
  {
    name: "Julia Tobias",
    title: "Secretary",
    // TODO: Needs a bio and photo.
  },
  {
    name: "Erin Helon",
    title: "Treasurer",
    imageUrl: "/images/team/erin-helon.jpg",
    // Portrait headshot; keep her face in the upper half of the circular crop.
    imagePosition: "50% 18%",
    // Bio copied verbatim from the supplied text (Dec 20 2026).
    bio: "Originally from Pittsburgh, Pennsylvania, Erin lives in Pinehurst with her husband, Chase, and their two sons, Nick and Luke. As a mom of both a RiseUp and Union Pines High School football player, she enjoys cheering on her boys and giving back to the football community through volunteering, event planning and fundraising. As Treasurer, Erin supports RiseUp\u2019s operations and continued growth.",
  },
  {
    name: "Lauren Rothlisberger",
    title: "Chief Strategy Officer",
    // TODO: Needs a bio and photo.
  },
];

export const programTeam: Leader[] = [
  {
    name: "Erica Davis",
    title: "Chief Operating Officer",
    imageUrl: "/images/team/erica-davis.png",
    // Supplied file is already a tight cropped headshot with no headroom.
    // Pin to the top so object-cover keeps her face, not her shoulders.
    imagePosition: "50% 0%",
    // Bio copied verbatim from the supplied team-bios.md (Dec 14 2026).
    bio: "Erica Davis serves as Chief Operating Officer of RiseUp Moore. In that role, she coordinates RiseUp's day-to-day administrative and operational work, supports the Board of Directors, and helps keep the organization's programs, volunteers, and events running smoothly. Erica has also given her time as a PTA President, a Booster Chair, and a Ministry Lead at her church. She is married to RiseUp founder and president Andy Davis, and together they are raising seven children in Moore County, where the family has lived for ten years. Erica is glad to help families, coaches, and volunteers make RiseUp a place where young athletes grow in character on and off the field.",
  },
  {
    name: "Lindsey Schiro",
    title: "Fundraising",
    imageUrl: "/images/team/lindsey-schiro.jpg",
    // Portrait with extra space below the face; pin object-position toward the eyes.
    imagePosition: "50% 16%",
    // Bio copied verbatim from the supplied team-bios.md (Dec 14 2026), including the paragraph break.
    bio: "Lindsey has worked in the nonprofit sector for over a decade, mainly supporting hundreds of military veterans and families from hosting local fundraisers, to passing legislation in Congress. She studied Psychology at Colby-Sawyer College and holds an Executive Graduate Certificate in Nonprofit Leadership from Duke University.\n\nShe is a mom to three, and after her daughter played RiseUp Flag Football this past season, she saw first hand the impact it had on her daughter's confidence. She truly believes that RiseUp is shaping the next greatest generation through its coaches, volunteers and sponsors. Lindsey is honored to be a part of making RiseUp accessible to young athletes, and is excited to see the impact the program has on Moore County and beyond.",
  },
  {
    name: "Chris Metzger",
    title: "Football Academy Head Coach",
    // TODO: Needs a bio and photo.
  },
  {
    name: "Erin Divinski",
    title: "Girls Performance Academy Coach",
    // TODO: Needs a bio and photo.
  },
  {
    name: "Mike & Ashley Daley",
    title: "Girls Flag Leads",
    // TODO: Confirm with Lauren whether to switch this title to "Directors of Girls Flag Football".
    imageUrl: "/images/team/mike-ashley-daley.png",
    // Full-body outdoor photo; pin to the top so both heads and caps stay in frame.
    imagePosition: "50% 0%",
    // Bio copied verbatim from the supplied text (Dec 20 2026), excluding the heading line.
    bio: "Originally from New England (ME and MA), Mike and Ashley Daley have called North Carolina home for the past fifteen years and have three children who are actively involved in youth sports. Mike has served in the military since 2009, and Ashley is an educator passionate about youth development. Both lifelong athletes, Mike competed in skiing and football at the collegiate level, while Ashley played collegiate women\u2019s ice hockey. Their experiences have shaped their shared belief in the power of sports to teach valuable life lessons and build character. Combining Mike\u2019s passion for coaching with Ashley\u2019s dedication to education, they are committed to expanding opportunities for female athletes through RiseUp and developing the next generation of confident, resilient leaders both on and off the field.",
  },
  {
    name: "James (Jimmy) & Corinne Dauteuil",
    title: "Girls Flag Operations",
    // TODO: Needs a bio and photo.
  },
  {
    name: "Monica Kimbrough",
    title: "Tackle Admin",
    // TODO: Needs a bio and photo.
  },
  {
    name: "Russ Dixon",
    title: "Social Media & Video",
    // TODO: Needs a bio and photo.
  },
  {
    name: "William Till",
    title: "Football Advisor",
    // TODO: Needs a bio and photo.
  },
];
