
export const initialQuizzes = {
  'complete-react-developer': [
    {
      id: 'react-fundamentals-quiz',
      title: 'React Fundamentals Quiz',
      description: 'Test your understanding of React components, props, state, and hooks.',
      timeLimit: 20,
      passingScore: 70,
      questions: [
        {
          id: 'react-q1',
          question: 'What is the primary purpose of React?',
          options: [
            'Building user interfaces',
            'Managing databases',
            'Creating operating systems',
            'Managing web servers',
          ],
          correctAnswer: 0,
        },
        {
          id: 'react-q2',
          question: 'Which hook is used to manage state in a functional component?',
          options: ['useEffect', 'useState', 'useRef', 'useMemo'],
          correctAnswer: 1,
        },
      ],
    },
  ],
  'javascript-for-beginners': [],
}
