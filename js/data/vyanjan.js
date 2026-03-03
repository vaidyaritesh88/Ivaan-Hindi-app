// Hindi Consonants (Vyanjan) - व्यंजन
export const vyanjan = [
  // क-वर्ग (ka varga) - Level 2a
  { id: 'vy_01', character: 'क', transliteration: 'ka', pronunciation: 'ka (as in "cup")', exampleWord: 'कमल', exampleMeaning: 'Lotus', exampleTransliteration: 'kamal', emoji: '\u{1F33A}', varga: 'ka' },
  { id: 'vy_02', character: 'ख', transliteration: 'kha', pronunciation: 'kha (as in "khan")', exampleWord: 'खरगोश', exampleMeaning: 'Rabbit', exampleTransliteration: 'khargosh', emoji: '\u{1F430}', varga: 'ka' },
  { id: 'vy_03', character: 'ग', transliteration: 'ga', pronunciation: 'ga (as in "go")', exampleWord: 'गाय', exampleMeaning: 'Cow', exampleTransliteration: 'gaay', emoji: '\u{1F404}', varga: 'ka' },
  { id: 'vy_04', character: 'घ', transliteration: 'gha', pronunciation: 'gha (as in "ghost")', exampleWord: 'घर', exampleMeaning: 'House', exampleTransliteration: 'ghar', emoji: '\u{1F3E0}', varga: 'ka' },
  { id: 'vy_05', character: 'ङ', transliteration: 'nga', pronunciation: 'nga (nasal, as in "sing")', exampleWord: 'रंग', exampleMeaning: 'Color', exampleTransliteration: 'rang', emoji: '\u{1F3A8}', varga: 'ka' },

  // च-वर्ग (cha varga) - Level 2b
  { id: 'vy_06', character: 'च', transliteration: 'cha', pronunciation: 'cha (as in "church")', exampleWord: 'चम्मच', exampleMeaning: 'Spoon', exampleTransliteration: 'chammach', emoji: '\u{1F944}', varga: 'cha' },
  { id: 'vy_07', character: 'छ', transliteration: 'chha', pronunciation: 'chha (aspirated ch)', exampleWord: 'छतरी', exampleMeaning: 'Umbrella', exampleTransliteration: 'chhatri', emoji: '\u{2602}\u{FE0F}', varga: 'cha' },
  { id: 'vy_08', character: 'ज', transliteration: 'ja', pronunciation: 'ja (as in "jump")', exampleWord: 'जहाज़', exampleMeaning: 'Ship', exampleTransliteration: 'jahaaz', emoji: '\u{1F6A2}', varga: 'cha' },
  { id: 'vy_09', character: 'झ', transliteration: 'jha', pronunciation: 'jha (aspirated j)', exampleWord: 'झंडा', exampleMeaning: 'Flag', exampleTransliteration: 'jhanda', emoji: '\u{1F3F3}\u{FE0F}', varga: 'cha' },
  { id: 'vy_10', character: 'ञ', transliteration: 'nya', pronunciation: 'nya (as in "canyon")', exampleWord: 'ज्ञान', exampleMeaning: 'Knowledge', exampleTransliteration: 'gyaan', emoji: '\u{1F4D6}', varga: 'cha' },

  // ट-वर्ग (ta varga - retroflex) - Level 3a
  { id: 'vy_11', character: 'ट', transliteration: 'ta', pronunciation: 'ta (hard, tongue curled back)', exampleWord: 'टमाटर', exampleMeaning: 'Tomato', exampleTransliteration: 'tamaatar', emoji: '\u{1F345}', varga: 'ta_hard' },
  { id: 'vy_12', character: 'ठ', transliteration: 'tha', pronunciation: 'tha (aspirated hard t)', exampleWord: 'ठंडा', exampleMeaning: 'Cold', exampleTransliteration: 'thanda', emoji: '\u{2744}\u{FE0F}', varga: 'ta_hard' },
  { id: 'vy_13', character: 'ड', transliteration: 'da', pronunciation: 'da (hard, tongue curled back)', exampleWord: 'डमरू', exampleMeaning: 'Drum', exampleTransliteration: 'damru', emoji: '\u{1FA98}', varga: 'ta_hard' },
  { id: 'vy_14', character: 'ढ', transliteration: 'dha', pronunciation: 'dha (aspirated hard d)', exampleWord: 'ढोलक', exampleMeaning: 'Dhol Drum', exampleTransliteration: 'dholak', emoji: '\u{1F941}', varga: 'ta_hard' },
  { id: 'vy_15', character: 'ण', transliteration: 'na', pronunciation: 'na (retroflex n)', exampleWord: 'कण', exampleMeaning: 'Particle', exampleTransliteration: 'kan', emoji: '\u{2728}', varga: 'ta_hard' },

  // त-वर्ग (ta varga - dental) - Level 3b
  { id: 'vy_16', character: 'त', transliteration: 'ta', pronunciation: 'ta (soft, tongue on teeth)', exampleWord: 'तारा', exampleMeaning: 'Star', exampleTransliteration: 'taara', emoji: '\u{2B50}', varga: 'ta_soft' },
  { id: 'vy_17', character: 'थ', transliteration: 'tha', pronunciation: 'tha (aspirated soft t)', exampleWord: 'थाली', exampleMeaning: 'Plate', exampleTransliteration: 'thaali', emoji: '\u{1F37D}\u{FE0F}', varga: 'ta_soft' },
  { id: 'vy_18', character: 'द', transliteration: 'da', pronunciation: 'da (soft, tongue on teeth)', exampleWord: 'दवात', exampleMeaning: 'Inkpot', exampleTransliteration: 'dawaat', emoji: '\u{1F58B}\u{FE0F}', varga: 'ta_soft' },
  { id: 'vy_19', character: 'ध', transliteration: 'dha', pronunciation: 'dha (aspirated soft d)', exampleWord: 'धनुष', exampleMeaning: 'Bow', exampleTransliteration: 'dhanush', emoji: '\u{1F3F9}', varga: 'ta_soft' },
  { id: 'vy_20', character: 'न', transliteration: 'na', pronunciation: 'na (as in "no")', exampleWord: 'नल', exampleMeaning: 'Tap', exampleTransliteration: 'nal', emoji: '\u{1F6B0}', varga: 'ta_soft' },

  // प-वर्ग (pa varga) - Level 4a
  { id: 'vy_21', character: 'प', transliteration: 'pa', pronunciation: 'pa (as in "pan")', exampleWord: 'पतंग', exampleMeaning: 'Kite', exampleTransliteration: 'patang', emoji: '\u{1FA81}', varga: 'pa' },
  { id: 'vy_22', character: 'फ', transliteration: 'pha', pronunciation: 'pha (as in "fun")', exampleWord: 'फल', exampleMeaning: 'Fruit', exampleTransliteration: 'phal', emoji: '\u{1F34F}', varga: 'pa' },
  { id: 'vy_23', character: 'ब', transliteration: 'ba', pronunciation: 'ba (as in "ball")', exampleWord: 'बकरी', exampleMeaning: 'Goat', exampleTransliteration: 'bakri', emoji: '\u{1F410}', varga: 'pa' },
  { id: 'vy_24', character: 'भ', transliteration: 'bha', pronunciation: 'bha (aspirated b)', exampleWord: 'भालू', exampleMeaning: 'Bear', exampleTransliteration: 'bhaalu', emoji: '\u{1F43B}', varga: 'pa' },
  { id: 'vy_25', character: 'म', transliteration: 'ma', pronunciation: 'ma (as in "mom")', exampleWord: 'मछली', exampleMeaning: 'Fish', exampleTransliteration: 'machli', emoji: '\u{1F41F}', varga: 'pa' },

  // अंतःस्थ (antastha) - Level 4b
  { id: 'vy_26', character: 'य', transliteration: 'ya', pronunciation: 'ya (as in "yes")', exampleWord: 'याक', exampleMeaning: 'Yak', exampleTransliteration: 'yaak', emoji: '\u{1F403}', varga: 'antastha' },
  { id: 'vy_27', character: 'र', transliteration: 'ra', pronunciation: 'ra (as in "run")', exampleWord: 'रथ', exampleMeaning: 'Chariot', exampleTransliteration: 'rath', emoji: '\u{1F3CE}\u{FE0F}', varga: 'antastha' },
  { id: 'vy_28', character: 'ल', transliteration: 'la', pronunciation: 'la (as in "love")', exampleWord: 'लड्डू', exampleMeaning: 'Laddu (sweet)', exampleTransliteration: 'laddu', emoji: '\u{1F36A}', varga: 'antastha' },
  { id: 'vy_29', character: 'व', transliteration: 'va', pronunciation: 'va (as in "van")', exampleWord: 'वन', exampleMeaning: 'Forest', exampleTransliteration: 'van', emoji: '\u{1F332}', varga: 'antastha' },

  // ऊष्म (ushma) - Level 4c
  { id: 'vy_30', character: 'श', transliteration: 'sha', pronunciation: 'sha (as in "ship")', exampleWord: 'शेर', exampleMeaning: 'Lion', exampleTransliteration: 'sher', emoji: '\u{1F981}', varga: 'ushma' },
  { id: 'vy_31', character: 'ष', transliteration: 'sha', pronunciation: 'sha (retroflex, tongue curled)', exampleWord: 'षट्कोण', exampleMeaning: 'Hexagon', exampleTransliteration: 'shatkon', emoji: '\u{1F533}', varga: 'ushma' },
  { id: 'vy_32', character: 'स', transliteration: 'sa', pronunciation: 'sa (as in "sun")', exampleWord: 'सेब', exampleMeaning: 'Apple', exampleTransliteration: 'seb', emoji: '\u{1F34E}', varga: 'ushma' },
  { id: 'vy_33', character: 'ह', transliteration: 'ha', pronunciation: 'ha (as in "hat")', exampleWord: 'हाथी', exampleMeaning: 'Elephant', exampleTransliteration: 'haathi', emoji: '\u{1F418}', varga: 'ushma' },
];

// Sub-level groupings
export const vyanjanLevels = {
  '2a': vyanjan.filter(v => v.varga === 'ka'),
  '2b': vyanjan.filter(v => v.varga === 'cha'),
  '3a': vyanjan.filter(v => v.varga === 'ta_hard'),
  '3b': vyanjan.filter(v => v.varga === 'ta_soft'),
  '4a': vyanjan.filter(v => v.varga === 'pa'),
  '4b': vyanjan.filter(v => v.varga === 'antastha'),
  '4c': vyanjan.filter(v => v.varga === 'ushma'),
};
