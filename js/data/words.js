// Hindi Words for Levels 6-7

// Level 6: Two-letter words
export const twoLetterWords = {
  '6a': [
    // Without matras
    { word: 'जल', meaning: 'Water', transliteration: 'jal', emoji: '\u{1F4A7}' },
    { word: 'फल', meaning: 'Fruit', transliteration: 'phal', emoji: '\u{1F34F}' },
    { word: 'कल', meaning: 'Yesterday/Tomorrow', transliteration: 'kal', emoji: '\u{1F4C5}' },
    { word: 'घर', meaning: 'House', transliteration: 'ghar', emoji: '\u{1F3E0}' },
    { word: 'मन', meaning: 'Heart/Mind', transliteration: 'man', emoji: '\u{2764}\u{FE0F}' },
    { word: 'दस', meaning: 'Ten', transliteration: 'das', emoji: '\u{1F51F}' },
    { word: 'बस', meaning: 'Bus/Enough', transliteration: 'bas', emoji: '\u{1F68C}' },
    { word: 'वन', meaning: 'Forest', transliteration: 'van', emoji: '\u{1F332}' },
    { word: 'रस', meaning: 'Juice', transliteration: 'ras', emoji: '\u{1F9C3}' },
    { word: 'नल', meaning: 'Tap', transliteration: 'nal', emoji: '\u{1F6B0}' },
  ],
  '6b': [
    // With matras
    { word: 'काम', meaning: 'Work', transliteration: 'kaam', emoji: '\u{1F4BC}' },
    { word: 'नाम', meaning: 'Name', transliteration: 'naam', emoji: '\u{1F4DB}' },
    { word: 'दूध', meaning: 'Milk', transliteration: 'doodh', emoji: '\u{1F95B}' },
    { word: 'पानी', meaning: 'Water', transliteration: 'paani', emoji: '\u{1F4A7}' },
    { word: 'रोटी', meaning: 'Bread', transliteration: 'roti', emoji: '\u{1F35E}' },
    { word: 'मोर', meaning: 'Peacock', transliteration: 'mor', emoji: '\u{1F99A}' },
    { word: 'शेर', meaning: 'Lion', transliteration: 'sher', emoji: '\u{1F981}' },
    { word: 'पेड़', meaning: 'Tree', transliteration: 'ped', emoji: '\u{1F333}' },
    { word: 'फूल', meaning: 'Flower', transliteration: 'phool', emoji: '\u{1F33A}' },
    { word: 'चाँद', meaning: 'Moon', transliteration: 'chaand', emoji: '\u{1F319}' },
  ],
};

// Level 7: Three-letter words
export const threeLetterWords = {
  '7a': [
    // Simple words
    { word: 'कमल', meaning: 'Lotus', transliteration: 'kamal', emoji: '\u{1F33A}' },
    { word: 'अमर', meaning: 'Immortal', transliteration: 'amar', emoji: '\u{2728}' },
    { word: 'नमक', meaning: 'Salt', transliteration: 'namak', emoji: '\u{1F9C2}' },
    { word: 'सड़क', meaning: 'Road', transliteration: 'sadak', emoji: '\u{1F6E3}\u{FE0F}' },
    { word: 'बदल', meaning: 'Cloud', transliteration: 'badal', emoji: '\u{2601}\u{FE0F}' },
    { word: 'अगर', meaning: 'If', transliteration: 'agar', emoji: '\u{1F914}' },
    { word: 'मगर', meaning: 'Crocodile/But', transliteration: 'magar', emoji: '\u{1F40A}' },
    { word: 'अदर', meaning: 'Ginger', transliteration: 'adar', emoji: '\u{1FAD2}' },
  ],
  '7b': [
    // Words with matras
    { word: 'किताब', meaning: 'Book', transliteration: 'kitaab', emoji: '\u{1F4D5}' },
    { word: 'समोसा', meaning: 'Samosa', transliteration: 'samosa', emoji: '\u{1F95F}' },
    { word: 'गुलाब', meaning: 'Rose', transliteration: 'gulaab', emoji: '\u{1F339}' },
    { word: 'तितली', meaning: 'Butterfly', transliteration: 'titli', emoji: '\u{1F98B}' },
    { word: 'बारिश', meaning: 'Rain', transliteration: 'baarish', emoji: '\u{1F327}\u{FE0F}' },
    { word: 'सूरज', meaning: 'Sun', transliteration: 'sooraj', emoji: '\u{2600}\u{FE0F}' },
    { word: 'मिठाई', meaning: 'Sweets', transliteration: 'mithai', emoji: '\u{1F36C}' },
    { word: 'कहानी', meaning: 'Story', transliteration: 'kahaani', emoji: '\u{1F4D6}' },
  ],
};

export const wordLevels = {
  '6a': twoLetterWords['6a'],
  '6b': twoLetterWords['6b'],
  '7a': threeLetterWords['7a'],
  '7b': threeLetterWords['7b'],
};
