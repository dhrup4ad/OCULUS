import { ChallengeSection } from './components/ChallengeSection';
import { ClosingAndFooter } from './components/ClosingAndFooter';
import { CoverageSection } from './components/CoverageSection';
import { DesignStudioSection } from './components/DesignStudioSection';
import { HapticSimulatorSection } from './components/HapticSimulatorSection';
import { HeroSection } from './components/HeroSection';
import { IntroducingSection } from './components/IntroducingSection';
import { Navbar } from './components/Navbar';
import { RoadmapSection } from './components/RoadmapSection';
import { StorySection } from './components/StorySection';
import { TechnologySection } from './components/TechnologySection';
import { WorkflowSection } from './components/WorkflowSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#07090D] text-[#F5F7FA]">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#54DDF0] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#07090D]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main>
        <HeroSection />
        <ChallengeSection />
        <IntroducingSection />
        <WorkflowSection />
        <TechnologySection />
        <CoverageSection />
        <HapticSimulatorSection />
        <DesignStudioSection />
        <RoadmapSection />
        <StorySection />
      </main>

      <ClosingAndFooter />
    </div>
  );
}

export default App;
