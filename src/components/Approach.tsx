import { motion } from 'framer-motion'
import { calm } from './motion'

const steps = [
  ['Güven.', 'Doğru Eşleştirme & Aracılık', 'Arsa sahibini yatırımcıyla, alıcıyı doğru mülk ya da araçla, sigortalıyı ihtiyacına uygun poliçeyle buluştururuz. Şartlar baştan açıkça yazılır.'],
  ['Disiplin.', 'Beş Alan, Tek Standart', 'Gayrimenkulden mimariye, araçtan sigortaya her işi aynı kurumsal standartla yürütürüz.'],
  ['Süreklilik.', 'Ankara Bölge Hakimiyeti', 'Yenimahalle’de ve Ankara genelinde ulaşılabilir kalır, kararları hızlı alırız.'],
]

export function Approach() {
  return (
    <section id="yaklasim" className="relative overflow-hidden pt-[clamp(112px,15vw,232px)] pb-[clamp(96px,13vw,200px)]">
      <div className="shell relative z-10">
        <h2 className="text-[clamp(18px,1.5vw,22px)] font-medium text-zinc-300">Yaklaşımımız</h2>
        <div className="mt-[clamp(36px,5vw,72px)] grid gap-x-[clamp(28px,3.4vw,56px)] gap-y-14 lg:grid-cols-3">
          {steps.map(([word, title, text], i) => (
            <motion.div key={word} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 1.1, delay: i * 0.14, ease: calm }}>
              <p className="text-[clamp(44px,5vw,82px)] leading-[1.1] font-medium tracking-[-.045em] text-bronze">{word}</p>
              <h3 className="mt-[clamp(18px,2.2vw,34px)] border-t border-paper/25 pt-6 text-[clamp(21px,1.7vw,27px)] leading-tight font-medium tracking-[-.02em]">{title}</h3>
              <p className="mt-3.5 max-w-[440px] text-[17px] text-pretty text-zinc-300">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_20%_45%,#1b1b1f_0%,#09090B_100%)]" />
    </section>
  )
}
