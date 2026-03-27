import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WebsiteServices from "../components/WebsiteServices";
import Portfolio from "../components/Portfolio";
import AdminFeature from "../components/AdminFeature";
import Packages from "../components/Packages";
import Process from "../components/Process";
import WhyChooseUs from "../components/WhyChooseUs";
import CTASection from "../components/CTASection";
import Services from "../components/Services";
import PainPointsSection from "../components/PainPointsSection";
import RealTransformations from "../components/RealTransformations";
import FoundersSection from "../components/FoundersSection";
import ContactSection from "../components/ContactSection";
import FloatingIcons from "../components/FloatingIcons";

export default function Home() {
    return (
        <main className="min-h-screen bg-[#0F0F0F] text-white overflow-x-hidden pt-4">
            <Navbar />
            <Hero />
            <FloatingIcons />

            <div className="space-y-0">
                <PainPointsSection />
                
                {/* New Focus: Website Development */}
                <WebsiteServices />
                
                {/* New Sections */}
                <Portfolio />
                <AdminFeature />
                <Process />
                <Packages />
                
                {/* Secondary: Generative AI Services etc */}
                <Services />
                
                {/* Old Success section */}
                <RealTransformations />
                
                <WhyChooseUs />
                <FoundersSection />
                <CTASection />
            </div>

            <ContactSection />

            <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5">
                <p>© {new Date().getFullYear()} The Velvet Agency. All rights reserved.</p>
            </footer>
        </main>
    );
}
