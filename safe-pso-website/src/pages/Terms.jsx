import React from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms and Conditions | Safe PSO Bouncer Services"
        description="Terms of service, deployment guidelines, and policies for Safe PSO Bouncer Services in Delhi NCR."
        canonical="/terms-and-conditions"
      />

      <section className="bg-[#0E1626] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-shield-dark-pattern opacity-40 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Terms & Conditions
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Last Updated: October 2026 • Safe PSO Security Services
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-[#4B5563] text-sm sm:text-base leading-relaxed space-y-8">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              1. Scope of Private Security & PSO Services
            </h2>
            <p>
              Safe PSO Bouncer Services provides licensed armed Personal Security Officers (PSOs), ex-servicemen escorts, and event bouncers for lawful protective, defensive, and crowd-management purposes within Delhi NCR and authorized interstate transit routes.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              2. Strict No-Advance Payment Terms
            </h2>
            <p>
              In accordance with our anti-scam policy, Safe PSO does NOT solicit advance deposits from private or corporate clients prior to the physical arrival of staff. Clients must inspect the turnout, firearm licenses, and identity credentials of the assigned officers upon arrival before making payment.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              3. Arms Licensing & Lawful Conduct
            </h2>
            <p>
              All weapons carried by our armed PSOs possess valid government licenses issued under the Indian Arms Act. Under no circumstances will our armed officers engage in unlawful aggression, coercion, physical violence, or illegal property seizures. The firearms are strictly for personal defense and life protection.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              4. Duty Hours & Overtime
            </h2>
            <p>
              Standard service quotes are based on an 8-hour shift per guard. Should the assignment extend beyond the scheduled duration due to client requirements, overtime charges are calculated on a pro-rata basis agreed upon with the operations desk.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              5. Governing Law & Jurisdiction
            </h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising in connection with our services are subject to the exclusive jurisdiction of the competent courts in New Delhi.
            </p>
          </div>

          <div className="pt-6 border-t border-[#E4E7EC]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#9C7229] hover:text-[#B8893A]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
