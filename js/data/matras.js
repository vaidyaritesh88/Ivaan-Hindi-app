// Matras (Vowel Signs) - मात्राएँ
// When vowels combine with consonants, they form matras

import { swar } from './swar.js';

// Base consonants to practice matras with
const practiceConsonants = ['क', 'ग', 'च', 'ट', 'प', 'म', 'र', 'स'];

export const matras = [
  { matra: 'ा', swarChar: 'आ', name: 'aa ki matra', transliteration: 'aa', example: 'का, गा, चा, पा' },
  { matra: 'ि', swarChar: 'इ', name: 'chhoti i ki matra', transliteration: 'i', example: 'कि, गि, चि, पि' },
  { matra: 'ी', swarChar: 'ई', name: 'badi ee ki matra', transliteration: 'ee', example: 'की, गी, ची, पी' },
  { matra: 'ु', swarChar: 'उ', name: 'chhota u ki matra', transliteration: 'u', example: 'कु, गु, चु, पु' },
  { matra: 'ू', swarChar: 'ऊ', name: 'bada oo ki matra', transliteration: 'oo', example: 'कू, गू, चू, पू' },
  { matra: 'े', swarChar: 'ए', name: 'e ki matra', transliteration: 'e', example: 'के, गे, चे, पे' },
  { matra: 'ै', swarChar: 'ऐ', name: 'ai ki matra', transliteration: 'ai', example: 'कै, गै, चै, पै' },
  { matra: 'ो', swarChar: 'ओ', name: 'o ki matra', transliteration: 'o', example: 'को, गो, चो, पो' },
  { matra: 'ौ', swarChar: 'औ', name: 'au ki matra', transliteration: 'au', example: 'कौ, गौ, चौ, पौ' },
  { matra: 'ं', swarChar: 'अं', name: 'anusvara (bindu)', transliteration: 'n', example: 'कं, गं, चं, पं' },
  { matra: 'ः', swarChar: 'अः', name: 'visarga', transliteration: 'h', example: 'कः, गः, चः, पः' },
];

// Generate matra combinations for practice
export function getMatraCombinations(consonant, matra) {
  return consonant + matra;
}

// Matra-based words for practice
export const matraWords = {
  'ा': [
    { word: 'काम', meaning: 'Work', transliteration: 'kaam' },
    { word: 'नाम', meaning: 'Name', transliteration: 'naam' },
    { word: 'राम', meaning: 'Ram', transliteration: 'raam' },
    { word: 'माला', meaning: 'Garland', transliteration: 'maala' },
  ],
  'ि': [
    { word: 'किला', meaning: 'Fort', transliteration: 'kila' },
    { word: 'गिलास', meaning: 'Glass', transliteration: 'gilaas' },
    { word: 'दिन', meaning: 'Day', transliteration: 'din' },
    { word: 'मिठाई', meaning: 'Sweets', transliteration: 'mithai' },
  ],
  'ी': [
    { word: 'नदी', meaning: 'River', transliteration: 'nadi' },
    { word: 'मछली', meaning: 'Fish', transliteration: 'machli' },
    { word: 'रोटी', meaning: 'Bread', transliteration: 'roti' },
    { word: 'पानी', meaning: 'Water', transliteration: 'paani' },
  ],
  'ु': [
    { word: 'गुलाब', meaning: 'Rose', transliteration: 'gulab' },
    { word: 'सुबह', meaning: 'Morning', transliteration: 'subah' },
    { word: 'कुत्ता', meaning: 'Dog', transliteration: 'kutta' },
    { word: 'बुलबुल', meaning: 'Nightingale', transliteration: 'bulbul' },
  ],
  'ू': [
    { word: 'दूध', meaning: 'Milk', transliteration: 'doodh' },
    { word: 'फूल', meaning: 'Flower', transliteration: 'phool' },
    { word: 'सूरज', meaning: 'Sun', transliteration: 'sooraj' },
    { word: 'झूला', meaning: 'Swing', transliteration: 'jhoola' },
  ],
  'े': [
    { word: 'पेड़', meaning: 'Tree', transliteration: 'ped' },
    { word: 'खेल', meaning: 'Game', transliteration: 'khel' },
    { word: 'बेल', meaning: 'Vine', transliteration: 'bel' },
    { word: 'सेब', meaning: 'Apple', transliteration: 'seb' },
  ],
  'ै': [
    { word: 'पैसा', meaning: 'Money', transliteration: 'paisa' },
    { word: 'कैंची', meaning: 'Scissors', transliteration: 'kainchi' },
    { word: 'बैल', meaning: 'Ox', transliteration: 'bail' },
    { word: 'तैरना', meaning: 'To swim', transliteration: 'tairna' },
  ],
  'ो': [
    { word: 'मोर', meaning: 'Peacock', transliteration: 'mor' },
    { word: 'बोतल', meaning: 'Bottle', transliteration: 'botal' },
    { word: 'तोता', meaning: 'Parrot', transliteration: 'tota' },
    { word: 'कोयल', meaning: 'Cuckoo', transliteration: 'koyal' },
  ],
  'ौ': [
    { word: 'मौसम', meaning: 'Weather', transliteration: 'mausam' },
    { word: 'कौआ', meaning: 'Crow', transliteration: 'kaua' },
    { word: 'चौक', meaning: 'Square', transliteration: 'chauk' },
    { word: 'दौड़', meaning: 'Run', transliteration: 'daud' },
  ],
};

// Sub-level groupings for Level 5
export const matraLevels = {
  '5a': matras.slice(0, 3),   // ा, ि, ी
  '5b': matras.slice(3, 7),   // ु, ू, े, ै
  '5c': matras.slice(7, 11),  // ो, ौ, ं, ः
};
