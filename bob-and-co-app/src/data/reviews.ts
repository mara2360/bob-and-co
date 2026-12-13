export type Review = {
  quote: string;
  name: string;
  project: string;
  town: string;
  /** Extra label after the town, e.g. "Sample review". */
  note: string;
};

/** Reviews shown before "Show all" is pressed. */
export const VISIBLE_REVIEWS = 6;

export const REVIEWS: Review[] = [
  {
    "quote": "Bob walked us through every step of our kitchen remodel, and the crew left the house clean every day. The cabinets and tile came out better than we pictured.",
    "name": "Sarah K.",
    "project": "Kitchen remodel",
    "town": "Edina",
    "note": "Sample review"
  },
  {
    "quote": "Our unfinished basement is now where everyone hangs out. We always knew who was coming and when, and Bob answered every call himself.",
    "name": "Mike & Jen T.",
    "project": "Basement finishing",
    "town": "Woodbury",
    "note": "Sample review"
  },
  {
    "quote": "The tile work in our new shower is spot on: straight lines, clean grout, and they finished when they said they would.",
    "name": "Laura P.",
    "project": "Bathroom remodel",
    "town": "Maple Grove",
    "note": "Sample review"
  },
  {
    "quote": "The new garage is solid and the epoxy floor looks great. The same crew did everything from framing to the final coat, which made it easy.",
    "name": "Dave R.",
    "project": "Garage build",
    "town": "Lakeville",
    "note": "Sample review"
  },
  {
    "quote": "They swapped the carpet in three rooms for hardwood, and the transitions between rooms are seamless. Clear pricing and no surprises.",
    "name": "Anna M.",
    "project": "Flooring",
    "town": "Roseville",
    "note": "Sample review"
  },
  {
    "quote": "We did the kitchen and new floors as one project. Having one crew handle both kept the schedule tight and the quality consistent.",
    "name": "Chris & Nicole B.",
    "project": "Kitchen and flooring",
    "town": "Eden Prairie",
    "note": "Sample review"
  },
  {
    "quote": "Our hall bath went from dated to bright and easy to keep clean. Bob helped us pick a vanity that actually fits the space.",
    "name": "Tom H.",
    "project": "Bathroom remodel",
    "town": "Plymouth",
    "note": "Sample review"
  },
  {
    "quote": "We finally have a guest room and an office downstairs. The crew was respectful, on time and careful with our home.",
    "name": "Jessica L.",
    "project": "Basement finishing",
    "town": "Burnsville",
    "note": "Sample review"
  },
  {
    "quote": "They leveled our subfloor before putting down the new plank flooring, and it shows. No squeaks, no gaps, just a great-looking floor.",
    "name": "Mark S.",
    "project": "Flooring",
    "town": "Minnetonka",
    "note": "Sample review"
  }
];
