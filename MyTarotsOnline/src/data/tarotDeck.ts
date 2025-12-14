export type TarotCard = {
  id: number
  name: string
  arcana: "major"
  image: string
  meaning: {
    upright: string
    reversed: string
  }
}

export const tarotDeck: TarotCard[] = [
  {
    id: 0,
    name: "Il Matto",
    arcana: "major",
    image: "/cards/00-fool.png",
    meaning: {
      upright: "Nuovi inizi, spontaneità, fiducia nel viaggio.",
      reversed: "Imprudenza, paura di rischiare, scelte avventate."
    }
  },
  {
    id: 1,
    name: "Il Mago",
    arcana: "major",
    image: "/cards/01-magician.png",
    meaning: {
      upright: "Volontà, abilità, manifestazione delle idee.",
      reversed: "Manipolazione, mancanza di direzione, potenziale sprecato."
    }
  },
  {
    id: 2,
    name: "La Papessa",
    arcana: "major",
    image: "/cards/02-high-priestess.png",
    meaning: {
      upright: "Intuizione, conoscenza interiore, mistero.",
      reversed: "Segreti nascosti, disconnessione interiore."
    }
  },
  {
    id: 3,
    name: "L’Imperatrice",
    arcana: "major",
    image: "/cards/03-empress.png",
    meaning: {
      upright: "Creatività, abbondanza, nutrimento.",
      reversed: "Blocco creativo, dipendenza emotiva."
    }
  },
  {
    id: 4,
    name: "L’Imperatore",
    arcana: "major",
    image: "/cards/04-emperor.png",
    meaning: {
      upright: "Stabilità, autorità, struttura.",
      reversed: "Controllo eccessivo, rigidità."
    }
  },
  {
    id: 5,
    name: "Il Papa",
    arcana: "major",
    image: "/cards/05-hierophant.png",
    meaning: {
      upright: "Tradizione, guida spirituale, insegnamento.",
      reversed: "Conformismo, dogmi soffocanti."
    }
  },
  {
    id: 6,
    name: "Gli Amanti",
    arcana: "major",
    image: "/cards/06-lovers.png",
    meaning: {
      upright: "Scelte importanti, unione, armonia.",
      reversed: "Conflitti, decisioni sbagliate."
    }
  },
  {
    id: 7,
    name: "Il Carro",
    arcana: "major",
    image: "/cards/07-chariot.png",
    meaning: {
      upright: "Determinazione, vittoria, controllo.",
      reversed: "Mancanza di direzione, forze opposte."
    }
  },
  {
    id: 8,
    name: "La Giustizia",
    arcana: "major",
    image: "/cards/08-justice.png",
    meaning: {
      upright: "Equilibrio, verità, responsabilità.",
      reversed: "Ingiustizia, mancanza di onestà."
    }
  },
  {
    id: 9,
    name: "L’Eremita",
    arcana: "major",
    image: "/cards/09-hermit.png",
    meaning: {
      upright: "Ricerca interiore, saggezza, solitudine.",
      reversed: "Isolamento eccessivo, rifiuto della guida."
    }
  },
  {
    id: 10,
    name: "La Ruota della Fortuna",
    arcana: "major",
    image: "/cards/10-wheel.png",
    meaning: {
      upright: "Cambiamento, destino, cicli della vita.",
      reversed: "Resistenza al cambiamento."
    }
  },
  {
    id: 11,
    name: "La Forza",
    arcana: "major",
    image: "/cards/11-strength.png",
    meaning: {
      upright: "Coraggio, autocontrollo, compassione.",
      reversed: "Debolezza interiore, insicurezza."
    }
  },
  {
    id: 12,
    name: "L’Appeso",
    arcana: "major",
    image: "/cards/12-hanged-man.png",
    meaning: {
      upright: "Sacrificio, nuova prospettiva.",
      reversed: "Stallo, rifiuto di cambiare."
    }
  },
  {
    id: 13,
    name: "La Morte",
    arcana: "major",
    image: "/cards/13-death.png",
    meaning: {
      upright: "Fine necessaria, trasformazione.",
      reversed: "Paura del cambiamento, stagnazione."
    }
  },
  {
    id: 14,
    name: "La Temperanza",
    arcana: "major",
    image: "/cards/14-temperance.png",
    meaning: {
      upright: "Equilibrio, armonia, moderazione.",
      reversed: "Eccessi, disordine."
    }
  },
  {
    id: 15,
    name: "Il Diavolo",
    arcana: "major",
    image: "/cards/15-devil.png",
    meaning: {
      upright: "Dipendenze, legami tossici.",
      reversed: "Liberazione, consapevolezza."
    }
  },
  {
    id: 16,
    name: "La Torre",
    arcana: "major",
    image: "/cards/16-tower.png",
    meaning: {
      upright: "Crollo improvviso, verità dolorosa.",
      reversed: "Evitare il disastro, resistenza."
    }
  },
  {
    id: 17,
    name: "La Stella",
    arcana: "major",
    image: "/cards/17-star.png",
    meaning: {
      upright: "Speranza, guarigione, fiducia.",
      reversed: "Perdita di fede."
    }
  },
  {
    id: 18,
    name: "La Luna",
    arcana: "major",
    image: "/cards/18-moon.png",
    meaning: {
      upright: "Illusioni, subconscio, paure.",
      reversed: "Chiarezza, superamento delle paure."
    }
  },
  {
    id: 19,
    name: "Il Sole",
    arcana: "major",
    image: "/cards/19-sun.png",
    meaning: {
      upright: "Gioia, successo, vitalità.",
      reversed: "Ottimismo bloccato, ritardi."
    }
  },
  {
    id: 20,
    name: "Il Giudizio",
    arcana: "major",
    image: "/cards/20-judgement.png",
    meaning: {
      upright: "Rinascita, chiamata, consapevolezza.",
      reversed: "Auto-critica, paura del cambiamento."
    }
  },
  {
    id: 21,
    name: "Il Mondo",
    arcana: "major",
    image: "/cards/21-world.png",
    meaning: {
      upright: "Completezza, realizzazione.",
      reversed: "Ciclo incompleto, mancanza di chiusura."
    }
  }
]
