import { Cake, CheckCircle2, Clock, MessageCircle } from 'lucide-react'

const STAGES = ['Received', 'Confirmed', 'Baking', 'Ready']

export default function BakeryMockup({ size = 'card' }) {
  const modal = size === 'modal'

  return (
    <div className={`grid h-full gap-3 ${modal ? 'grid-cols-[1.1fr_0.9fr] p-5' : 'grid-cols-2 p-3'}`}>
      <div className="overflow-hidden rounded-lg border border-white/15 bg-ink-900">
        <div className="flex items-center gap-2 bg-[#1f8a68] px-3 py-2 text-white">
          <MessageCircle size={modal ? 16 : 12} aria-hidden="true" />
          <div>
            <p className="text-[8px] font-semibold">Sample conversation</p>
            <p className="text-[6px] opacity-80">Concept ordering flow</p>
          </div>
        </div>
        <div className="space-y-2 p-3">
          <div className="max-w-[85%] rounded-r-lg rounded-bl-lg bg-ink-800 p-2 text-[8px] text-mist-200">
            Hi! I'd like to order a custom cake.
          </div>
          <div className="ml-auto max-w-[85%] rounded-l-lg rounded-br-lg bg-[#1f8a68]/30 p-2 text-[8px] text-mist-200">
            Great! What size and flavour would you like?
          </div>
          <div className="rounded border border-electric-300/20 bg-ink-950 p-2">
            <p className="text-[7px] font-semibold text-electric-300">Order summary</p>
            <p className="mt-1 text-[8px] text-mist-400">Birthday cake · 2 kg · Chocolate</p>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-white/15 bg-ink-900 p-3">
        <div className="flex items-center gap-2">
          <Cake size={modal ? 18 : 14} className="text-electric-300" aria-hidden="true" />
          <p className="text-[9px] font-semibold text-white">Order details</p>
        </div>
        <div className="mt-3 space-y-2">
          {['Size: 2 kg', 'Flavour: Chocolate', 'Decoration: Birthday', 'Pickup: 4:00 PM'].map((row) => (
            <div key={row} className="flex items-center gap-2 border-b border-white/10 pb-1.5">
              <Clock size={8} className="text-mist-400" aria-hidden="true" />
              <span className="text-[7px] text-mist-400">{row}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[7px] font-semibold text-electric-300">Cake customisation</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {['Chocolate', 'Vanilla', 'Berries'].map((option) => (
            <span key={option} className="rounded-full border border-white/10 px-2 py-1 text-[6px] text-mist-400">
              {option}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between">
          {STAGES.map((stage, index) => (
            <div key={stage} className="flex flex-col items-center">
              <CheckCircle2
                size={modal ? 12 : 9}
                className={index <= 2 ? 'text-electric-300' : 'text-mist-600'}
                aria-hidden="true"
              />
              <span className="mt-1 text-[5px] text-mist-400">{stage}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
