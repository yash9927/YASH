import Seo from '../components/Seo'
import { PageTransition } from '../components/Motion'
import { AboutIntro, ContactPreview, CtaPair, FaqSection, Hero, HowItWorks, Industries, Pathways, ServicesSection, WhyUs } from '../sections/HomeSections'

export default function Home() { return <PageTransition><Seo title="Star Eleven Hospitality | Manpower & Staffing Consultancy" description="Star Eleven Hospitality Private Limited supports businesses with manpower and staffing solutions while helping candidates explore suitable employment opportunities." /><Hero /><Pathways /><AboutIntro /><ServicesSection /><Industries /><HowItWorks /><WhyUs /><CtaPair /><FaqSection /><ContactPreview /></PageTransition> }
