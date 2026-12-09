import PageHero from '../components/PageHero'
import Seo from '../components/Seo'
import { PageTransition } from '../components/Motion'
import { company } from '../data/companyData'

const privacySections = [
  ['Purpose of this notice', 'This notice explains the intended handling of information submitted through this website once a production form service is configured. The current website operates in demo mode and does not transmit or store form entries.'],
  ['Information that may be collected', 'Employer enquiries may include contact, company and staffing requirement information. Candidate profiles may include contact, experience, location, availability and resume information.'],
  ['How information may be used', 'Information should be used to review staffing requirements, assess candidate profiles, coordinate relevant opportunities and respond to enquiries.'],
  ['Data sharing and retention', 'A production policy must define any authorized service providers, employer disclosures, legal requirements and retention periods before live data collection begins.'],
  ['Your choices', `Requests about personal information should be directed to ${company.email} once the business email is configured.`],
]
const termsSections = [
  ['Website information', 'Content is general business information and does not constitute an employment offer, staffing guarantee or professional advice.'],
  ['Candidate applications', 'Submitting a profile does not guarantee an interview or employment. Opportunities depend on vacancies, eligibility, employer requirements and successful selection.'],
  ['Employer enquiries', 'Staffing availability, timelines, responsibilities and commercial terms must be separately reviewed and agreed.'],
  ['Acceptable use', 'Users must provide lawful, accurate information and must not attempt to interfere with the website or submit malicious content.'],
  ['Changes', 'These terms may be updated when business processes and production services are confirmed. A formal effective date should be added before launch.'],
]
export default function Legal({ type }) { const privacy=type==='privacy'; const sections=privacy?privacySections:termsSections; const title=privacy?'Privacy Policy':'Terms and Conditions'; return <PageTransition><Seo title={`${title} | Star Eleven Hospitality`} description={`${title} for the Star Eleven Hospitality website.`} /><PageHero eyebrow="Legal" title={title}>Draft website information for review before production launch. Business-specific legal terms and effective dates should be confirmed by qualified counsel.</PageHero><article className="section-pad"><div className="container-shell max-w-3xl"><div className="rounded-xl border border-gold/30 bg-beige p-4 text-sm leading-6"><strong>Pre-launch notice:</strong> This page is a transparent starter policy, not a substitute for legal advice. Configure the business contact details and have the final policy reviewed before enabling submissions.</div>{sections.map(([heading,text])=><section key={heading} className="mt-10"><h2 className="text-2xl">{heading}</h2><p className="mt-3 leading-7 text-slate">{text}</p></section>)}</div></article></PageTransition> }
