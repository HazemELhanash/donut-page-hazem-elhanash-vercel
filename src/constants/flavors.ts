// constants/flavors.ts

export interface Flavor {
  id: string;
  name: string;                  // e.g. "Strawberry Donut"
  shortName: string;             // e.g. "Strawberry"
  description: string;
  bgColor: string;               // page background
  textColor: string;             // main text
  accentColor: string;           // buttons, highlights
  secondaryColor: string;        // e.g. button border/hover
  mainImage: string;             // /images/strawberry-main.png
  smallImage: string;            // small version for selector
  floatingElements: {
    fruit: string;               // e.g. strawberries
    leaf: string;
  }[];
}

export const FLAVORS: Flavor[] = [
  {
    id: "strawberry",
    name: "Strawberry Donut",
    shortName: "Strawberry",
    description:
      "Raised ring with strawberry frosting and round sprinkles",
    bgColor: "#FDDBE4",            
    textColor: "#000000",          
    accentColor: "#F8506D",        
    secondaryColor: "#FFB6C1",
    mainImage: "/images/strawberry-main.png",
    smallImage: "/images/strawberry-small.png",
    floatingElements: [
      { fruit: "/images/strawberry.png", leaf: "" },
      { fruit: "/images/strawberry.png", leaf: "" },
    ],
  },
  {
    id: "blueberry",
    name: "Blueberry Donut",
    shortName: "Blueberry",
    description:
      "Raised ring with blueberry frosting and colorful sprinkles",
    bgColor: "#DEF7FF",           
    textColor: "#000000",
    accentColor: "#44AABB",
    secondaryColor: "#81D4FA",
    mainImage: "/images/blueberry-main.png",
    smallImage: "/images/blueberry-small.png",
    floatingElements: [
      { fruit: "/images/blueberry.png", leaf: "" },
      { fruit: "/images/blueberry.png", leaf: "" },
      // etc.
    ],
  },
  {
    id: "chocolate",
    name: "Chocolate Donut",
    shortName: "Chocolate",
    description:
      "Raised ring with chocolate frosting and chocolate drizzle",
    bgColor: "#FFF2E3",            // off-white / light beige
    textColor: "#000000",
    accentColor: "#974F2D",
    secondaryColor: "#A1887F",
    mainImage: "/images/chocolate-main.png",
    smallImage: "/images/chocolate-small.png",
    floatingElements: [
      { fruit: "/images/chocolate-piece.png", leaf: "" },
      { fruit: "/images/chocolate-piece.png", leaf: "" },
      // adjust as needed
    ],
  },
];

export const DEFAULT_FLAVOR = FLAVORS[0]; // Strawberry initial