const QUOTES = [
  'Be better than yesterday.',
  'Small progress is still progress.',
  'Every day is a new beginning.',
  'Focus on what you can control.',
  'Calm mind, clear path.',
  'Do one thing at a time.',
  'Consistency beats intensity.',
  'Start where you are.',
  'Progress, not perfection.',
  'You are capable of more than you know.',
  'Take a breath and begin again.',
  'Quiet moments create strong days.',
  'Show up for yourself today.',
  'Little steps lead to big changes.',
  'Stay present, stay grounded.',
  'Your pace is enough.',
  'Make today count.',
  'Kindness begins with yourself.',
  'One mindful hour at a time.',
  'Keep going gently.',
]

export function getDailyQuote(date = new Date()): string {
  const start = new Date(date.getFullYear(), 0, 0)
  const diff = date.getTime() - start.getTime()
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24))
  return QUOTES[dayOfYear % QUOTES.length]
}
