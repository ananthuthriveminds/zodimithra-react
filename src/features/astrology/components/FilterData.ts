export const filterData = {
  sortBy: [
    "Popularity",
    "Experience: High to Low",
    "Experience: Low to High",
    "Orders: High to Low",
    "Orders: Low to High",
    "Price: High to Low",
    "Price: Low to High",
    "Rating: High to Low",
  ],

  skill: [
    "Face Reading",
    "KP",
    "Life Coach",
    "Nadi",
    "Numerology",
    "Palmistry",
    "Prashna",
    "Psychic",
    "Signature Reading",
    "Tarot",
  ],

  language: [
    "English",
    "Hindi",
    "Bengali",
    "Gujarati",
    "Kannada",
    "Malayalam",
    "Tamil",
    "Punjabi",
    "Telugu",
    "Urdu",
  ],

  gender: ["Male", "Female"],

  country: ["India", "Outside India"],

  topAstrologers: [
    "Celebrity",
    "Top Choice",
    "Rising Star",
    "All",
  ],
} as const;

export type FilterCategory = keyof typeof filterData;