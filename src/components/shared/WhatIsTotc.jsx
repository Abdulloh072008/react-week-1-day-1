import SectionHeader from './SectionHeader';
import TotcCard from './TotcCard';

const WhatIsTotc = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <SectionHeader 
        title="What is"
        highlight="TOTC?"
        description="TOTC is a platform that allows educators to create online classes whereby they can store the course materials online; manage assignments, quizzes and exams; monitor due dates; grade results and provide students with feedback all in one place."
      />

      <TotcCard />
    </section>
  );
};

export default WhatIsTotc;
