import { GeneratedContent as Content } from "@/lib/types"
import Section from "./Section"

interface GeneratedContentProps {
  content: Content
}

export default function GeneratedContent({ content }: GeneratedContentProps) {
  return (
    <div className="space-y-5" style={{ animation: "fadeIn 0.5s ease-out" }}>
      {/* Section header */}
      <div className="flex items-center gap-3 px-1">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 dark:via-zinc-700 to-transparent" />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <path d="m9 11 3 3L22 4" />
          </svg>
          Generated Successfully
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 dark:via-zinc-700 to-transparent" />
      </div>

      {/* Content sections */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Section
          label="Headline"
          accent="violet"
          content={content.headline}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <path d="M4 12h8" />
              <path d="M4 18V6" />
              <path d="M12 18V6" />
              <path d="m17 12 3-2v8" />
            </svg>
          }
        />
        <Section
          label="Subheadline"
          accent="indigo"
          content={content.subheadline}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <line x1="21" x2="3" y1="6" y2="6" />
              <line x1="21" x2="3" y1="12" y2="12" />
              <line x1="21" x2="3" y1="18" y2="18" />
            </svg>
          }
        />
      </div>

      <Section
        label="Features"
        accent="emerald"
        content={content.features}
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <rect width="7" height="7" x="3" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="14" rx="1" />
          </svg>
        }
      />

      <Section
        label="Call to Action"
        accent="amber"
        content={content.cta}
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <path d="M13 7 9 3 5 7l4 4" />
            <path d="m17 11 4 4-4 4-4-4" />
            <path d="m8 12 4 4 6-6-4-4Z" />
          </svg>
        }
      />
    </div>
  )
}
