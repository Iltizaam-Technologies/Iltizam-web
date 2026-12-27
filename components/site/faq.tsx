import type { ReactNode } from "react"
import { Plus } from "lucide-react"

export type Question = { question: string; answer: ReactNode }

/** Native details elements, so the answers work without JavaScript and can be found with the browser's search. */
export function Faq({ items }: { items: Question[] }) {
  return (
    <div className="faq border-t-2 border-foreground">
      {items.map(({ question, answer }) => (
        <details key={question} className="border-b border-border">
          <summary>
            {question}
            <Plus size={24} aria-hidden="true" />
          </summary>
          <div className="max-w-2xl pb-6 text-muted-foreground">{answer}</div>
        </details>
      ))}
    </div>
  )
}
