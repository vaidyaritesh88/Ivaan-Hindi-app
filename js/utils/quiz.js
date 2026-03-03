// Quiz utility functions

import { swar } from '../data/swar.js';
import { vyanjan } from '../data/vyanjan.js';

// Shuffle array (Fisher-Yates)
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Get random distractors from the same category
export function getDistractors(correctItem, allItems, count = 3) {
  const others = allItems.filter(item => item.character !== correctItem.character);
  return shuffle(others).slice(0, count);
}

// Generate "identify this letter" quiz questions
export function generateLetterQuiz(letters, allLettersPool) {
  return letters.map(letter => {
    const distractors = getDistractors(letter, allLettersPool, 3);
    const options = shuffle([letter, ...distractors]);

    return {
      type: 'identify',
      question: letter.character,
      questionAudio: letter.character,
      correctAnswer: letter.character,
      correctTransliteration: letter.transliteration,
      options: options.map(o => ({
        character: o.character,
        transliteration: o.transliteration,
      })),
      hint: `This letter sounds like "${letter.pronunciation}"`,
    };
  });
}

// Generate "match sound to letter" questions
export function generateSoundQuiz(letters, allLettersPool) {
  return letters.map(letter => {
    const distractors = getDistractors(letter, allLettersPool, 3);
    const options = shuffle([letter, ...distractors]);

    return {
      type: 'match_sound',
      instruction: 'Listen and pick the right letter!',
      questionAudio: letter.character,
      correctAnswer: letter.character,
      options: options.map(o => ({
        character: o.character,
        transliteration: o.transliteration,
      })),
    };
  });
}

// Generate "which word starts with this letter" questions
export function generateWordMatchQuiz(letters) {
  const allPool = [...swar, ...vyanjan];
  return letters.filter(l => l.exampleWord).map(letter => {
    // Try same pool first, fall back to full pool for enough distractors
    let otherLetters = letters.filter(l => l.character !== letter.character && l.exampleWord);
    if (otherLetters.length < 3) {
      otherLetters = allPool.filter(l => l.character !== letter.character && l.exampleWord);
    }
    const distractors = shuffle(otherLetters).slice(0, 3);
    const options = shuffle([letter, ...distractors]);

    return {
      type: 'word_match',
      instruction: `Which letter does "${letter.exampleWord}" start with?`,
      questionWord: letter.exampleWord,
      questionEmoji: letter.emoji,
      questionMeaning: letter.exampleMeaning,
      correctAnswer: letter.character,
      options: options.map(o => ({
        character: o.character,
        transliteration: o.transliteration,
      })),
    };
  });
}

// Generate fill-in-the-blank for words
export function generateFillBlankQuiz(words, letterPool) {
  return words.map(wordObj => {
    const word = wordObj.word;
    // Pick a random position to blank out
    const chars = [...word];
    const blankIdx = Math.floor(Math.random() * chars.length);
    const correctChar = chars[blankIdx];

    // Get distractors from letter pool
    const poolChars = letterPool.map(l => l.character);
    const distractorChars = shuffle(poolChars.filter(c => c !== correctChar)).slice(0, 3);
    const options = shuffle([correctChar, ...distractorChars]);

    const displayWord = chars.map((c, i) => i === blankIdx ? '_' : c).join('');

    return {
      type: 'fill_blank',
      instruction: 'Fill in the missing letter!',
      displayWord,
      fullWord: word,
      meaning: wordObj.meaning,
      emoji: wordObj.emoji,
      blankIndex: blankIdx,
      correctAnswer: correctChar,
      options: options.map(c => ({ character: c })),
    };
  });
}

// Generate quiz for a specific sub-level
export function generateQuizForLevel(levelId) {
  const allSwar = swar;
  const allVyanjan = vyanjan;
  const allLetters = [...allSwar, ...allVyanjan];

  let questions = [];

  // Swar quiz levels
  if (levelId === '1c') {
    questions = [
      ...generateSoundQuiz(shuffle(allSwar).slice(0, 4), allSwar),
      ...generateLetterQuiz(shuffle(allSwar).slice(0, 3), allSwar),
      ...generateWordMatchQuiz(shuffle(allSwar).slice(0, 3)),
    ];
  }
  // Vyanjan quiz levels
  else if (['2b', '3b', '4c'].includes(levelId)) {
    const relevantVyanjan = levelId === '2b'
      ? allVyanjan.filter(v => ['ka', 'cha'].includes(v.varga))
      : levelId === '3b'
      ? allVyanjan.filter(v => ['ta_hard', 'ta_soft'].includes(v.varga))
      : allVyanjan.filter(v => ['pa', 'antastha', 'ushma'].includes(v.varga));

    questions = [
      ...generateSoundQuiz(shuffle(relevantVyanjan).slice(0, 4), relevantVyanjan),
      ...generateLetterQuiz(shuffle(relevantVyanjan).slice(0, 3), relevantVyanjan),
      ...generateWordMatchQuiz(shuffle(relevantVyanjan).slice(0, 3)),
    ];
  }
  // Matra quiz
  else if (levelId === '5c') {
    questions = generateSoundQuiz(shuffle(allSwar).slice(0, 5), allSwar);
    // Add some vyanjan questions mixed in
    questions.push(...generateLetterQuiz(shuffle(allVyanjan).slice(0, 5), allVyanjan));
  }
  // Word quiz levels
  else if (['6b', '7b'].includes(levelId)) {
    questions = [
      ...generateLetterQuiz(shuffle(allLetters).slice(0, 4), allLetters),
      ...generateWordMatchQuiz(shuffle(allLetters.filter(l => l.exampleWord)).slice(0, 6)),
    ];
  }
  // Number quiz
  else if (levelId === '8b') {
    questions = generateLetterQuiz(shuffle(allSwar).slice(0, 5), allSwar);
    questions.push(...generateLetterQuiz(shuffle(allVyanjan).slice(0, 5), allVyanjan));
  }
  // Sentence/phrase quiz
  else if (['9b', '10b'].includes(levelId)) {
    questions = [
      ...generateWordMatchQuiz(shuffle(allLetters.filter(l => l.exampleWord)).slice(0, 5)),
      ...generateSoundQuiz(shuffle(allLetters).slice(0, 5), allLetters),
    ];
  }
  // Default: mix of letter quizzes
  else {
    questions = [
      ...generateSoundQuiz(shuffle(allLetters).slice(0, 5), allLetters),
      ...generateLetterQuiz(shuffle(allLetters).slice(0, 5), allLetters),
    ];
  }

  return shuffle(questions).slice(0, 10); // Max 10 questions per quiz
}
