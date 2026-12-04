interface SpeechBubbleProps {
  text: string
  color: string
}

export default function SpeechBubble({ text, color }: SpeechBubbleProps) {
  return (
    <div
      className="relative mb-6 max-w-xl flex-1 rounded-[1.75rem] border-4 bg-white px-5 py-4 font-display text-lg font-medium leading-snug shadow-soft md:text-2xl"
      style={{ borderColor: color }}
    >
      {text}
      <span
        className="absolute -left-3 bottom-4 h-5 w-5 rotate-45 border-b-4 border-l-4 bg-white"
        style={{ borderColor: color }}
      />
    </div>
  )
}