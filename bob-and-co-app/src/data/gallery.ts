import type { Photo } from './services';
import type { ServiceSlug } from './site';

export type GalleryItem = {
  service: ServiceSlug;
  /** Spans two rows in the gallery grid. */
  tall: boolean;
  photo: Photo;
};

export const GALLERY: GalleryItem[] = [
  {
    "service": "kitchens",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-kitchen-after.jpg",
      "alt": "Remodeled kitchen with white shaker cabinets, herringbone tile backsplash, stainless appliances and wood-look plank floors",
      "badge": "After"
    }
  },
  {
    "service": "kitchens",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-kitchen2-after.jpg",
      "alt": "Coastal-style kitchen remodel with white cabinets, a light blue beadboard island with a butcher-block top, woven pendant lights and a blue subway tile backsplash",
      "badge": "After"
    }
  },
  {
    "service": "bathrooms",
    "tall": true,
    "photo": {
      "src": "/assets/projects/bc-bath-after.jpg",
      "alt": "Remodeled bathroom with a gray shaker vanity, black fixtures, large gray floor tile and a glass walk-in shower",
      "badge": "After"
    }
  },
  {
    "service": "bathrooms",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-bath2-after.jpg",
      "alt": "Coastal-style bathroom remodel with a light blue vanity, a shiplap wall, floating wood shelves and a frameless tiled walk-in shower",
      "badge": "After"
    }
  },
  {
    "service": "bathrooms",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-bath3-after.jpg",
      "alt": "Bathroom remodel with deep green walls and tile, a frameless walk-in shower with a lit niche, and a green vanity with brass hardware",
      "badge": "After"
    }
  },
  {
    "service": "basements",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-basement-after.jpg",
      "alt": "Finished basement family room with recessed lights, wood-look plank floors and a trimmed support column",
      "badge": "After"
    }
  },
  {
    "service": "basements",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-basement2-after.jpg",
      "alt": "Finished basement with a sectional seating area, recessed lighting, plank flooring and a wet bar with stools",
      "badge": "After"
    }
  },
  {
    "service": "garage-builds",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-garage-after.jpg",
      "alt": "Renovated garage with a gray flake epoxy floor, black storage cabinets, a workbench and LED lighting",
      "badge": "After"
    }
  },
  {
    "service": "garage-builds",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-garage2-after.jpg",
      "alt": "Renovated garage with a gray flake epoxy floor, a black carriage-style door with windows, recessed lights and a lit tool wall",
      "badge": "After"
    }
  },
  {
    "service": "garage-builds",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-garage3-after.jpg",
      "alt": "The same two-car garage after a glossy gray flake epoxy floor coating",
      "badge": "After"
    }
  },
  {
    "service": "flooring",
    "tall": true,
    "photo": {
      "src": "/assets/projects/bc-bedroom-after.jpg",
      "alt": "Remodeled bedroom with soft gray walls, white built-in wardrobes with a window seat, and new plank flooring",
      "badge": "After"
    }
  },
  {
    "service": "flooring",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-living-after.jpg",
      "alt": "Restored living room with fresh gray walls, white crown molding, recessed lights and a painted brick fireplace",
      "badge": "After"
    }
  },
  {
    "service": "flooring",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-living3-after.jpg",
      "alt": "Living room remodel with dark hardwood floors, a stacked-stone fireplace with a wood mantel, and recessed lighting",
      "badge": "After"
    }
  },
  {
    "service": "flooring",
    "tall": false,
    "photo": {
      "src": "/assets/projects/bc-bedroom3-after.jpg",
      "alt": "Bedroom remodel with new wood-look plank flooring, a teal shiplap accent wall and a woven drum light fixture",
      "badge": "After"
    }
  }
];
