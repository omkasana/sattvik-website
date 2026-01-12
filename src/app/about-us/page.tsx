import MissionSection from "@/components/AboutUs/MissionSection";
import WelcomeSection from "@/components/AboutUs/Section1";
import VisionSection from "@/components/AboutUs/VisionSection";
import ClientsSection from "@/components/common/ClientsSection";

export default function AboutUs() {
    return (
        <>
            <WelcomeSection />
            <VisionSection />
            <MissionSection/>
            <ClientsSection/>
        </>
    )
}