import SectionHeading from '../../ui/SectionHeading';
import { motion } from 'framer-motion';

export default function ProcessTimeline() {
  const steps = [
    {
      num: "01",
      title: "UNDERSTAND YOUR REQUIREMENT",
      desc: "We discuss roles, workforce quantity, location, shifts, skills and expected deployment timelines."
    },
    {
      num: "02",
      title: "SOURCE THE WORKFORCE",
      desc: "Our recruitment team identifies suitable candidates based on the agreed workforce requirement."
    },
    {
      num: "03",
      title: "SCREEN & DOCUMENT",
      desc: "Candidates are screened and required documentation is coordinated before deployment."
    },
    {
      num: "04",
      title: "DEPLOY",
      desc: "Selected workers are mobilized and deployed according to the agreed requirement."
    },
    {
      num: "05",
      title: "SUPPORT & MANAGE",
      desc: "We continue supporting workforce coordination, attendance inputs, replacement requirements and client communication."
    }
  ];

  return (
    <section className="py-20 bg-soft overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <SectionHeading 
          title="From Workforce Requirement to Deployment"
          alignment="center"
        />
        
        <div className="relative mt-16">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-1 bg-border z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 bg-white rounded-full border-4 border-primary flex items-center justify-center text-3xl font-bold text-accent shadow-lg mb-6">
                  {step.num}
                </div>
                <h4 className="text-lg font-bold text-primary mb-3 min-h-[56px] flex items-center justify-center">{step.title}</h4>
                <p className="text-sm text-muted">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
