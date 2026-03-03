// Level Configuration - All levels and sub-levels

export const levels = [
  // === BEGINNER ===
  {
    id: '1a', name: 'Swar Part 1', nameHindi: 'स्वर भाग १',
    description: 'अ, आ, इ, ई',
    difficulty: 'beginner', emoji: '\u{1F1E6}',
    type: 'letters', dataKey: 'swar', hasQuiz: false,
  },
  {
    id: '1b', name: 'Swar Part 2', nameHindi: 'स्वर भाग २',
    description: 'उ, ऊ, ए, ऐ',
    difficulty: 'beginner', emoji: '\u{1F1E7}',
    type: 'letters', dataKey: 'swar', hasQuiz: false,
  },
  {
    id: '1c', name: 'Swar Part 3', nameHindi: 'स्वर भाग ३',
    description: 'ओ, औ, अं, अः + Quiz',
    difficulty: 'beginner', emoji: '\u{1F3AF}',
    type: 'letters', dataKey: 'swar', hasQuiz: true,
  },
  {
    id: '2a', name: 'Ka Varga', nameHindi: 'क-वर्ग',
    description: 'क, ख, ग, घ, ङ',
    difficulty: 'beginner', emoji: '\u{1F4D7}',
    type: 'letters', dataKey: 'vyanjan', hasQuiz: false,
  },
  {
    id: '2b', name: 'Cha Varga', nameHindi: 'च-वर्ग',
    description: 'च, छ, ज, झ, ञ + Quiz',
    difficulty: 'beginner', emoji: '\u{1F4D8}',
    type: 'letters', dataKey: 'vyanjan', hasQuiz: true,
  },
  {
    id: '3a', name: 'Ta Varga (Hard)', nameHindi: 'ट-वर्ग',
    description: 'ट, ठ, ड, ढ, ण',
    difficulty: 'beginner', emoji: '\u{1F4D9}',
    type: 'letters', dataKey: 'vyanjan', hasQuiz: false,
  },
  {
    id: '3b', name: 'Ta Varga (Soft)', nameHindi: 'त-वर्ग',
    description: 'त, थ, द, ध, न + Quiz',
    difficulty: 'beginner', emoji: '\u{1F4D5}',
    type: 'letters', dataKey: 'vyanjan', hasQuiz: true,
  },
  {
    id: '4a', name: 'Pa Varga', nameHindi: 'प-वर्ग',
    description: 'प, फ, ब, भ, म',
    difficulty: 'beginner', emoji: '\u{1F4D3}',
    type: 'letters', dataKey: 'vyanjan', hasQuiz: false,
  },
  {
    id: '4b', name: 'Antastha', nameHindi: 'अंतःस्थ',
    description: 'य, र, ल, व',
    difficulty: 'beginner', emoji: '\u{1F4D2}',
    type: 'letters', dataKey: 'vyanjan', hasQuiz: false,
  },
  {
    id: '4c', name: 'Ushma', nameHindi: 'ऊष्म',
    description: 'श, ष, स, ह + Quiz',
    difficulty: 'beginner', emoji: '\u{1F3C6}',
    type: 'letters', dataKey: 'vyanjan', hasQuiz: true,
  },

  // === INTERMEDIATE ===
  {
    id: '5a', name: 'Matras Part 1', nameHindi: 'मात्राएँ भाग १',
    description: 'ा, ि, ी',
    difficulty: 'intermediate', emoji: '\u{270D}\u{FE0F}',
    type: 'matras', dataKey: 'matras', hasQuiz: false,
  },
  {
    id: '5b', name: 'Matras Part 2', nameHindi: 'मात्राएँ भाग २',
    description: 'ु, ू, े, ै',
    difficulty: 'intermediate', emoji: '\u{1F4DD}',
    type: 'matras', dataKey: 'matras', hasQuiz: false,
  },
  {
    id: '5c', name: 'Matras Part 3', nameHindi: 'मात्राएँ भाग ३',
    description: 'ो, ौ, ं, ः + Quiz',
    difficulty: 'intermediate', emoji: '\u{1F31F}',
    type: 'matras', dataKey: 'matras', hasQuiz: true,
  },
  {
    id: '6a', name: 'Simple Words', nameHindi: 'सरल शब्द',
    description: 'जल, फल, घर...',
    difficulty: 'intermediate', emoji: '\u{1F4AC}',
    type: 'words', dataKey: 'words', hasQuiz: false,
  },
  {
    id: '6b', name: 'Matra Words', nameHindi: 'मात्रा शब्द',
    description: 'काम, दूध, पानी... + Quiz',
    difficulty: 'intermediate', emoji: '\u{1F4AD}',
    type: 'words', dataKey: 'words', hasQuiz: true,
  },
  {
    id: '7a', name: 'Long Words', nameHindi: 'बड़े शब्द',
    description: 'कमल, नमक, सड़क...',
    difficulty: 'intermediate', emoji: '\u{1F4DA}',
    type: 'words', dataKey: 'words', hasQuiz: false,
  },
  {
    id: '7b', name: 'Matra Long Words', nameHindi: 'मात्रा बड़े शब्द',
    description: 'किताब, गुलाब... + Quiz',
    difficulty: 'intermediate', emoji: '\u{1F4D6}',
    type: 'words', dataKey: 'words', hasQuiz: true,
  },

  // === ADVANCED ===
  {
    id: '8a', name: 'Numbers 1-10', nameHindi: 'गिनती १-१०',
    description: '१, २, ३... १०',
    difficulty: 'advanced', emoji: '\u{1F522}',
    type: 'numbers', dataKey: 'numbers', hasQuiz: false,
  },
  {
    id: '8b', name: 'Numbers 11-20', nameHindi: 'गिनती ११-२०',
    description: '११, १२... २० + Quiz',
    difficulty: 'advanced', emoji: '\u{1F4AF}',
    type: 'numbers', dataKey: 'numbers', hasQuiz: true,
  },
  {
    id: '9a', name: 'Simple Sentences', nameHindi: 'सरल वाक्य',
    description: 'मैं खाता हूँ...',
    difficulty: 'advanced', emoji: '\u{1F4AC}',
    type: 'sentences', dataKey: 'sentences', hasQuiz: false,
  },
  {
    id: '9b', name: 'Full Sentences', nameHindi: 'पूर्ण वाक्य',
    description: 'राम फल खाता है... + Quiz',
    difficulty: 'advanced', emoji: '\u{1F4DD}',
    type: 'sentences', dataKey: 'sentences', hasQuiz: true,
  },
  {
    id: '10a', name: 'Everyday Words', nameHindi: 'रोज़मर्रा',
    description: 'Greetings, Colors, Animals',
    difficulty: 'advanced', emoji: '\u{1F30D}',
    type: 'vocabulary', dataKey: 'phrases', hasQuiz: false,
  },
  {
    id: '10b', name: 'Conversations', nameHindi: 'बातचीत',
    description: 'Body, Family, Phrases + Quiz',
    difficulty: 'advanced', emoji: '\u{1F393}',
    type: 'vocabulary', dataKey: 'phrases', hasQuiz: true,
  },
];

// Difficulty groups
export const difficultyGroups = {
  beginner: levels.filter(l => l.difficulty === 'beginner'),
  intermediate: levels.filter(l => l.difficulty === 'intermediate'),
  advanced: levels.filter(l => l.difficulty === 'advanced'),
};

// Get level by id
export function getLevel(id) {
  return levels.find(l => l.id === id);
}

// Get next level
export function getNextLevel(currentId) {
  const idx = levels.findIndex(l => l.id === currentId);
  return idx < levels.length - 1 ? levels[idx + 1] : null;
}

// Get levels for a difficulty
export function getLevelsForDifficulty(difficulty) {
  return difficultyGroups[difficulty] || [];
}

// First level for each difficulty
export const firstLevelForDifficulty = {
  beginner: '1a',
  intermediate: '5a',
  advanced: '8a',
};
