import './App.css'
import { useTarotReading } from "./hooks/useTarotReading"
import { TarotCard } from "./TarotCard"


function App() {
  const { cards, drawFullReading } = useTarotReading()

  const byPosition = (pos: string) =>
    cards.filter(card => card.position === pos)


  return (
    <main className="min-h-screen text-white p-8 w-full">
      <h1 className="text-3xl font-bold text-center mb-6">
        Tarot Reader
      </h1>

      <div className="text-center mb-10">
        <button
          onClick={drawFullReading}
          className="px-6 py-3 bg-purple-700 rounded-full hover:bg-purple-600 transition"
        >
          Inizia la lettura
        </button>
      </div>

   <div className="max-w-5xl mx-auto space-y-14">

  {/* INIZIO */}
  <section className="text-center">
    <h2 className="mb-4 text-purple-300 uppercase tracking-widest text-sm">
      Inizio
    </h2>
    {cards
      .filter(c => c.position === "start")
      .map((card, i) => (
        <TarotCard key={card.id} card={card} delay={i * 0.2} />
      ))}
  </section>

  {/* EVOLUZIONE INIZIALE */}
  <section>
    <h2 className="mb-4 text-center text-purple-300 uppercase tracking-widest text-sm">
      Evoluzione iniziale
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {cards
        .filter(c =>
          c.position === "evolution-1" ||
          c.position === "evolution-2"
        )
        .map((card, i) => (
          <TarotCard key={card.id} card={card} delay={i * 0.2} />
        ))}
    </div>
  </section>

  {/* CENTRO */}
  <section className="text-center">
    <h2 className="mb-4 text-purple-400 uppercase tracking-widest text-sm">
      Cuore della lettura
    </h2>
    {cards
      .filter(c => c.position === "center")
      .map((card, i) => (
        <TarotCard
          key={card.id}
          card={card}
          delay={i * 0.2}
          highlight
        />
      ))}
  </section>

  {/* EVOLUZIONE DEL CUORE */}
  <section>
    <h2 className="mb-4 text-center text-purple-300 uppercase tracking-widest text-sm">
      Evoluzione del cuore
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {cards
        .filter(c =>
          c.position === "center-evolution-1" ||
          c.position === "center-evolution-2"
        )
        .map((card, i) => (
          <TarotCard key={card.id} card={card} delay={i * 0.2} />
        ))}
    </div>
  </section>

  {/* VERSO LA FINE */}
  <section>
    <h2 className="mb-4 text-center text-purple-300 uppercase tracking-widest text-sm">
      Verso la fine
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {cards
        .filter(c =>
          c.position === "pre-final-1" ||
          c.position === "pre-final-2"
        )
        .map((card, i) => (
          <TarotCard key={card.id} card={card} delay={i * 0.2} />
        ))}
    </div>
  </section>

  {/* ESITO */}
  <section className="text-center">
    <h2 className="mb-4 text-purple-400 uppercase tracking-widest text-sm">
      Esito
    </h2>
    {cards
      .filter(c => c.position === "final")
      .map((card, i) => (
        <TarotCard
          key={card.id}
          card={card}
          delay={i * 0.2}
          highlight
        />
      ))}
  </section>

</div>
    </main>
  )
}

export default App
