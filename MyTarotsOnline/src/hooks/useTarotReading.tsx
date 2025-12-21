import { useState } from "react"
import { tarotDeck, type TarotCard, type ReadingPosition } from "../data/tarotDeck"

const POSITIONS: ReadingPosition[] = [
  "start",
  "evolution-1",
  "evolution-2",
  "center",
  "center-evolution-1",
  "center-evolution-2",
  "pre-final-1",
  "pre-final-2",
  "final",
]

export function useTarotReading() {
  const [cards, setCards] = useState<TarotCard[]>([])

  const drawFullReading = () => {
    const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5)

    const drawn = POSITIONS.map((position, index) => {
      const baseCard = shuffled[index]
      return {
        ...baseCard,
        isReversed: Math.random() < 0.5,
        position,
      }
    })

    setCards(drawn)
  }

  return { cards, drawFullReading }
}
