// Hindi Numbers (Ginti) - गिनती - Level 8

export const numbers = [
  { digit: 1, hindi: '१', word: 'एक', transliteration: 'ek', emoji: '\u{261D}\u{FE0F}' },
  { digit: 2, hindi: '२', word: 'दो', transliteration: 'do', emoji: '\u{270C}\u{FE0F}' },
  { digit: 3, hindi: '३', word: 'तीन', transliteration: 'teen', emoji: '\u{1F91F}' },
  { digit: 4, hindi: '४', word: 'चार', transliteration: 'chaar', emoji: '\u{1F596}' },
  { digit: 5, hindi: '५', word: 'पाँच', transliteration: 'paanch', emoji: '\u{1F590}\u{FE0F}' },
  { digit: 6, hindi: '६', word: 'छह', transliteration: 'chhah', emoji: '\u{1F3B2}' },
  { digit: 7, hindi: '७', word: 'सात', transliteration: 'saat', emoji: '\u{1F31F}' },
  { digit: 8, hindi: '८', word: 'आठ', transliteration: 'aath', emoji: '\u{1F419}' },
  { digit: 9, hindi: '९', word: 'नौ', transliteration: 'nau', emoji: '\u{1F4AB}' },
  { digit: 10, hindi: '१०', word: 'दस', transliteration: 'das', emoji: '\u{1F51F}' },
  { digit: 11, hindi: '११', word: 'ग्यारह', transliteration: 'gyaarah', emoji: '\u{1F522}' },
  { digit: 12, hindi: '१२', word: 'बारह', transliteration: 'baarah', emoji: '\u{1F555}' },
  { digit: 13, hindi: '१३', word: 'तेरह', transliteration: 'terah', emoji: '\u{1F522}' },
  { digit: 14, hindi: '१४', word: 'चौदह', transliteration: 'chaudah', emoji: '\u{1F522}' },
  { digit: 15, hindi: '१५', word: 'पंद्रह', transliteration: 'pandrah', emoji: '\u{1F522}' },
  { digit: 16, hindi: '१६', word: 'सोलह', transliteration: 'solah', emoji: '\u{1F522}' },
  { digit: 17, hindi: '१७', word: 'सत्रह', transliteration: 'satrah', emoji: '\u{1F522}' },
  { digit: 18, hindi: '१८', word: 'अठारह', transliteration: 'athaarah', emoji: '\u{1F522}' },
  { digit: 19, hindi: '१९', word: 'उन्नीस', transliteration: 'unnis', emoji: '\u{1F522}' },
  { digit: 20, hindi: '२०', word: 'बीस', transliteration: 'bees', emoji: '\u{1F4AF}' },
];

export const numberLevels = {
  '8a': numbers.slice(0, 10),  // 1-10
  '8b': numbers.slice(10, 20), // 11-20
};
