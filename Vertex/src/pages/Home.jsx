import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Factory,
  Settings,
} from 'lucide-react';

import HeroSection from '../components/sections/HeroSection';
import Section from '../components/ui/Section';
import WorkingProcess from '../components/sections/WorkingProcess';
import Industries from '../components/sections/Industries';
import Testimonials from '../components/sections/Testimonials';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import CTA from '../components/sections/CTA';

import { services } from '../data/siteData';

const aboutImage =
  'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1400&q=85';

const aboutFeatures = [
  {
    title: 'Manufacturer & Supplier',
    description:
      'An industrial business serving paper mill product enquiries.',
    icon: BadgeCheck,
  },
  {
    title: 'Paper Mill Focus',
    description:
      'Discuss the specifications that matter to your production needs.',
    icon: Settings,
  },
  {
    title: 'Based in Faridabad',
    description:
      'Located in New Industrial Town, Faridabad, Haryana.',
    icon: Factory,
  },
];

export default function Home() {
  return (
    <main className="bg-white">
      <HeroSection />

      {/* About preview */}
      <Section bg="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute -left-5 -top-5 h-32 w-32 rounded-full border-[18px] border-red-50"
            />

            <div className="relative overflow-hidden rounded-[2rem] bg-vertex-bg shadow-[0_25px_70px_rgba(10,10,10,0.14)]">
              <img
                src={aboutImage}
                alt="Industrial production facility"
                className="h-[430px] w-full object-cover sm:h-[520px]"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-red-200">
                  Our commitment
                </p>

                <p className="mt-2 max-w-sm text-xl font-bold leading-snug sm:text-2xl">
                  Your next production requirement starts with a conversation.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-3 max-w-[220px] rounded-2xl border border-vertex-light-gray bg-white p-5 shadow-xl sm:right-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-vertex-primary">
                <BriefcaseBusiness size={22} />
              </span>

              <p className="mt-3 font-bold text-vertex-black">
                Discuss Your Requirements
              </p>

              <p className="mt-1 text-sm leading-5 text-vertex-dark-gray">
                Share your application, quantity and product specifications.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-8 lg:pt-0"
          >
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-vertex-primary">
              <span className="h-px w-8 bg-vertex-primary" />
              About Vertex Workforce Solutions
            </span>

            <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-[-0.03em] text-vertex-black sm:text-4xl lg:text-5xl">
              Paper mill enquiries, made straightforward
            </h2>

            <p className="mt-6 text-base leading-8 text-vertex-dark-gray sm:text-lg">
              Vertex Workforce Solutions is based in Faridabad, Haryana, with paper mill
              listed as its product category. Our business is manufacturing and supply.
            </p>

            <p className="mt-4 text-base leading-8 text-vertex-dark-gray sm:text-lg">
              Speak with us about your application, required capacity and purchase plans.
              Start with the details that matter to your operation.
            </p>

            <div className="mt-8 space-y-4">
              {aboutFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="group flex gap-4 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-red-100 hover:bg-red-50/50"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-vertex-primary transition-all duration-300 group-hover:bg-vertex-primary group-hover:text-white">
                      <Icon size={22} />
                    </span>

                    <div>
                      <h3 className="font-bold text-vertex-black">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-vertex-dark-gray">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-2 font-bold text-vertex-black transition-colors hover:text-vertex-primary"
            >
              Know More About Us
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* Services */}
      <Section bg="white">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-vertex-primary">
              <span className="h-px w-8 bg-vertex-primary" />
              Products & Enquiries
            </span>

            <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.03em] text-vertex-black sm:text-4xl lg:text-5xl">
              Start with your product requirements
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-vertex-dark-gray sm:text-lg">
              Explore the paper mill category, prepare a bulk purchase enquiry or
              ask for the product details you need to make a decision.
            </p>
          </div>

          <Link
            to="/products"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-vertex-black bg-white px-6 py-3 font-semibold text-vertex-black transition-all duration-300 hover:border-vertex-primary hover:text-vertex-primary"
          >
            View Products
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => {
            const Icon = service.icon || BriefcaseBusiness;

            return (
              <motion.article
                key={service.id || service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                }}
                className="group relative overflow-hidden rounded-[1.5rem] border border-vertex-light-gray bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-red-100 hover:shadow-[0_24px_55px_rgba(10,10,10,0.09)]"
              >
                <div className="absolute right-0 top-0 h-24 w-24 translate-x-10 -translate-y-10 rounded-full bg-red-50 transition-transform duration-500 group-hover:scale-150" />

                <div className="relative z-10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-vertex-primary transition-all duration-300 group-hover:bg-vertex-primary group-hover:text-white">
                    <Icon size={26} />
                  </span>

                  <h3 className="mt-6 text-xl font-bold text-vertex-black">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-vertex-dark-gray">
                    {service.description}
                  </p>

                  <Link
                    to="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-vertex-primary"
                  >
                    Enquire Now
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Section>

      <WorkingProcess
        label="How It Works"
        heading="From Requirement to Enquiry"
      />

      <Industries
        label="Plan Your Enquiry"
        heading="The Details That Help Us Understand Your Needs"
      />

      <WhyChooseUs
        label="Why Vertex Workforce Solutions"
        heading="A Clear Starting Point for Your Purchase"
        description="Connect with Vertex Workforce Solutions to discuss paper mill products and the information you need before purchasing."
      />

      <Testimonials
        label="Company at a Glance"
        heading="Get to Know Vertex Workforce Solutions"
      />

      <CTA
        heading="Planning a Paper Mill Purchase?"
        description="Share your product requirements, quantity and delivery location to start a conversation."
        buttons={[
          {
            text: 'Send an Enquiry',
            type: 'primary',
            link: '/contact',
          },
          {
            text: 'View TradeIndia Profile',
            type: 'secondary',
            href: 'https://www.tradeindia.com/vertex-industries-10549694/',
          },
        ]}
      />
    </main>
  );
}
