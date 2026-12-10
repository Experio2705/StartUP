import { motion } from 'framer-motion'
import { Search, ShoppingBag, Sparkles, Package, Boxes, Layers3 } from 'lucide-react'

const PRODUCTS = [
  { name: 'Daily Essentials', price: '$24', icon: Package, gradient: 'from-electric-500/80 to-electric-300/30' },
  { name: 'Studio Collection', price: '$42', icon: Sparkles, gradient: 'from-signal-500/80 to-electric-300/30' },
  { name: 'Home Basics', price: '$18', icon: Boxes, gradient: 'from-electric-300/70 to-ink-800' },
  { name: 'Compact Set', price: '$36', icon: Layers3, gradient: 'from-signal-500/60 to-ink-800' },
]

export default function EcommerceMockup({ size = 'card' }) {
  const modal = size === 'modal'

  return (
    <div className={`flex h-full items-center justify-center gap-3 ${modal ? 'p-5' : 'p-3'}`}>
      <div className="relative min-w-0 flex-1 overflow-hidden rounded-lg border border-white/15 bg-ink-950 shadow-xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-signal-500" />
          <span className="h-2 w-2 rounded-full bg-electric-300" />
          <span className="h-2 w-2 rounded-full bg-mist-400" />
          <span className="ml-2 text-[8px] font-semibold text-white">NOVA MARKET</span>
        </div>
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
          <span className="text-[8px] font-semibold tracking-widest text-electric-300">NOVA</span>
          <div className="flex items-center gap-2 text-mist-400">
            <Search size={modal ? 12 : 9} aria-hidden="true" />
            <span className="relative">
              <ShoppingBag size={modal ? 12 : 9} aria-hidden="true" />
              <span className="absolute -right-2 -top-2 rounded-full bg-signal-500 px-1 text-[6px] text-white">3</span>
            </span>
          </div>
        </div>
        <div className="flex gap-1 overflow-hidden px-3 py-2">
          {['All', 'New', 'Popular', 'Home'].map((chip, index) => (
            <span
              key={chip}
              className={`rounded-full px-2 py-1 text-[7px] ${index === 0 ? 'bg-electric-500 text-white' : 'border border-white/10 text-mist-400'}`}
            >
              {chip}
            </span>
          ))}
        </div>
        <div className={`grid grid-cols-2 gap-2 px-3 ${modal ? 'pb-4' : 'pb-3'}`}>
          {PRODUCTS.slice(0, modal ? 4 : 4).map(({ name, price, icon: Icon, gradient }) => (
            <div key={name} className="rounded-md border border-white/10 bg-ink-900 p-2">
              <div className={`flex h-14 items-center justify-center rounded bg-gradient-to-br ${gradient}`}>
                <Icon size={modal ? 24 : 18} className="text-white" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <p className="mt-2 text-[8px] font-medium text-white">{name}</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-[8px] text-mist-400">{price}</span>
                <span className="rounded bg-signal-500 px-1.5 py-0.5 text-[7px] text-white">+</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!modal && (
        <div className="w-[26%] rounded-[1.2rem] border border-white/15 bg-ink-900 p-1.5 shadow-xl">
          <div className="mx-auto mb-1 h-1 w-5 rounded-full bg-white/20" />
          <div className="rounded-lg bg-gradient-to-br from-electric-500/60 to-signal-500/40 p-2">
            <ShoppingBag size={16} className="text-white" aria-hidden="true" />
            <p className="mt-5 text-[7px] font-semibold text-white">Shop on the go</p>
          </div>
        </div>
      )}

      {modal && (
        <motion.div
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-[30%] rounded-lg border border-white/10 bg-ink-900 p-3"
        >
          <p className="text-[9px] font-semibold text-white">Your Cart</p>
          <div className="mt-3 space-y-2">
            {['Daily Essentials', 'Studio Collection'].map((item) => (
              <div key={item} className="flex items-center gap-2 border-b border-white/10 pb-2">
                <span className="h-5 w-5 rounded bg-gradient-to-br from-electric-500 to-signal-500" />
                <span className="text-[8px] text-mist-400">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
