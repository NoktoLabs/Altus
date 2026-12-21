// Content for the three sky amenities. Drives both the cards in
// SkyAmenitiesSection and the detail pages at /amenities/[slug].
export type Amenity = {
  slug: string;
  level: string;
  alt: string;
  art: "observatory" | "pool" | "lounge";
  title: string;
  tagline: string;
  body: string;
  intro: string[];
  features: { title: string; body: string }[];
  facts: [string, string][];
};

export const AMENITIES: Amenity[] = [
  {
    slug: "observatory-deck",
    level: "L61",
    alt: "214 m",
    art: "observatory",
    title: "Observatory Deck",
    tagline: "The highest public floor in Northgate, kept for residents.",
    body: "A glazed perimeter walk at the crown, oriented to the city skyline and the harbour light-line.",
    intro: [
      "The crown of ALTUS is a single continuous room: a 360° glazed walk wrapped around the tower's core, 214 metres above the harbour. There are no residences here and no private terraces, so every resident shares the full horizon.",
      "Glazing runs floor to ceiling with slim bronze mullions set to the tower's structural grid. At dusk the city's lights come up along the business district while the harbour light-line traces the old docks to the north.",
    ],
    features: [
      {
        title: "Perimeter walk",
        body: "A 180 m loop of honed stone around the core, with seating alcoves at each corner aligned to the four residence orientations.",
      },
      {
        title: "Telescope station",
        body: "Two fixed observation telescopes on the harbour face, with a printed guide to the landmarks along the waterfront.",
      },
      {
        title: "Night mode",
        body: "After sunset the interior lighting drops to a low amber wash so reflections never cut the view.",
      },
      {
        title: "Events",
        body: "The deck can be reserved after 21:00 for private gatherings of up to 30 guests.",
      },
    ],
    facts: [
      ["Level", "61 · Crown"],
      ["Height", "214 m"],
      ["Area", "6,200 sq ft"],
      ["Open", "06:00 — 23:00 daily"],
      ["Access", "Residents and accompanied guests"],
      ["Private hire", "After 21:00, up to 30 guests"],
    ],
  },
  {
    slug: "infinity-pool",
    level: "L60",
    alt: "210 m",
    art: "pool",
    title: "Infinity Pool",
    tagline: "A lap lane at the edge of the tower, 210 metres up.",
    body: "Temperature-held water carried to the tower edge, with the lap lane running the long face of the plate.",
    intro: [
      "Level 60 is given over to water. A 25-metre lap lane runs the long face of the floor plate and ends in a glass-edged overflow, so from the water the surface appears to meet the sky directly.",
      "The pool is held at 28 °C all year, with a separate leisure basin and a heated deck. The surrounding glazing slides open on still days, and a wind screen rises automatically when gusts pick up.",
    ],
    features: [
      {
        title: "25 m lap lane",
        body: "Two lanes along the western face, marked for training, with early-morning sessions reserved for lap swimming.",
      },
      {
        title: "Leisure basin",
        body: "A shallower basin with in-water loungers set into the infinity edge, facing the harbour.",
      },
      {
        title: "Changing suites",
        body: "Private changing rooms with steam showers, towel service and lockers for every residence.",
      },
      {
        title: "Pool deck",
        body: "Heated stone deck with day beds and a juice bar served from the sky lounge kitchen below.",
      },
    ],
    facts: [
      ["Level", "60"],
      ["Height", "210 m"],
      ["Lap lane", "25 m × 2 lanes"],
      ["Water", "28 °C year-round"],
      ["Open", "06:00 — 22:00 daily"],
      ["Lap-only hours", "06:00 — 08:00"],
    ],
  },
  {
    slug: "sky-lounge",
    level: "L58 — 59",
    alt: "203 m",
    art: "lounge",
    title: "Sky Lounge",
    tagline: "Double-height dining and a bar level for evenings above the city.",
    body: "Double-height private dining and a bar level, bookable by residents for the evening.",
    intro: [
      "The sky lounge spans two floors. Level 58 is a double-height dining room with a long chef's table and a fully equipped catering kitchen; level 59 is a mezzanine bar that overlooks the room below and the city beyond.",
      "Residents can book the lounge for an evening, bring their own chef or use the building's catering partner, and host up to 40 guests without leaving the tower.",
    ],
    features: [
      {
        title: "Chef's table",
        body: "A 14-seat table in oak and travertine under pendant lights, set against the glazed harbour face.",
      },
      {
        title: "Mezzanine bar",
        body: "A curved bar on level 59 with lounge seating and a view down into the dining room.",
      },
      {
        title: "Catering kitchen",
        body: "A full professional kitchen with a separate service lift, so events never cross resident lobbies.",
      },
      {
        title: "Wine room",
        body: "Climate-controlled storage with individual lockers available to residents.",
      },
    ],
    facts: [
      ["Levels", "58 — 59"],
      ["Height", "203 m"],
      ["Capacity", "40 standing · 14 seated"],
      ["Bookings", "One evening slot per day"],
      ["Hours", "18:00 — 00:00"],
      ["Catering", "In-house partner or own chef"],
    ],
  },
];

export function getAmenity(slug: string) {
  return AMENITIES.find((a) => a.slug === slug);
}
