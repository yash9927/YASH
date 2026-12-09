import { Reveal } from './Motion'

export default function PageHero({ eyebrow, title, children }) { return <section className="overflow-hidden bg-ivory"><div className="container-shell py-16 sm:py-20 lg:py-24"><Reveal className="max-w-3xl"><span className="eyebrow">{eyebrow}</span><h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">{title}</h1>{children && <div className="lead mt-6 max-w-2xl">{children}</div>}</Reveal></div></section> }
