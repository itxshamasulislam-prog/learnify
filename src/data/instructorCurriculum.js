
export const initialCurriculum = {
  'complete-react-developer': [
    {
      id: 1,
      title: 'Getting Started with React',
      lessons: [
        {
          id: 101,
          title: 'Introduction to the Course',
          type: 'video',
          duration: '08:30',
          videoUrl: 'https://example.com/intro-video',
          description: 'An introduction to the course and learning roadmap.',
          isPreview: true,
        },
        {
          id: 102,
          title: 'What is React?',
          type: 'video',
          duration: '12:45',
          videoUrl: '',
          description: 'Understand React and its main features.',
          isPreview: false,
        },
        {
          id: 103,
          title: 'Setting Up Development Environment',
          type: 'text',
          duration: '10:00',
          videoUrl: '',
          description: 'Install and configure the tools needed for React.',
          isPreview: false,
        },
      ],
    },
    {
      id: 2,
      title: 'React Fundamentals',
      lessons: [
        {
          id: 201,
          title: 'Understanding JSX',
          type: 'video',
          duration: '15:20',
          videoUrl: '',
          description: 'Learn how JSX works in React.',
          isPreview: false,
        },
        {
          id: 202,
          title: 'Components and Props',
          type: 'video',
          duration: '18:40',
          videoUrl: '',
          description: 'Build reusable components using props.',
          isPreview: false,
        },
      ],
    },
    {
      id: 3,
      title: 'React Hooks',
      lessons: [
        {
          id: 301,
          title: 'Introduction to useState',
          type: 'video',
          duration: '16:00',
          videoUrl: '',
          description: 'Manage component state with useState.',
          isPreview: false,
        },
      ],
    },
  ],
  'javascript-for-beginners': [
    {
      id: 4,
      title: 'JavaScript Basics',
      lessons: [
        {
          id: 401,
          title: 'Introduction to JavaScript',
          type: 'video',
          duration: '10:00',
          videoUrl: '',
          description: 'Learn what JavaScript is and where it is used.',
          isPreview: true,
        },
        {
          id: 402,
          title: 'Variables and Data Types',
          type: 'video',
          duration: '18:00',
          videoUrl: '',
          description: 'Understand variables and JavaScript data types.',
          isPreview: false,
        },
      ],
    },
  ],
}
