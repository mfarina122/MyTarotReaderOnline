// Import delle immagini
import foolImage from '../assets/00-fool.png';
import magicianImage from '../assets/01-magician.png';
import highPriestessImage from '../assets/02-high-priestess.png';
import empressImage from '../assets/03-empress.png';
import emperorImage from '../assets/04-emperor.png';
import hierophantImage from '../assets/05-hierophant.png';
import loversImage from '../assets/06-lovers.png';
import chariotImage from '../assets/07-chariot.png';
import justiceImage from '../assets/11-justice.png';
import strengthImage from '../assets/08-strength.png';
import hermitImage from '../assets/09-hermit.png';
import wheelImage from '../assets/10-wheel.png';
import hangedManImage from '../assets/12-hanged-man.png';
import deathImage from '../assets/13-death.png';
import temperanceImage from '../assets/14-temperance.png';
import devilImage from '../assets/15-devil.png';
import towerImage from '../assets/16-tower.png';
import starImage from '../assets/17-star.png';
import moonImage from '../assets/18-moon.png';
import sunImage from '../assets/19-sun.png';
import judgementImage from '../assets/20-judgement.png';
import worldImage from '../assets/21-world.png';

export type TarotCard = {
  id: number
  name: string
  arcana: "major"
  image: string
  meaning: {
    upright: string
    reversed: string
  }
  isReversed?: boolean
  position?: ReadingPosition
}

export type ReadingPosition =
  | "start"
  | "evolution-1"
  | "evolution-2"
  | "center"
  | "center-evolution-1"
  | "center-evolution-2"
  | "pre-final-1"
  | "pre-final-2"
  | "final"

export const tarotDeck: TarotCard[] = [
  {
    id: 0,
    name: "Il Matto",
    arcana: "major",
    image: foolImage,
    meaning: {
      upright: "Nuovi inizi, spontaneità, fiducia nel viaggio.",
      reversed: "Imprudenza, paura di rischiare, scelte avventate."
    },
    isReversed: false
  },
  {
    id: 1,
    name: "Il Mago",
    arcana: "major",
    image: magicianImage,
    meaning: {
      upright: "Volontà, abilità, manifestazione delle idee.",
      reversed: "Manipolazione, mancanza di direzione, potenziale sprecato."
    },
    isReversed: false
  },
  {
    id: 2,
    name: "La Papessa",
    arcana: "major",
    image: highPriestessImage,
    meaning: {
      upright: "Intuizione, conoscenza interiore, mistero.",
      reversed: "Segreti nascosti, disconnessione interiore."
    },
    isReversed: false
  },
  {
    id: 3,
    name: "L'Imperatrice",
    arcana: "major",
    image: empressImage,
    meaning: {
      upright: "Creatività, abbondanza, nutrimento.",
      reversed: "Blocco creativo, dipendenza emotiva."
    },
    isReversed: false
  },
  {
    id: 4,
    name: "L'Imperatore",
    arcana: "major",
    image: emperorImage,
    meaning: {
      upright: "Stabilità, autorità, struttura.",
      reversed: "Controllo eccessivo, rigidità."
    },
    isReversed: false
  },
  {
    id: 5,
    name: "Il Papa",
    arcana: "major",
    image: hierophantImage,
    meaning: {
      upright: "Tradizione, guida spirituale, insegnamento.",
      reversed: "Conformismo, dogmi soffocanti."
    },
    isReversed: false
  },
  {
    id: 6,
    name: "Gli Amanti",
    arcana: "major",
    image: loversImage,
    meaning: {
      upright: "Scelte importanti, unione, armonia.",
      reversed: "Conflitti, decisioni sbagliate."
    },
    isReversed: false
  },
  {
    id: 7,
    name: "Il Carro",
    arcana: "major",
    image: chariotImage,
    meaning: {
      upright: "Determinazione, vittoria, controllo.",
      reversed: "Mancanza di direzione, forze opposte."
    },
    isReversed: false
  },
  {
    id: 8,
    name: "La Giustizia",
    arcana: "major",
    image: justiceImage,
    meaning: {
      upright: "Equilibrio, verità, responsabilità.",
      reversed: "Ingiustizia, mancanza di onestà."
    },
    isReversed: false
  },
  {
    id: 9,
    name: "L'Eremita",
    arcana: "major",
    image: hermitImage,
    meaning: {
      upright: "Ricerca interiore, saggezza, solitudine.",
      reversed: "Isolamento eccessivo, rifiuto della guida."
    },
    isReversed: false
  },
  {
    id: 10,
    name: "La Ruota della Fortuna",
    arcana: "major",
    image: wheelImage,
    meaning: {
      upright: "Cambiamento, destino, cicli della vita.",
      reversed: "Resistenza al cambiamento."
    },
    isReversed: false
  },
  {
    id: 11,
    name: "La Forza",
    arcana: "major",
    image: strengthImage,
    meaning: {
      upright: "Coraggio, autocontrollo, compassione.",
      reversed: "Debolezza interiore, insicurezza."
    },
    isReversed: false
  },
  {
    id: 12,
    name: "L'Appeso",
    arcana: "major",
    image: hangedManImage,
    meaning: {
      upright: "Sacrificio, nuova prospettiva.",
      reversed: "Stallo, rifiuto di cambiare."
    },
    isReversed: false
  },
  {
    id: 13,
    name: "La Morte",
    arcana: "major",
    image: deathImage,
    meaning: {
      upright: "Fine necessaria, trasformazione.",
      reversed: "Paura del cambiamento, stagnazione."
    },
    isReversed: false
  },
  {
    id: 14,
    name: "La Temperanza",
    arcana: "major",
    image: temperanceImage,
    meaning: {
      upright: "Equilibrio, armonia, moderazione.",
      reversed: "Eccessi, disordine."
    },
    isReversed: false
  },
  {
    id: 15,
    name: "Il Diavolo",
    arcana: "major",
    image: devilImage,
    meaning: {
      upright: "Dipendenze, legami tossici.",
      reversed: "Liberazione, consapevolezza."
    },
    isReversed: false
  },
  {
    id: 16,
    name: "La Torre",
    arcana: "major",
    image: towerImage,
    meaning: {
      upright: "Crollo improvviso, verità dolorosa.",
      reversed: "Evitare il disastro, resistenza."
    },
    isReversed: false
  },
  {
    id: 17,
    name: "La Stella",
    arcana: "major",
    image: starImage,
    meaning: {
      upright: "Speranza, guarigione, fiducia.",
      reversed: "Perdita di fede."
    },
    isReversed: false
  },
  {
    id: 18,
    name: "La Luna",
    arcana: "major",
    image: moonImage,
    meaning: {
      upright: "Illusioni, subconscio, paure.",
      reversed: "Chiarezza, superamento delle paure."
    },
    isReversed: false
  },
  {
    id: 19,
    name: "Il Sole",
    arcana: "major",
    image: sunImage,
    meaning: {
      upright: "Gioia, successo, vitalità.",
      reversed: "Ottimismo bloccato, ritardi."
    },
    isReversed: false
  },
  {
    id: 20,
    name: "Il Giudizio",
    arcana: "major",
    image: judgementImage,
    meaning: {
      upright: "Rinascita, chiamata, consapevolezza.",
      reversed: "Auto-critica, paura del cambiamento."
    },
    isReversed: false
  },
  {
    id: 21,
    name: "Il Mondo",
    arcana: "major",
    image: worldImage,
    meaning: {
      upright: "Completezza, realizzazione.",
      reversed: "Ciclo incompleto, mancanza di chiusura."
    },
    isReversed: false
  }
];