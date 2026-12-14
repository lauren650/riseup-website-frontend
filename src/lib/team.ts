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
    // TODO: Needs a bio and photo.
  },
  {
    name: "Lauren Rothlisberger",
    // TODO: Board title is still under discussion. Display "Tech Operations" until confirmed.
    title: "Tech Operations",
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
    title: "Fundraising, Sponsorships & Grants Lead",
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
    // TODO: Needs a bio and photo.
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
