import { HeroSection } from "@/components/landing/HeroSection";
import { Navbar } from "@/components/landing/Navbar";
import { TrustSection } from "@/components/landing/TrustSection";
import { UploadSection } from "@/components/landing/UploadSection";

export default function HomePage() {
  return (
    <div className="w-full space-y-10 bg-[#f7f9fc] pb-8">
      <Navbar />
      <HeroSection />
      <UploadSection />
      <TrustSection />
    </div>
  );
}
