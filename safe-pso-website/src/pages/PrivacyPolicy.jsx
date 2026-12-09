import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy | Safe PSO Bouncer Services"
        description="Privacy policy and data protection terms for Safe PSO Security Services Delhi NCR."
        canonical="/privacy-policy"
      />

      <section className="bg-[#0E1626] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-shield-dark-pattern opacity-40 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-slate-300">
            Last Updated: October 2026 • Safe PSO Bouncer Services
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-[#4B5563] text-sm sm:text-base leading-relaxed space-y-8">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              1. Commitment to Client Confidentiality
            </h2>
            <p>
              Safe PSO Bouncer Services ("Safe PSO", "we", "us", or "our") respects the absolute confidentiality of our clients, VIP dignitaries, and corporate organizations. Given the sensitive nature of personal bodyguarding, armed protection, and security details, we adhere to strict non-disclosure principles.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              2. Information We Collect
            </h2>
            <p className="mb-2">When you submit an urgent booking or inquiry form, we collect:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
              <li>Contact details: Name, phone number, and email address.</li>
              <li>Deployment coordinates: Venue addresses, event timings, and transit routes.</li>
              <li>Security requirements: Number of armed PSOs, ex-servicemen, or bouncers requested.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              3. Use of Information
            </h2>
            <p>
              Your personal data is solely used to dispatch operations personnel, assign appropriate security officers, verify identity on-site, and coordinate logistical escorts. We never sell, rent, or lease client data to third-party marketing firms.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              4. Strict No-Advance Fraud Protection
            </h2>
            <p>
              We will never contact you requesting pre-deployment UPI transfers, advance bank deposits, or gift cards. All billing is settled directly on-site after you meet, inspect, and approve the deployed personnel.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0E1626] mb-3">
              5. Contact Our Privacy & Compliance Officer
            </h2>
            <p>
              If you have questions regarding our data confidentiality practices, contact us at:
              <br />
              <strong>Email:</strong> safeservices.delhi@gmail.com
              <br />
              <strong>Helpline:</strong> +91 81786 55049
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
