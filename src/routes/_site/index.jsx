import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import TrendingGrid from "@/components/home/TrendingGrid";
import HowItWorks from "@/components/home/HowItWorks";
import CollectionBands from "@/components/home/CollectionBands";
import CtaBand from "@/components/home/CtaBand";
import { destinations } from "@/data/destinations";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "ROAMIQ — Interactive travel discovery and planning" },
      {
        name: "description",
        content:
          "Discover hand-picked destinations and build a day-by-day trip around them with ROAMIQ, an interactive travel discovery and planning platform.",
      },
      { property: "og:title", content: "ROAMIQ — Find the places that stay with you" },
      {
        property: "og:description",
        content: "Explore curated destinations, then plan the days around them.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featured = [...destinations].sort((a, b) => b.rating - a.rating).slice(0, 3);
  return (
    <>
      <Hero />
      <TrendingGrid items={featured} />
      <HowItWorks />
      <CollectionBands />
      <CtaBand />
    </>
  );
}