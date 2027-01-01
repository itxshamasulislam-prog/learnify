
const sampleVideoUrl =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

export const courseLearningData = {
  slug: 'complete-react-developer',
  title: 'Complete React Developer Course',
  instructor: 'John Smith',
  category: 'Web Development',
  description:
    'Learn React from the fundamentals to building modern interactive applications.',
  sections: [
    {
      id: 1,
      title: 'Getting Started with React',
      lessons: [
        {
          id: 101,
          title: 'Introduction to React',
          duration: '08:25',
          videoUrl: sampleVideoUrl,
        },
        {
          id: 102,
          title: 'Setting Up Your Development Environment',
          duration: '12:40',
          videoUrl: sampleVideoUrl,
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
          duration: '15:20',
          videoUrl: sampleVideoUrl,
        },
        {
          id: 202,
          title: 'Components and Props',
          duration: '18:35',
          videoUrl: sampleVideoUrl,
        },
      ],
    },
    {
      id: 3,
      title: 'React Hooks',
      lessons: [
        {
          id: 301,
          title: 'Understanding useState',
          duration: '20:15',
          videoUrl: sampleVideoUrl,
        },
        {
          id: 302,
          title: 'Working with useEffect',
          duration: '22:10',
          videoUrl: sampleVideoUrl,
        },
      ],
    },
  ],
}
