export const quizData = [
  {
    id: 'web-dev-basic',
    title: 'Web Development Basics',
    category: 'Web Development',
    difficulty: 'Beginner',
    questionsCount: 5,
    questions: [
      {
        id: 1,
        question: 'What does HTML stand for?',
        options: [
          'Hyper Text Markup Language',
          'High Text Markup Language',
          'Hyper Tabular Markup Language',
          'None of these'
        ],
        correctAnswer: 'Hyper Text Markup Language'
      },
      {
        id: 2,
        question: 'Which CSS property is used to change the background color?',
        options: ['color', 'background-color', 'bgcolor', 'background'],
        correctAnswer: 'background-color'
      },
      {
        id: 3,
        question: 'In JavaScript, how do you declare a constant variable?',
        options: ['var', 'let', 'const', 'constant'],
        correctAnswer: 'const'
      },
      {
        id: 4,
        question: 'Which tag is used to create a link in HTML?',
        options: ['<link>', '<a>', '<href>', '<url>'],
        correctAnswer: '<a>'
      },
      {
        id: 5,
        question: 'What is the correct way to write an array in JavaScript?',
        options: [
          'var colors = "red", "green", "blue"',
          'var colors = ["red", "green", "blue"]',
          'var colors = (1:"red", 2:"green", 3:"blue")',
          'var colors = {1:"red", 2:"green", 3:"blue"}'
        ],
        correctAnswer: 'var colors = ["red", "green", "blue"]'
      }
    ]
  },
  {
    id: 'java-beginners',
    title: 'Java for Beginners',
    category: 'Java',
    difficulty: 'Intermediate',
    questionsCount: 3,
    questions: [
      {
        id: 1,
        question: 'Which of the following is not a Java features?',
        options: ['Dynamic', 'Architecture Neutral', 'Use of pointers', 'Object-oriented'],
        correctAnswer: 'Use of pointers'
      },
      {
        id: 2,
        question: 'What is the size of float and double in Java?',
        options: ['32 and 64', '32 and 32', '64 and 64', '64 and 32'],
        correctAnswer: '32 and 64'
      },
      {
        id: 3,
        question: 'Which package contains the Random class?',
        options: ['java.util', 'java.lang', 'java.io', 'java.net'],
        correctAnswer: 'java.util'
      }
    ]
  },
  {
    id: 'python-intro',
    title: 'Python Essentials',
    category: 'Python',
    difficulty: 'Beginner',
    questionsCount: 3,
    questions: [
      {
        id: 1,
        question: 'Which of the following is a Python tuple?',
        options: ['[1, 2, 3]', '{1, 2, 3}', '(1, 2, 3)', '<1, 2, 3>'],
        correctAnswer: '(1, 2, 3)'
      },
      {
        id: 2,
        question: 'How do you insert comments in Python code?',
        options: ['// this is a comment', '/* this is a comment */', '# this is a comment', '-- this is a comment'],
        correctAnswer: '# this is a comment'
      },
      {
        id: 3,
        question: 'What is the correct file extension for Python files?',
        options: ['.pyt', '.py', '.pyth', '.pt'],
        correctAnswer: '.py'
      }
    ]
  },
  {
    id: 'aptitude-101',
    title: 'Aptitude & Logic',
    description: 'Challenge your mental math and logical reasoning skills.',
    category: 'Aptitude',
    difficulty: 'Intermediate',
    questionsCount: 5,
    questions: [
      {
        id: 1,
        question: "If a person travels at 60 km/h, how long will they take to cover 180 km?",
        options: ["2 hours", "3 hours", "4 hours", "5 hours"],
        correctAnswer: "3 hours"
      },
      {
        id: 2,
        question: "Which of the following is a prime number?",
        options: ["21", "27", "33", "37"],
        correctAnswer: "37"
      },
      {
        id: 3,
        question: "Complete the series: 2, 6, 12, 20, 30, ...",
        options: ["40", "42", "44", "46"],
        correctAnswer: "42"
      },
      {
        id: 4,
        question: "A father is twice as old as his son. 20 years ago, he was 4 times as old. How old is the father now?",
        options: ["40", "50", "60", "70"],
        correctAnswer: "60"
      },
      {
        id: 5,
        question: "What is 15% of 200 plus 25% of 100?",
        options: ["45", "50", "55", "60"],
        correctAnswer: "55"
      }
    ]
  }
];
