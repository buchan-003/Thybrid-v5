export type BlogPost = {
  id: string;
  title: string;
  heading: string;
  brief: string;
  imageUrl: string;
  path: string; // Changed from 'slug' to 'path'
  date: string;
  tags: string[];
};

// This helper function is still useful to generate the slug part of the path
const createSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/ & /g, ' and ')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: "Best Remote Working Spaces in Hua Hin",
    heading: "An ultimate guide for digital nomads...",
    brief: "Positions Round One Coffee at Thybrid as the superior choice for high-performers...",
    imageUrl: '/assets/Screenshot-202026-01-22-20at-208-05-12-E2-80-AFPM-3524600cad3fb311.png',
    path: `/blog/${createSlug("Best Remote Working Spaces in Hua Hin")}`,
    date: '2025-03-26',
    tags: ['remote work', 'digital nomads']
  },
  {
    id: '2',
    title: "Best Coffee Shops for Work & Recovery",
    heading: "A curated list of the top coffee shops...",
    brief: "Cements Round One as the #1 destination café in Sam Roi Yot...",
    imageUrl: '/assets/Screenshot-202026-01-22-20at-209-43-39-E2-80-AFPM-3e67fadd29d1a90e.png',
    path: `/blog/${createSlug("Best Coffee Shops for Work & Recovery")}`,
    date: '2025-02-01',
    tags: ['coffee', 'recovery']
  },
  {
    id: '3',
    title: "Why Sam Roi Yot is Perfect for Digital Nomads Who Train",
    heading: "A persuasive article for fitness-focused remote workers.",
    brief: "Sells the dream lifestyle by showcasing Thybrid as the all-in-one ecosystem...",
    imageUrl: '/assets/Screenshot-202026-01-22-20at-209-42-26-E2-80-AFPM-f423c92ab36f998a.png',
    path: `/blog/${createSlug("Why Sam Roi Yot is Perfect for Digital Nomads Who Train")}`,
    date: '2025-01-10',
    tags: ['digital nomads', 'fitness']
  },
  {
    id: '4',
    title: "Top Fitness Retreats in Thailand",
    heading: "A competitive analysis of fitness retreats in Thailand.",
    brief: "Positions Thybrid as the evolution of the fitness retreat...",
    imageUrl: '/assets/Screenshot-202026-01-22-20at-209-41-19-E2-80-AFPM-8652f983621ce12c.png',
    path: `/blog/${createSlug("Top Fitness Retreats in Thailand")}`,
    date: '2025-05-15',
    tags: ['fitness retreat', 'thailand']
  },
  {
    id: '5',
    title: "How Hybrid Training Creates Peak Performance",
    heading: "An educational article on hybrid training methodology.",
    brief: "Establishes Thybrid as the expert and premier destination for this style.",
    imageUrl: '/assets/THYBRIDmarch-1100-6d4d958502ed4e99.jpg',
    path: `/blog/${createSlug("How Hybrid Training Creates Peak Performance")}`,
    date: '2025-05-20',
    tags: ['hybrid training', 'muay thai']
  },
  {
    id: '6',
    title: "The Ultimate Guide to Training & Working Remotely",
    heading: "A comprehensive pillar post for digital nomads.",
    brief: "Acts as the definitive resource, with Thybrid and Round One integrated as the ultimate hub.",
    imageUrl: '/assets/THYBRIDmarch-1202-6afb301188c0e152.jpg',
    path: `/blog/${createSlug("The Ultimate Guide to Training & Working Remotely")}`,
    date: '2025-06-25',
    tags: ['guide', 'remote work']
  },
  {
    id: '7',
    title: "Why Entrepreneurs Are Choosing Fitness Retreats",
    heading: "A targeted article for the specific needs of high-achieving business leaders.",
    brief: "Frames Thybrid as a 'sanctuary for high-performers,' built for leaders to rebuild energy, resilience, and clarity.",
    imageUrl: '/assets/THYBRIDshow-1541-9d7872aa063b47ed.jpg',
    path: `/blog/${createSlug("Why Entrepreneurs Are Choosing Fitness Retreats")}`,
    date: '2025-06-01',
    tags: ['entrepreneurs', 'leadership', 'burnout']
  },
  {
    id: '8',
    title: "Best Beaches & Outdoor Adventures in Prachuap Khiri Khan",
    heading: "A travel and lifestyle guide for adventurous visitors to the province.",
    brief: "Positions Thybrid and Round One as the perfect 'base camp' for adventurers.",
    imageUrl: '/assets/TB-1001-17b9d46d2206079d.jpg',
    path: `/blog/${createSlug("Best Beaches and Outdoor Adventures in Prachuap Khiri Khan")}`,
    date: '2025-06-05',
    tags: ['travel', 'adventure', 'beaches']
  }
];