import SectionHeading from '../../ui/SectionHeading';
import Card from '../../ui/Card';
import { motion } from 'framer-motion';

export default function WorkforceManagement() {
  const modules = [
    { title: "RECRUITMENT", desc: "Identify suitable workforce." },
    { title: "SCREENING", desc: "Evaluate workers against requirements." },
    { title: "DOCUMENTATION", desc: "Coordinate required employee records." },
    { title: "ONBOARDING", desc: "Support workforce deployment and joining processes." },
    { title: "ATTENDANCE", desc: "Coordinate workforce attendance information." },
    { title: "ONGOING SUPPORT", desc: "Assist clients with workforce-related requirements." }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <SectionHeading 
              alignment="left"
              title="More Than Manpower Supply"
              className="mb-6"
            />
            <h3 className="text-2xl font-bold text-accent mb-6">Finding people is only the beginning.</h3>
            <p className="text-lg text-muted leading-relaxed">
              A dependable outsourced workforce needs continuous coordination. Jay Mata Di Corporate supports the workforce journey from sourcing and documentation through deployment and ongoing operational support.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {modules.map((mod, index) => (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card hover={false} className="h-full bg-soft border-transparent shadow-sm">
                  <h4 className="font-bold text-primary mb-2 text-sm uppercase">{mod.title}</h4>
                  <p className="text-sm text-muted">{mod.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
