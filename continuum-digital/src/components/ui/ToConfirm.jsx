export default function ToConfirm({ children }) {
  return (
    <mark className="rounded px-1.5 py-0.5 bg-signal-500/15 text-signal-400 font-medium">
      {children}
    </mark>
  )
}
