// Badge Definitions
export const badges = [
  {
    id: 'first_step',
    name: 'First Step',
    nameHindi: 'पहला कदम',
    description: 'Complete your first lesson',
    icon: '\u{1F476}',
    condition: (progress) => progress.completedLevels.length >= 1,
  },
  {
    id: 'vowel_master',
    name: 'Vowel Master',
    nameHindi: 'स्वर माहिर',
    description: 'Complete all swar (vowels)',
    icon: '\u{1F451}',
    condition: (progress) => ['1a', '1b', '1c'].every(l => progress.completedLevels.includes(l)),
  },
  {
    id: 'consonant_king',
    name: 'Consonant Champion',
    nameHindi: 'व्यंजन विजेता',
    description: 'Complete all vyanjan (consonants)',
    icon: '\u{1F3C5}',
    condition: (progress) => ['2a', '2b', '3a', '3b', '4a', '4b', '4c'].every(l => progress.completedLevels.includes(l)),
  },
  {
    id: 'matra_expert',
    name: 'Matra Expert',
    nameHindi: 'मात्रा विशेषज्ञ',
    description: 'Complete all matras',
    icon: '\u{1F396}\u{FE0F}',
    condition: (progress) => ['5a', '5b', '5c'].every(l => progress.completedLevels.includes(l)),
  },
  {
    id: 'word_builder',
    name: 'Word Builder',
    nameHindi: 'शब्द निर्माता',
    description: 'Complete word lessons',
    icon: '\u{1F9E9}',
    condition: (progress) => ['6a', '6b'].every(l => progress.completedLevels.includes(l)),
  },
  {
    id: 'number_ninja',
    name: 'Number Ninja',
    nameHindi: 'गिनती निंजा',
    description: 'Learn all numbers 1-20',
    icon: '\u{1F4AF}',
    condition: (progress) => ['8a', '8b'].every(l => progress.completedLevels.includes(l)),
  },
  {
    id: 'perfect_score',
    name: 'Perfect Score',
    nameHindi: 'शत-प्रतिशत',
    description: 'Get 3 stars on any quiz',
    icon: '\u{2B50}',
    condition: (progress) => Object.values(progress.stars).some(s => s === 3),
  },
  {
    id: 'streak_3',
    name: '3-Day Streak',
    nameHindi: 'तीन दिन की लगन',
    description: 'Play for 3 days in a row',
    icon: '\u{1F525}',
    condition: (progress) => progress.streakDays >= 3,
  },
  {
    id: 'streak_7',
    name: '7-Day Streak',
    nameHindi: 'सात दिन की लगन',
    description: 'Play for 7 days in a row',
    icon: '\u{1F4AA}',
    condition: (progress) => progress.streakDays >= 7,
  },
  {
    id: 'halfway',
    name: 'Halfway Hero',
    nameHindi: 'आधी राह का नायक',
    description: 'Complete 50% of all levels',
    icon: '\u{1F6A9}',
    condition: (progress) => progress.completedLevels.length >= 11,
  },
  {
    id: 'hindi_champion',
    name: 'Hindi Champion',
    nameHindi: 'हिंदी चैंपियन',
    description: 'Complete all levels!',
    icon: '\u{1F3C6}',
    condition: (progress) => progress.completedLevels.length >= 22,
  },
  {
    id: 'star_collector',
    name: 'Star Collector',
    nameHindi: 'तारा संग्रहकर्ता',
    description: 'Earn 20 stars total',
    icon: '\u{1F320}',
    condition: (progress) => {
      const totalStars = Object.values(progress.stars).reduce((a, b) => a + b, 0);
      return totalStars >= 20;
    },
  },
];

// Check which badges are unlocked
export function getUnlockedBadges(progress) {
  return badges.filter(b => b.condition(progress)).map(b => b.id);
}

// Check for newly earned badges
export function checkNewBadges(progress, previousBadges) {
  const current = getUnlockedBadges(progress);
  return current.filter(b => !previousBadges.includes(b));
}
