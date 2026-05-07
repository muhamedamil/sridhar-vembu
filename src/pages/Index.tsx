import { HeroThesis } from "@/components/sections/HeroThesis";
import { Origin } from "@/components/sections/Origin";
import { FirstRiskAndCliff } from "@/components/sections/FirstRiskAndCliff";
import { TheSystem } from "@/components/sections/TheSystem";
import { SchoolWithNoMarks } from "@/components/sections/SchoolWithNoMarks";
import { ZohoSchoolsCounter } from "@/components/sections/ZohoSchoolsCounter";
import { QuietPolicyHacker } from "@/components/sections/QuietPolicyHacker";
import { TheReturn } from "@/components/sections/TheReturn";
import { Philosophy } from "@/components/sections/Philosophy";
import { Tension } from "@/components/sections/Tension";
import { Finale } from "@/components/sections/Finale";
import { ScrollProgress } from "@/components/overlays/ScrollProgress";
import { WaxSealTransition } from "@/components/transitions/WaxSealTransition";


const Index = () => {
  return (
    <main className="relative">
      <ScrollProgress />

      <h1 className="sr-only">Sridhar Vembu — The Man Who Walked Back. A Brokai Labs tribute.</h1>
      <HeroThesis />
      <WaxSealTransition tone="soil" />
      <Origin />
      <WaxSealTransition tone="silicon" />
      <FirstRiskAndCliff />
      <WaxSealTransition tone="silicon" />
      <TheSystem />
      <WaxSealTransition tone="mixed" />
      <SchoolWithNoMarks />
      <WaxSealTransition tone="soil" />
      <ZohoSchoolsCounter />
      <WaxSealTransition tone="silicon" />
      <QuietPolicyHacker />
      <WaxSealTransition tone="soil" />
      <TheReturn />
      <WaxSealTransition tone="mixed" />
      <Philosophy />
      <WaxSealTransition tone="soil" />
      <Tension />
      <WaxSealTransition tone="soil" />
      <Finale />
    </main>
  );
};

export default Index;
