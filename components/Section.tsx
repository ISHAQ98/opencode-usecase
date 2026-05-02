import CopyButton from "./CopyButton"

interface SectionProps {
  label: string
  icon: React.ReactNode
  content: string | string[]
  accent?: string
}

export default function Section({ label, icon, content, accent = "violet" }: SectionProps) {
  const copyText = Array.isArray(content) ? content.join("\n") : content

  // Accent color mapping
  const accentColors: Record<string, { bg: string; dot: string }> = {
    violet: { bg: "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400", dot: "bg-violet-500" },
    indigo: { bg: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400", dot: "bg-indigo-500" },
    emerald: { bg: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
    amber: { bg: "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400", dot: "bg-amber-500" },
  }

  const colors = accentColors[accent] || accentColors.violet

  return (
    <div className="group relative p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all hover:shadow-lg hover:shadow-black/[0.04]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-lg ${colors.bg} flex items-center justify-center`}>
            {icon}
          </div>
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {label}
          </span>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <CopyButton text={copyText} />
        </div>
      </div>

      {Array.isArray(content) ? (
        <ul className="space-y-3">
          {content.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300"
            >
              <span className={`mt-2 w-1.5 h-1.5 rounded-full ${colors.dot} shrink-0`} />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">{content}</p>
      )}
    </div>
  )
}
