import {check} from './index.js'
const turn = {
  question: 'गीता २.४७ का अर्थ क्या है?',
  available: true, answer: 'Synthetic summary.', quotes: [],
  citations: ['गीता ६.२६']
}
console.log(check(turn))
console.log(check({...turn, citations: ['bg:2.47']}))
