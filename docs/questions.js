// Built-in deck, used when the Open Trivia Database can't be reached.
// Same shape as an OpenTDB result. Categories use OpenTDB's names so the
// category picker still filters this deck.
window.BUILTIN_DECK = [
  // Video Games
  { category: 'Entertainment: Video Games', type: 'multiple', difficulty: 'easy', question: 'Which company created the Mario franchise?', correct_answer: 'Nintendo', incorrect_answers: ['Sega', 'Sony', 'Atari'] },
  { category: 'Entertainment: Video Games', type: 'multiple', difficulty: 'easy', question: 'In Minecraft, which hostile mob explodes when it gets close to the player?', correct_answer: 'Creeper', incorrect_answers: ['Zombie', 'Enderman', 'Skeleton'] },
  { category: 'Entertainment: Video Games', type: 'multiple', difficulty: 'medium', question: 'Which open-source engine uses a scripting language called GDScript?', correct_answer: 'Godot', incorrect_answers: ['Unity', 'Unreal Engine', 'GameMaker'] },
  { category: 'Entertainment: Video Games', type: 'multiple', difficulty: 'medium', question: 'Ren\u2019Py is an engine mostly used to make which kind of game?', correct_answer: 'Visual novels', incorrect_answers: ['Racing games', 'Fighting games', 'Real-time strategy games'] },
  { category: 'Entertainment: Video Games', type: 'boolean', difficulty: 'easy', question: 'Pac-Man was first released in arcades in 1980.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'Entertainment: Video Games', type: 'multiple', difficulty: 'medium', question: 'In The Legend of Zelda series, what is the name of the playable hero?', correct_answer: 'Link', incorrect_answers: ['Zelda', 'Ganon', 'Epona'] },
  { category: 'Entertainment: Video Games', type: 'boolean', difficulty: 'medium', question: 'The term "roguelike" comes from the 1980 game Rogue.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'Entertainment: Video Games', type: 'multiple', difficulty: 'hard', question: 'Which game studio developed Hades (2020)?', correct_answer: 'Supergiant Games', incorrect_answers: ['Team Cherry', 'Motion Twin', 'ConcernedApe'] },

  // Computers
  { category: 'Science: Computers', type: 'multiple', difficulty: 'easy', question: 'What does "HTML" stand for?', correct_answer: 'HyperText Markup Language', incorrect_answers: ['HighText Machine Language', 'Hyperlink and Text Markup Language', 'Home Tool Markup Language'] },
  { category: 'Science: Computers', type: 'multiple', difficulty: 'easy', question: 'Which language did Apple introduce in 2014 for building iOS apps?', correct_answer: 'Swift', incorrect_answers: ['Kotlin', 'Go', 'Rust'] },
  { category: 'Science: Computers', type: 'boolean', difficulty: 'easy', question: 'In binary, the number 2 is written as 10.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'Science: Computers', type: 'multiple', difficulty: 'medium', question: 'How many bits are in one byte?', correct_answer: '8', incorrect_answers: ['4', '16', '32'] },
  { category: 'Science: Computers', type: 'multiple', difficulty: 'medium', question: 'Which data structure works on a "last in, first out" basis?', correct_answer: 'Stack', incorrect_answers: ['Queue', 'Heap', 'Linked list'] },
  { category: 'Science: Computers', type: 'boolean', difficulty: 'medium', question: 'Python was named after the comedy group Monty Python.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'Science: Computers', type: 'multiple', difficulty: 'hard', question: 'What does the "S" in HTTPS stand for?', correct_answer: 'Secure', incorrect_answers: ['Standard', 'Server', 'Session'] },

  // Science & Nature
  { category: 'Science & Nature', type: 'multiple', difficulty: 'easy', question: 'What gas do plants absorb from the air to make food?', correct_answer: 'Carbon dioxide', incorrect_answers: ['Oxygen', 'Nitrogen', 'Helium'] },
  { category: 'Science & Nature', type: 'multiple', difficulty: 'easy', question: 'Which planet is known as the Red Planet?', correct_answer: 'Mars', incorrect_answers: ['Venus', 'Jupiter', 'Mercury'] },
  { category: 'Science & Nature', type: 'boolean', difficulty: 'easy', question: 'Water boils at 100 \u00B0C at sea level.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'Science & Nature', type: 'multiple', difficulty: 'medium', question: 'What is the chemical symbol for gold?', correct_answer: 'Au', incorrect_answers: ['Ag', 'Gd', 'Go'] },
  { category: 'Science & Nature', type: 'boolean', difficulty: 'medium', question: 'Sound travels faster in air than in water.', correct_answer: 'False', incorrect_answers: ['True'] },
  { category: 'Science & Nature', type: 'multiple', difficulty: 'hard', question: 'What is the most abundant gas in Earth\u2019s atmosphere?', correct_answer: 'Nitrogen', incorrect_answers: ['Oxygen', 'Argon', 'Carbon dioxide'] },

  // Geography
  { category: 'Geography', type: 'multiple', difficulty: 'easy', question: 'What is the capital of Japan?', correct_answer: 'Tokyo', incorrect_answers: ['Kyoto', 'Osaka', 'Seoul'] },
  { category: 'Geography', type: 'multiple', difficulty: 'easy', question: 'Which is the largest ocean on Earth?', correct_answer: 'Pacific Ocean', incorrect_answers: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'] },
  { category: 'Geography', type: 'boolean', difficulty: 'medium', question: 'Australia is both a country and a continent.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'Geography', type: 'multiple', difficulty: 'medium', question: 'Which river flows through Cairo?', correct_answer: 'The Nile', incorrect_answers: ['The Congo', 'The Niger', 'The Zambezi'] },
  { category: 'Geography', type: 'multiple', difficulty: 'hard', question: 'Which U.S. state has the longest coastline?', correct_answer: 'Alaska', incorrect_answers: ['California', 'Florida', 'Hawaii'] },

  // History
  { category: 'History', type: 'multiple', difficulty: 'easy', question: 'Who was the first President of the United States?', correct_answer: 'George Washington', incorrect_answers: ['Thomas Jefferson', 'John Adams', 'Abraham Lincoln'] },
  { category: 'History', type: 'multiple', difficulty: 'medium', question: 'In what year did humans first land on the Moon?', correct_answer: '1969', incorrect_answers: ['1965', '1972', '1959'] },
  { category: 'History', type: 'boolean', difficulty: 'medium', question: 'Howard University was founded in Washington, D.C. in 1867.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'History', type: 'multiple', difficulty: 'hard', question: 'Which ancient wonder stood in the harbor of the Greek island of Rhodes?', correct_answer: 'The Colossus', incorrect_answers: ['The Lighthouse', 'The Mausoleum', 'The Hanging Gardens'] },

  // General Knowledge
  { category: 'General Knowledge', type: 'multiple', difficulty: 'easy', question: 'How many sides does a hexagon have?', correct_answer: '6', incorrect_answers: ['5', '7', '8'] },
  { category: 'General Knowledge', type: 'multiple', difficulty: 'easy', question: 'Which color do you get by mixing blue and yellow paint?', correct_answer: 'Green', incorrect_answers: ['Purple', 'Orange', 'Brown'] },
  { category: 'General Knowledge', type: 'boolean', difficulty: 'easy', question: 'A quesadilla is traditionally made with a tortilla.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'General Knowledge', type: 'multiple', difficulty: 'medium', question: 'Ramen noodles originally came to Japan from which country?', correct_answer: 'China', incorrect_answers: ['Korea', 'Vietnam', 'Thailand'] },
  { category: 'General Knowledge', type: 'boolean', difficulty: 'medium', question: 'There are 52 cards in a standard deck, not counting jokers.', correct_answer: 'True', incorrect_answers: ['False'] },
  { category: 'General Knowledge', type: 'multiple', difficulty: 'hard', question: 'Fettuccine Alfredo takes its name from a restaurant owner in which city?', correct_answer: 'Rome', incorrect_answers: ['Milan', 'Naples', 'Florence'] },

  // Mathematics
  { category: 'Science: Mathematics', type: 'multiple', difficulty: 'easy', question: 'What is 7 \u00D7 8?', correct_answer: '56', incorrect_answers: ['54', '48', '64'] },
  { category: 'Science: Mathematics', type: 'boolean', difficulty: 'medium', question: 'Pi is a rational number.', correct_answer: 'False', incorrect_answers: ['True'] },
  { category: 'Science: Mathematics', type: 'multiple', difficulty: 'hard', question: 'What is the next prime number after 31?', correct_answer: '37', incorrect_answers: ['33', '35', '39'] }
];
