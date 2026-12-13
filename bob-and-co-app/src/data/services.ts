import type { ServiceSlug } from './site';

export type Photo = {
  src: string;
  alt: string;
  /** Shown as a small label in the photo's corner. */
  badge?: 'Before' | 'After';
};

export type Faq = { q: string; a: string };

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Browser tab title and search description for the service page. */
  title: string;
  description: string;
  lede: string;
  heroImage: Photo;
  introTitle: string;
  introText: string;
  included: string[];
  startLabel: string;
  /** The before/after pair beside the intro. */
  media: Photo[];
  workTitle: string;
  /** Optional sentence shown beside the work heading. */
  workNote?: string;
  /** Four photos per row instead of three. */
  stripFour: boolean;
  work: Photo[];
  faqTitle: string;
  faqs: Faq[];
  relatedTitle: string;
  related: ServiceSlug[];
  /** The card used on the home and services pages. */
  card: { image: Photo; title: string; text: string; linkLabel: string };
};

export const SERVICES: Service[] = [
  {
    "slug": "kitchens",
    "name": "Kitchens",
    "title": "Kitchen Remodeling in Minnesota | Bob & Co.",
    "description": "Kitchens from Bob & Co., serving Minnesota: A layout that fits how you cook, gather and store things, built to handle everyday use for years. Call (612) 555-0142.",
    "lede": "A layout that fits how you cook, gather and store things, built to handle everyday use for years.",
    "heroImage": {
      "src": "/assets/projects/bc-kitchen-after.jpg",
      "alt": "Remodeled kitchen with white shaker cabinets, herringbone tile backsplash, stainless appliances and wood-look plank floors"
    },
    "introTitle": "A kitchen planned around your routine",
    "introText": "We start with how you actually use the room: who cooks, where groceries land, where everyone ends up when people come over. Then we plan the layout, storage and finishes around it and build it with our own crew.",
    "included": [
      "Layout changes and wall removal",
      "Cabinetry, islands and pantries",
      "Countertops and backsplashes",
      "New flooring and trim",
      "Painting and finish carpentry",
      "Lighting and fixture updates"
    ],
    "startLabel": "Start your kitchen project",
    "media": [
      {
        "src": "/assets/projects/bc-kitchen-after.jpg",
        "alt": "Remodeled kitchen with white shaker cabinets, herringbone tile backsplash, stainless appliances and wood-look plank floors",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-kitchen-before.jpg",
        "alt": "Kitchen before the remodel, with dated oak cabinets, laminate counters, a white range and worn tile floor",
        "badge": "Before"
      }
    ],
    "workTitle": "Recent kitchen projects",
    "stripFour": true,
    "work": [
      {
        "src": "/assets/projects/bc-kitchen2-before.jpg",
        "alt": "Kitchen before the remodel, with dark gray cabinets, a mosaic tile backsplash and speckled granite counters",
        "badge": "Before"
      },
      {
        "src": "/assets/projects/bc-kitchen2-after.jpg",
        "alt": "Coastal-style kitchen remodel with white cabinets, a light blue beadboard island with a butcher-block top, woven pendant lights and a blue subway tile backsplash",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-kitchen-before.jpg",
        "alt": "Kitchen before the remodel, with dated oak cabinets, laminate counters, a white range and worn tile floor",
        "badge": "Before"
      },
      {
        "src": "/assets/projects/bc-kitchen-after.jpg",
        "alt": "Remodeled kitchen with white shaker cabinets, herringbone tile backsplash, stainless appliances and wood-look plank floors",
        "badge": "After"
      }
    ],
    "faqTitle": "Kitchen Remodeling questions",
    "faqs": [
      {
        "q": "Is your work covered by a warranty?",
        "a": "Yes. We offer a 1-year warranty on labor."
      },
      {
        "q": "Who will I talk to during my project?",
        "a": "You’ll talk directly with Bob, from the first walkthrough to the final one."
      },
      {
        "q": "Can you combine a kitchen project with other work?",
        "a": "Yes. Our crew handles framing, carpentry, flooring and painting in-house, so we can plan several trades into one project and one schedule."
      }
    ],
    "relatedTitle": "Often paired with kitchens",
    "related": [
      "bathrooms",
      "flooring"
    ],
    "card": {
      "image": {
        "src": "/assets/projects/bc-kitchen-after.jpg",
        "alt": "Remodeled kitchen with white shaker cabinets, herringbone tile backsplash, stainless appliances and wood-look plank floors",
        "badge": "After"
      },
      "title": "Kitchens",
      "text": "A layout that fits how you cook, gather and store things, built to handle everyday use for years.",
      "linkLabel": "View kitchens"
    }
  },
  {
    "slug": "bathrooms",
    "name": "Bathrooms",
    "title": "Bathroom Remodeling in Minnesota | Bob & Co.",
    "description": "Bathrooms from Bob & Co., serving Minnesota: Better storage, better light and careful tile work, so busy mornings feel easier. Call (612) 555-0142.",
    "lede": "Better storage, better light and careful tile work, so busy mornings feel easier.",
    "heroImage": {
      "src": "/assets/projects/bc-bath-after.jpg",
      "alt": "Remodeled bathroom with a gray shaker vanity, black fixtures, large gray floor tile and a glass walk-in shower"
    },
    "introTitle": "A calmer, easier bathroom",
    "introText": "Good bathrooms come down to details: enough storage, the right light at the mirror, and tile that is set straight and sealed well. Whether it is a primary suite, a hall bath or a powder room, we take care of those details so the room works every day.",
    "included": [
      "Full bathroom remodels",
      "Walk-in showers and tub replacements",
      "Tile floors and shower walls",
      "Vanities and built-in storage",
      "Fixtures, mirrors and lighting",
      "Painting and trim"
    ],
    "startLabel": "Start your bathroom project",
    "media": [
      {
        "src": "/assets/projects/bc-bath3-after.jpg",
        "alt": "Bathroom remodel with deep green walls and tile, a frameless walk-in shower with a lit niche, and a green vanity with brass hardware",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-bath3-before.jpg",
        "alt": "Bathroom before the remodel, with an oak vanity, a framed sliding tub door and a bare-bulb light bar",
        "badge": "Before"
      }
    ],
    "workTitle": "Recent bathroom projects",
    "stripFour": true,
    "work": [
      {
        "src": "/assets/projects/bc-bath2-before.jpg",
        "alt": "Bathroom before the remodel, with an oak vanity, beige walls and a framed sliding shower door",
        "badge": "Before"
      },
      {
        "src": "/assets/projects/bc-bath2-after.jpg",
        "alt": "Coastal-style bathroom remodel with a light blue vanity, a shiplap wall, floating wood shelves and a frameless tiled walk-in shower",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-bath-before.jpg",
        "alt": "Bathroom before the remodel, with peeling walls, an old oak vanity, stained hex floor tile and a worn tub",
        "badge": "Before"
      },
      {
        "src": "/assets/projects/bc-bath-after.jpg",
        "alt": "Remodeled bathroom with a gray shaker vanity, black fixtures, large gray floor tile and a glass walk-in shower",
        "badge": "After"
      }
    ],
    "faqTitle": "Bathroom Remodeling questions",
    "faqs": [
      {
        "q": "Is your work covered by a warranty?",
        "a": "Yes. We offer a 1-year warranty on labor."
      },
      {
        "q": "Who will I talk to during my project?",
        "a": "You’ll talk directly with Bob, from the first walkthrough to the final one."
      },
      {
        "q": "Can you combine a bathroom project with other work?",
        "a": "Yes. Our crew handles framing, carpentry, flooring and painting in-house, so we can plan several trades into one project and one schedule."
      }
    ],
    "relatedTitle": "Often paired with bathrooms",
    "related": [
      "kitchens",
      "flooring"
    ],
    "card": {
      "image": {
        "src": "/assets/projects/bc-bath-after.jpg",
        "alt": "Remodeled bathroom with a gray shaker vanity, black fixtures, large gray floor tile and a glass walk-in shower",
        "badge": "After"
      },
      "title": "Bathrooms",
      "text": "Better storage, better light and careful tile work, so busy mornings feel easier.",
      "linkLabel": "View bathrooms"
    }
  },
  {
    "slug": "basements",
    "name": "Basements",
    "title": "Basement Finishing in Minnesota | Bob & Co.",
    "description": "Basements from Bob & Co., serving Minnesota: Turn unused square footage into a family room, guest suite, gym or office. Call (612) 555-0142.",
    "lede": "Turn unused square footage into a family room, guest suite, gym or office.",
    "heroImage": {
      "src": "/assets/projects/bc-basement-after.jpg",
      "alt": "Finished basement family room with recessed lights, wood-look plank floors and a trimmed support column"
    },
    "introTitle": "Square footage you’ll actually use",
    "introText": "A finished basement should feel like part of the house, not an afterthought. We plan the space around what you need it for, then frame, floor, trim and paint it to the same standard as the floors above.",
    "included": [
      "Family rooms and rec rooms",
      "Guest suites and home offices",
      "Home gyms and hobby rooms",
      "Framing and walls",
      "Flooring, including LVP and epoxy",
      "Built-ins, bars and stair trim"
    ],
    "startLabel": "Start your basement project",
    "media": [
      {
        "src": "/assets/projects/bc-basement2-after.jpg",
        "alt": "Finished basement with a sectional seating area, recessed lighting, plank flooring and a wet bar with stools"
      },
      {
        "src": "/assets/projects/bc-basement2-before.jpg",
        "alt": "Unfinished basement before the remodel, with exposed joists, ductwork, a water heater and a bare concrete floor",
        "badge": "Before"
      }
    ],
    "workTitle": "Recent basement projects",
    "stripFour": true,
    "work": [
      {
        "src": "/assets/projects/bc-basement2-before.jpg",
        "alt": "Unfinished basement before the remodel, with exposed joists, ductwork, a water heater and a bare concrete floor",
        "badge": "Before"
      },
      {
        "src": "/assets/projects/bc-basement2-after.jpg",
        "alt": "Finished basement with a sectional seating area, recessed lighting, plank flooring and a wet bar with stools",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-basement-before.jpg",
        "alt": "Unfinished basement before the remodel, with exposed joists and bare concrete walls and floor",
        "badge": "Before"
      },
      {
        "src": "/assets/projects/bc-basement-after.jpg",
        "alt": "Finished basement family room with recessed lights, wood-look plank floors and a trimmed support column",
        "badge": "After"
      }
    ],
    "faqTitle": "Basement Finishing questions",
    "faqs": [
      {
        "q": "Is your work covered by a warranty?",
        "a": "Yes. We offer a 1-year warranty on labor."
      },
      {
        "q": "Who will I talk to during my project?",
        "a": "You’ll talk directly with Bob, from the first walkthrough to the final one."
      },
      {
        "q": "Can you combine a basement project with other work?",
        "a": "Yes. Our crew handles framing, carpentry, flooring and painting in-house, so we can plan several trades into one project and one schedule."
      }
    ],
    "relatedTitle": "Often paired with basements",
    "related": [
      "flooring",
      "bathrooms"
    ],
    "card": {
      "image": {
        "src": "/assets/projects/bc-basement-after.jpg",
        "alt": "Finished basement family room with recessed lights, wood-look plank floors and a trimmed support column",
        "badge": "After"
      },
      "title": "Basements",
      "text": "Turn unused square footage into a family room, guest suite, gym or office.",
      "linkLabel": "View basements"
    }
  },
  {
    "slug": "garage-builds",
    "name": "Garage Builds",
    "title": "Garage Builds in Minnesota | Bob & Co.",
    "description": "Garage Builds from Bob & Co., serving Minnesota: New garage builds, framed and finished by our crew, with an epoxy floor to finish the job. Call (612) 555-0142.",
    "lede": "New garage builds, framed and finished by our crew, with an epoxy floor to finish the job.",
    "heroImage": {
      "src": "/assets/projects/bc-garage-after.jpg",
      "alt": "Renovated garage with a gray flake epoxy floor, black storage cabinets, a workbench and LED lighting"
    },
    "introTitle": "A garage built to work hard",
    "introText": "From the framing to the floor, we build garages that hold up to everyday use. Every build can finish with an epoxy floor coating, applied over properly ground and repaired concrete so it bonds and lasts.",
    "included": [
      "New garage builds",
      "Framing and structure",
      "Doors, windows and trim",
      "Epoxy floor coatings",
      "Concrete prep and crack repair",
      "Shelving, storage and workbenches"
    ],
    "startLabel": "Start your garage project",
    "media": [
      {
        "src": "/assets/projects/bc-garage2-after.jpg",
        "alt": "Renovated garage with a gray flake epoxy floor, a black carriage-style door with windows, recessed lights and a lit tool wall",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-garage2-before.jpg",
        "alt": "Garage before the renovation, with cracked, water-stained walls, a worn white door and a stained concrete floor",
        "badge": "Before"
      }
    ],
    "workTitle": "Recent garage projects",
    "stripFour": false,
    "work": [
      {
        "src": "/assets/projects/bc-garage3-before.jpg",
        "alt": "Two-car garage before the floor coating, with an oil-stained, patchy concrete floor",
        "badge": "Before"
      },
      {
        "src": "/assets/projects/bc-garage3-after.jpg",
        "alt": "The same two-car garage after a glossy gray flake epoxy floor coating",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-garage-d1.jpg",
        "alt": "Garage detail: black tool cabinets, butcher-block workbench and slatwall tool storage"
      }
    ],
    "faqTitle": "Garage Builds questions",
    "faqs": [
      {
        "q": "Is your work covered by a warranty?",
        "a": "Yes. We offer a 1-year warranty on labor."
      },
      {
        "q": "Who will I talk to during my project?",
        "a": "You’ll talk directly with Bob, from the first walkthrough to the final one."
      },
      {
        "q": "Can you combine a garage project with other work?",
        "a": "Yes. Our crew handles framing, carpentry, flooring and painting in-house, so we can plan several trades into one project and one schedule."
      }
    ],
    "relatedTitle": "Often paired with garage builds",
    "related": [
      "flooring",
      "basements"
    ],
    "card": {
      "image": {
        "src": "/assets/projects/bc-garage-after.jpg",
        "alt": "Renovated garage with a gray flake epoxy floor, black storage cabinets, a workbench and LED lighting",
        "badge": "After"
      },
      "title": "Garage Builds",
      "text": "New garage builds, framed and finished by our crew, with an epoxy floor to finish the job.",
      "linkLabel": "View garage builds"
    }
  },
  {
    "slug": "flooring",
    "name": "Flooring",
    "title": "Flooring Installation in Minnesota | Bob & Co.",
    "description": "Flooring from Bob & Co., serving Minnesota: Hardwood, engineered wood, luxury vinyl and tile, installed over a properly prepped subfloor. Call (612) 555-0142.",
    "lede": "Hardwood, engineered wood, luxury vinyl and tile, installed over a properly prepped subfloor.",
    "heroImage": {
      "src": "/assets/projects/bc-living-after.jpg",
      "alt": "Restored living room with fresh gray walls, white crown molding, recessed lights and a painted brick fireplace"
    },
    "introTitle": "Floors that stay flat, quiet and tight",
    "introText": "Most flooring problems start underneath. We prep the subfloor properly before anything goes down, then install and trim it out so the transitions are clean from room to room.",
    "included": [
      "Hardwood and engineered wood",
      "Luxury vinyl plank (LVP)",
      "Tile floors",
      "Subfloor prep and leveling",
      "Transitions, thresholds and stair nosing",
      "Baseboard and shoe molding"
    ],
    "startLabel": "Start your flooring project",
    "media": [
      {
        "src": "/assets/projects/bc-living3-after.jpg",
        "alt": "Living room remodel with dark hardwood floors, a stacked-stone fireplace with a wood mantel, and recessed lighting",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-living4-before.jpg",
        "alt": "Living room before the remodel, with worn beige carpet, a tiled fireplace with an oak mantel and a dated ceiling fan",
        "badge": "Before"
      }
    ],
    "workTitle": "Recent flooring projects",
    "workNote": "Photos from our flooring projects will go here.",
    "stripFour": false,
    "work": [
      {
        "src": "/assets/projects/bc-bedroom3-before.jpg",
        "alt": "Bedroom before the remodel, with beige carpet, oak window trim and plain walls",
        "badge": "Before"
      },
      {
        "src": "/assets/projects/bc-bedroom3-after.jpg",
        "alt": "Bedroom remodel with new wood-look plank flooring, a teal shiplap accent wall and a woven drum light fixture",
        "badge": "After"
      },
      {
        "src": "/assets/projects/bc-basement2-after.jpg",
        "alt": "Finished basement with a sectional seating area, recessed lighting, plank flooring and a wet bar with stools",
        "badge": "After"
      }
    ],
    "faqTitle": "Flooring Installation questions",
    "faqs": [
      {
        "q": "Is your work covered by a warranty?",
        "a": "Yes. We offer a 1-year warranty on labor."
      },
      {
        "q": "Who will I talk to during my project?",
        "a": "You’ll talk directly with Bob, from the first walkthrough to the final one."
      },
      {
        "q": "Can you combine a flooring project with other work?",
        "a": "Yes. Our crew handles framing, carpentry, flooring and painting in-house, so we can plan several trades into one project and one schedule."
      }
    ],
    "relatedTitle": "Often paired with flooring",
    "related": [
      "kitchens",
      "basements"
    ],
    "card": {
      "image": {
        "src": "/assets/projects/bc-living-after.jpg",
        "alt": "Restored living room with fresh gray walls, white crown molding, recessed lights and a painted brick fireplace",
        "badge": "After"
      },
      "title": "Flooring",
      "text": "Hardwood, engineered wood, luxury vinyl and tile, installed over a properly prepped subfloor.",
      "linkLabel": "View flooring"
    }
  }
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
