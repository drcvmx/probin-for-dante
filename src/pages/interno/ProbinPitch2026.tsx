import PitchHeader from "@/components/pitch/PitchHeader";
import PitchNavDots from "@/components/pitch/PitchNavDots";
import PitchIntro from "@/components/pitch/PitchIntro";
import PitchTeam from "@/components/pitch/PitchTeam";
import PitchPlans from "@/components/pitch/PitchPlans";
import PitchRules from "@/components/pitch/PitchRules";
import PitchMetrics from "@/components/pitch/PitchMetrics";
import PitchPipeline from "@/components/pitch/PitchPipeline";
import PitchSystem from "@/components/pitch/PitchSystem";
import PitchCadence from "@/components/pitch/PitchCadence";
import PitchScorecard from "@/components/pitch/PitchScorecard";
import PitchRoadmap from "@/components/pitch/PitchRoadmap";
import PitchClosing from "@/components/pitch/PitchClosing";

const ProbinPitch2026 = () => {
  return (
    <div className="min-h-screen bg-background">
      <PitchHeader />
      <PitchNavDots />
      <main className="pt-16">
        <PitchIntro />
        <PitchTeam />
        <PitchPlans />
        <PitchRules />
        <PitchMetrics />
        <PitchPipeline />
        <PitchSystem />
        <PitchCadence />
        <PitchScorecard />
        <PitchRoadmap />
        <PitchClosing />
      </main>
    </div>
  );
};

export default ProbinPitch2026;
