import Reveal from '../components/Reveal'; import { steps } from '../data/content'
export default function Process(){
  return <section id="process" className="sec"><div className="wrap">
    <Reveal><p className="text-accent text-sm font-display tracking-widest mb-4">ЯК МИ ПРАЦЮЄМО</p><h2 className="h2 max-w-3xl">Чотири кроки — і вантаж у дорозі</h2></Reveal>
    <ol className="mt-14 grid md:grid-cols-4 gap-px bg-white/10 border border-white/10">{steps.map((s,i)=><li key={s.title} className="bg-bg">
      <Reveal delay={i*.08} className="p-7 h-full"><span className="font-display text-5xl font-bold text-accent/80">0{i+1}</span>
        <h3 className="mt-6 text-xl font-bold">{s.title}</h3><p className="mt-3 text-sm text-muted">{s.text}</p></Reveal></li>)}</ol>
  </div></section>
}
