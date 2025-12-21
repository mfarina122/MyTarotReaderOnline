import { motion } from "framer-motion"
import type { TarotCard as TarotCardType } from "./data/tarotDeck"

type Props = {
  card: TarotCardType
  delay: number,
  highlight?: boolean
}

export function TarotCard({ card, delay, highlight = false }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className={`
        bg-black/80 rounded-lg p-4 shadow-lg
        ${highlight ? "animate-[pulse-glow_3s_infinite]" : ""}
      `}
    >
      <motion.img
        src={card.image}
        alt={card.name}
        className="mx-auto mb-3 w-32"
        initial={{ rotate: card.isReversed ? 180 : 0 }}
        animate={{ rotate: card.isReversed ? 180 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />

      <p className="font-semibold text-center">
        {card.name}
      </p>

      <p className="text-xs text-center mt-1 text-purple-300">
        {card.isReversed ? "Rovesciata" : "Dritta"}
      </p>

      <p className="text-sm mt-3 text-center opacity-80">
        {card.isReversed
          ? card.meaning.reversed
          : card.meaning.upright}
      </p>
    </motion.div>
  )
}
