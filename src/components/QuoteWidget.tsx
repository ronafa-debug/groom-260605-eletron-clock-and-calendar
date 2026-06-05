import { getDailyQuote } from '../utils/quoteUtils'

export default function QuoteWidget() {
  const quote = getDailyQuote()

  return (
    <blockquote className="theme-text max-w-lg px-6 text-center text-lg font-light italic leading-relaxed opacity-85 md:text-xl">
      &ldquo;{quote}&rdquo;
    </blockquote>
  )
}
