
const GAME_WORDS = [
  'REACT',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'HTML',
  'ANGULAR',
  'SOLID',
  'NODE',
  'VUEJS',
  'SVELTE',
  'EXPRESS',
  'MONGODB',
  'POSTGRES',
  'DOCKER',
  'KUBERNETES',
  'WEBPACK',
  'VITE',
  'TAILWIND',
];

export interface ScrambleWordState {
  words: string[];
  currentWord: string;
  scrambledWord: string;
  guess: string;
  points: number;
  errorCounter: number;
  maxAllowError: number;
  skipCounter: number;
  maxSkips: number;
  isGameOver: boolean;

  totalWords: number;
}

// Esta función mezcla el arreglo para que siempre sea aleatorio
const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5);
};

// Esta función mezcla las letras de la palabra
const scrambleWord = (word: string = '') => {
  return word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
};

export const getInitialState = (): ScrambleWordState => {
  const shuffledWords = shuffleArray([...GAME_WORDS])

  return {
    words: shuffledWords,
    currentWord: shuffledWords[0],
    scrambledWord: scrambleWord(shuffledWords[0]),
    guess: '',
    points: 0,
    errorCounter: 0,
    maxAllowError: 3,
    skipCounter: 0,
    maxSkips: 3,
    isGameOver: false,

    totalWords: shuffledWords.length

  }
}

export type ScrambleWordsAction =
  | { type: "SET_GUESS", payload: string }
  | { type: "CHECK_ANSWER" }
  | { type: "SKIP_WORD" }
  | { type: "PLAY_AGAIN" }


export const scrambleWordReducer = (state: ScrambleWordState, action: ScrambleWordsAction): ScrambleWordState => {

  switch (action.type) {
    case 'SET_GUESS':
      return {
        ...state,
        guess: action.payload.trim().toUpperCase()
      }

    case 'CHECK_ANSWER': {
      if (state.currentWord === state.guess) {
        const newWords = state.words.slice(1);
        return {
          ...state,
          words: newWords,
          points: state.points + 1,
          guess: "",
          currentWord: newWords[0],
          scrambledWord: scrambleWord(newWords[0])
        }
      }

      return {
        ...state,
        guess: '',
        errorCounter: state.errorCounter + 1,
        isGameOver: state.errorCounter + 1 >= state.maxAllowError
      }
    }

    case 'SKIP_WORD': {
      if (state.skipCounter >= state.maxSkips) return state;

      const updatedWords = state.words.slice(1)

      return {
        ...state,
        skipCounter: state.skipCounter + 1,
        words: updatedWords,
        currentWord: updatedWords[0],
        scrambledWord: scrambleWord(updatedWords[0]),
        guess: '',
      }
    }

    case 'PLAY_AGAIN': {
      return getInitialState()
    }

    default:
      return state;
  }

}
