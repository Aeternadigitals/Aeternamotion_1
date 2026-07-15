import HeroSequence from "@/components/HeroSequence";
import EventDetails from "@/components/EventDetails";
import GalleryAndRSVP from "@/components/GalleryAndRSVP";
import WeddingGift from "@/components/WeddingGift";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full">
      <HeroSequence />
      
      <EventDetails />
      <WeddingGift />
      <GalleryAndRSVP />
    </main>
  );
}
