import { FileText, Package, Ruler } from 'lucide-react'

const PRODUCTS = [
  { code: 'CAT-01', name: 'Precision Unit', icon: Package },
  { code: 'CAT-02', name: 'Heavy Duty Unit', icon: Ruler },
  { code: 'CAT-03', name: 'Compact Unit', icon: FileText },
]

export default function CatalogueMockup({ size = 'card' }) {
  const modal = size === 'modal'

  return (
    <div className={`grid h-full gap-3 ${modal ? 'grid-cols-[0.22fr_1fr] p-5' : 'grid-cols-[0.24fr_1fr] p-3'}`}>
      <aside className="rounded-lg border border-white/10 bg-ink-900 p-2">
        <p className="text-[8px] font-semibold text-electric-300">Categories</p>
        {['All Products', 'Precision', 'Heavy Duty', 'Compact'].map((item, index) => (
          <p key={item} className={`mt-2 text-[7px] ${index === 0 ? 'text-white' : 'text-mist-400'}`}>
            {item}
          </p>
        ))}
      </aside>

      <div className="min-w-0 rounded-lg border border-white/10 bg-ink-900 p-3">
        <div className="flex items-center justify-between">
          <p className="text-[9px] font-semibold text-white">Product Catalogue</p>
          <span className="rounded bg-electric-500 px-2 py-1 text-[7px] text-white">Request a Quote</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {PRODUCTS.map(({ code, name, icon: Icon }) => (
            <div key={code} className="rounded border border-white/10 p-2">
              <div className="flex h-10 items-center justify-center rounded bg-gradient-to-br from-electric-500/70 to-signal-500/40">
                <Icon size={modal ? 18 : 14} className="text-white" aria-hidden="true" />
              </div>
              <p className="mt-2 text-[6px] text-electric-300">{code}</p>
              <p className="text-[7px] text-white">{name}</p>
              <span className="mt-2 inline-block rounded border border-electric-300/30 px-1.5 py-0.5 text-[6px] text-electric-300">
                Enquire
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded border border-white/10 p-2">
          <p className="text-[8px] font-semibold text-white">Specifications</p>
          <div className="mt-2 grid grid-cols-3 gap-1 text-[6px]">
            <span className="text-mist-400">Dimensions</span>
            <span className="text-mist-400">Material</span>
            <span className="text-mist-400">Load rating</span>
            <span className="text-white">Example: 25 mm</span>
            <span className="text-white">Steel</span>
            <span className="text-white">250 kg</span>
          </div>
        </div>
        <p className="mt-3 text-right text-[6px] text-mist-400">Page 01 / 12</p>
      </div>
    </div>
  )
}
