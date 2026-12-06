import { indiaDestinations } from "@/data/india-destinations";
import { worldDestinations } from "@/data/world-destinations";

const photo = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Section photography for the eating and staying panels on each place page.
const foodPhotos = [
  photo("photo-1414235077428-338989a2e8c0"),
  photo("photo-1517248135467-4c7edcad34c4"),
  photo("photo-1555396273-367ea4eb4db5"),
  photo("photo-1504674900247-0877df9cc836"),
  photo("photo-1512058564366-18510be2db19"),
];

const stayPhotos = [
  photo("photo-1566073771259-6a8506099945"),
  photo("photo-1571896349842-33c89424de2d"),
  photo("photo-1611892440504-42a792e24d32"),
  photo("photo-1582719508461-905c673771fd"),
  photo("photo-1445019980597-93fa8acb246c"),
];

const places = [...indiaDestinations, ...worldDestinations];

export const destinations = places.map((destination, index) => ({
  ...destination,
  foodImage: foodPhotos[index % foodPhotos.length],
  stayImage: stayPhotos[index % stayPhotos.length],
}));

export const moods = ["Mountains", "Cities", "Islands", "Cold", "Wild", "Food"];

export const regions = [
  "India",
  "Asia",
  "Europe",
  "North America",
  "South America",
  "Africa",
  "Middle East",
  "Oceania",
];

export function getDestination(slug) {
  return destinations.find((d) => d.slug === slug);
}

function matchesRegion(destination, region) {
  if (!region) return true;
  if (region === "India") return destination.country === "India";
  return destination.region === region;
}

export function searchDestinations({ q, mood, region }) {
  const term = (q || "").trim().toLowerCase();
  return destinations.filter((d) => {
    const matchesTerm =
      !term ||
      [
        d.name,
        d.country,
        d.region,
        d.tagline,
        ...d.moods,
        ...(d.food || []).map((f) => `${f.name} ${f.cuisine}`),
        ...(d.stays || []).map((s) => s.name),
      ]
        .join(" ")
        .toLowerCase()
        .includes(term);
    const matchesMood = !mood || d.moods.includes(mood);
    return matchesTerm && matchesMood && matchesRegion(d, region);
  });
}

export function destinationsInCountry(country) {
  return destinations.filter((d) => d.country === country);
}