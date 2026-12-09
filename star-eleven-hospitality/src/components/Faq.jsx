import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../data/companyData'

export default function Faq() {
  const [open, setOpen] = useState(0); const reduce = useReducedMotion()
  return <div className="divide-y divide-stone-200 border-y border-stone-200">{faqs.map(([question, answer], index) => { const active = open === index; return <div key={question}><h3 className="font-sans"><button className="flex min-h-16 w-full items-center justify-between gap-5 py-5 text-left text-base font-semibold sm:text-lg" aria-expanded={active} aria-controls={`faq-panel-${index}`} id={`faq-button-${index}`} onClick={() => setOpen(active ? -1 : index)}>{question}<motion.span animate={{ rotate: active ? 45 : 0 }} transition={{ duration: reduce ? 0 : .2 }} className="shrink-0 text-gold-dark"><Plus /></motion.span></button></h3><AnimatePresence initial={false}>{active && <motion.div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`} initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><p className="max-w-3xl pb-6 leading-7 text-slate">{answer}</p></motion.div>}</AnimatePresence></div> })}</div>
}
