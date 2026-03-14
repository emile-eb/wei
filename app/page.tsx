import Hero from "@/components/Hero";
import Signatures from "@/components/Signatures";
import FoodGalleryMosaic from "@/components/FoodGalleryMosaic";
import KitchenNotes from "@/components/KitchenNotes";
import Reviews from "@/components/Reviews";
import MenuPreview from "@/components/MenuPreview";
import VisitHours from "@/components/VisitHours";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Signatures />
      <FoodGalleryMosaic />
      <KitchenNotes />
      <Reviews />
      <MenuPreview />
      <VisitHours />
      <ContactSection />
    </main>
  );
}
