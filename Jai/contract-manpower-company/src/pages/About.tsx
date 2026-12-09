import PageHero from '../components/layout/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import Card from '../components/ui/Card';
import { Shield, Target, Zap, Users, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const values = [
    { title: "Reliability", desc: "We provide dependable workforce capacity that businesses can count on.", icon: Shield },
    { title: "Integrity", desc: "Transparent processes in sourcing, documentation and administration.", icon: CheckCircle },
    { title: "Responsiveness", desc: "Fast action to address operational demands and replacement needs.", icon: Zap },
    { title: "People First", desc: "Supporting the workforce through structured deployment and coordination.", icon: Users },
    { title: "Operational Excellence", desc: "A constant focus on keeping your operations moving smoothly.", icon: Target },
  ];

  return (
    <div>
      <PageHero 
        title="Building Workforce Solutions Around Real Business Needs" 
        description="We partner with businesses to provide practical, scalable manpower solutions."
      />
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <SectionHeading alignment="left" title="Our Story" />
            <div className="space-y-6 text-lg text-muted leading-relaxed">
              <p>
                Workforce shortages and unexpected operational demands can disrupt even the most structured businesses. Managing a large workforce involves significant hiring complexity, administrative overhead, and constant attention. 
              </p>
              <p>
                Jay Mata Di Corporate was built to solve this problem. We saw that businesses needed flexible staffing to respond to production spikes, seasonal demands, and expansion projects, but they didn't want to handle the ongoing burden of workforce administration alone.
              </p>
              <p>
                We focus on providing reliable deployment. By handling the screening, documentation, attendance coordination, and payroll inputs, we allow our clients to focus entirely on their core operations. Our goal is to ensure that when you need manpower, you have a dependable partner ready to deliver.
              </p>
            </div>
          </div>
          <div className="relative h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" 
              alt="Industrial Plant" 
              className="w-full h-full object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>

        <SectionHeading title="Our Values" subtitle="The principles that guide our workforce management." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card className="h-full border-t-4 border-t-accent hover:border-primary transition-colors">
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-primary mb-2">{value.title}</h3>
                  <p className="text-muted">{value.desc}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
