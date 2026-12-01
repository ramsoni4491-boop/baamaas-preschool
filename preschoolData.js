import galleryClassroom1 from './classroom.jpg';
import galleryClassroom2 from './classroom2.jpg';
import galleryClassroom3 from './classroom3.jpg';
import galleryArtClass from './art-class.jpg';
import galleryPlayArea1 from './play-area.jpg';
import galleryPlayArea2 from './play-area2.jpg';
import galleryAfterschool1 from './afterschool.jpg';
import galleryAfterschool2 from './afterschool2.jpg';
import galleryAfterschool3 from './afterschool3.jpg';
import tourImg1 from './image-1.jpg';
import tourImg2 from './image-2.jpg';
import tourImg3 from './image-3.jpg';
import tourImg4 from './image-4.jpg';
import tourImg5 from './image-5.jpg';
import tourImg6 from './image-6.jpg';
import tourImg7 from './image-7.jpg';
import tourImg8 from './image-8.jpg';
import tourImg9 from './image-9.jpg';
import tourImg10 from './image-10.jpg';
import tourImg11 from './image-11.jpg';
import tourImg12 from './image-12.jpg';
import tourImg13 from './image-13.jpg';
import tourImg14 from './image-14.jpg';
import tourImg15 from './image-15.jpg';
import tourImg16 from './image-16.jpg';
import tourImg17 from './image-17.jpg';
import tourImg18 from './image-18.jpg';
import tourImg19 from './image-19.jpg';
import tourImg20 from './image-20.jpg';
import tourImg21 from './image-21.jpg';
import tourImg22 from './image-22.jpg';
import tourImg23 from './image-23.jpg';
import tourImg24 from './image-24.jpg';
import tourImg25 from './image-25.jpg';
import tourImg26 from './image-26.jpg';

const TOUR_IMAGES = [tourImg1, tourImg2, tourImg3, tourImg4, tourImg5, tourImg6, tourImg7, tourImg8, tourImg9, tourImg10, tourImg11, tourImg12, tourImg13, tourImg14, tourImg15, tourImg16, tourImg17, tourImg18, tourImg19, tourImg20, tourImg21, tourImg22, tourImg23, tourImg24, tourImg25, tourImg26];

export const NAV_LINKS = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Programs', href: '#programs' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Parent Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export const PHILOSOPHY_PILLARS = [
  {
    id: 'boutique-cap',
    title: 'Boutique Batch Size (Max 50 Seats)',
    description:
      'Capped enrollment ensures every child is known by name, temperament, and learning pace—never lost in a crowded classroom.',
    badge: '1:8 Care Ratio',
    accent: 'amber',
    iconName: 'Users',
  },
  {
    id: 'screen-free',
    title: 'Experiential & Screen-Free',
    description:
      'Hands-on Montessori & play-way activities with tactile wooden toys and storytelling instead of passive screens or rote memorization.',
    badge: 'Zero Screens',
    accent: 'mint',
    iconName: 'Sparkles',
  },
  {
    id: 'daily-reading',
    title: 'Daily Reading & Worksheet Habit',
    description:
      'Structured, joyful daily self-study routines co-signed by teachers and parents to gently build early focus and curiosity.',
    badge: 'Teacher-Parent Loop',
    accent: 'sky',
    iconName: 'BookOpenCheck',
  },
  {
    id: 'safe-campus',
    title: 'Safe, Child-First Infrastructure',
    description:
      'Rounded-edge furniture, sanitized sensory activity zones, and full CCTV-monitored premises at Sanskruti S-Square.',
    badge: 'CCTV Monitored',
    accent: 'slate',
    iconName: 'ShieldCheck',
  },
];

export const PROGRAM_CATEGORIES = [
  { id: 'early-years', label: 'Early Years' },
  { id: 'after-school', label: 'After-School & Care' },
];

export const PROGRAMS = [
  {
    id: 'playgroup',
    category: 'early-years',
    name: 'Playgroup',
    ageGroup: '1.5 – 2.5 Years',
    subtitle: 'Gentle First Steps & Sensory Wonder',
    accent: 'amber',
    highlights: [
      'Sensory play stations with natural textures, colors, and music',
      'Social bonding, sharing circles, and fine-motor skill building',
      'Warm, unhurried separation transition with caring educators',
    ],
  },
  {
    id: 'nursery',
    category: 'early-years',
    name: 'Nursery',
    ageGroup: '2.5 – 3.5 Years',
    subtitle: 'Language Blooms & Joyful Discovery',
    accent: 'sky',
    highlights: [
      'Phonics readiness through songs, rhymes, and picture-book stories',
      'Creative clay, brush painting, and imaginative pretend-play',
      'Foundational English & mother-tongue communication confidence',
    ],
  },
  {
    id: 'lkg',
    category: 'early-years',
    name: 'LKG / Junior KG',
    ageGroup: '3.5 – 4.5 Years',
    subtitle: 'Curiosity, Numbers & Daily Habits',
    accent: 'mint',
    highlights: [
      'Hands-on early numeracy with Montessori beads and sorting trays',
      'Structured daily reading corner and pre-writing pattern practice',
      'Environmental curiosity projects and expressive circle-time talks',
    ],
  },
  {
    id: 'ukg',
    category: 'early-years',
    name: 'UKG / Senior KG',
    ageGroup: '4.5 – 5.5 Years',
    subtitle: 'Confident School Readiness',
    accent: 'amber',
    highlights: [
      'Independent sentence reading, neat writing, and joyful math',
      'Logical reasoning puzzles, science discovery, and observation skills',
      'Stage confidence through show-and-tell and mini presentations',
    ],
  },
  {
    id: 'primary-foundation',
    category: 'after-school',
    name: 'Primary Foundation',
    ageGroup: 'Classes 1 – 5',
    subtitle: 'Stress-Free After-School Mastery',
    accent: 'sky',
    highlights: [
      'Deep concept clarity in English, Mathematics, and EVS without cramming',
      'Daily guided worksheet practice to strengthen independent study habits',
      'Calm, supportive homework completion so evenings stay family-first',
    ],
  },
  {
    id: 'daycare-toy-library',
    category: 'after-school',
    name: 'Daycare & Curated Toy Library',
    ageGroup: '1.5 – 10 Years',
    subtitle: 'Nurturing Extended Care & Take-Home Play',
    accent: 'mint',
    highlights: [
      'Safe, warm supervised afternoon rest, hygienic snacks, and free play',
      'Weekly rotation of curated cognitive, logic, and Montessori toys for home',
      'Screen-free enrichment clubs: storytelling, puzzles, and crafts',
    ],
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Book a Personal Campus Visit',
    description:
      'Meet our educators one-on-one and explore our sunlit, child-safe classrooms at Sanskruti S-Square, Mehsana Cross Road.',
    iconName: 'CalendarCheck',
  },
  {
    step: '02',
    title: 'Child Readiness Interaction',
    description:
      'A relaxed, 20-minute play-based session where your child explores our toys while we understand their comfort, curiosity, and pace.',
    iconName: 'Smile',
  },
  {
    step: '03',
    title: 'Welcome to the BaaMaa’s Family',
    description:
      'Smooth onboarding with your child’s personalized welcome kit, gentle settling-in plan, and daily parent-teacher communication tracker.',
    iconName: 'HeartHandshake',
  },
];

export const CAMPUS_FACILITIES = [
  { label: 'Rounded-Edge Child-Safe Furniture', iconName: 'ShieldCheck' },
  { label: 'Curated Cognitive Toy Library', iconName: 'Puzzle' },
  { label: 'Dedicated Daily Reading Nook', iconName: 'BookOpen' },
  { label: 'Full CCTV-Monitored Classrooms', iconName: 'Eye' },
];

export const TESTIMONIALS = [
  {
    id: 'patel-family',
    parentName: 'Hetal & Chirag Patel',
    childDetail: 'Parents of Aarav (Nursery)',
    location: 'Mehsana Cross Road, Visnagar',
    quote:
      'Within three months, Aarav went from clinging at the gate to excitedly packing his own bag every morning. His vocabulary bloomed, and he now asks for storybooks at bedtime instead of a phone.',
  },
  {
    id: 'shah-family',
    parentName: 'Dr. Nidhi Shah',
    childDetail: 'Mother of Kavya (LKG)',
    location: 'Station Road, Visnagar',
    quote:
      'What truly sets BaaMaa’s apart is the 50-child cap. The teachers notice every small milestone—how Kavya holds her pencil, her friendships, even her mood—and share warm daily updates with us.',
  },
  {
    id: 'desai-family',
    parentName: 'Pratik & Bhavna Desai',
    childDetail: 'Parents of Vivaan (Class 2 Foundation & Toy Library)',
    location: 'Kamana Char Rasta, Visnagar',
    quote:
      'Their Primary Foundation worksheets and Toy Library transformed our evenings. Vivaan finishes his concepts calmly at the center and genuinely enjoys logic games at home without any screen time.',
  },
];

export const FAQS = [
  {
    id: 'cap-50',
    question: 'Why is enrollment strictly capped at 50 students?',
    answer:
      'Early childhood requires emotional warmth and close observation, not crowded classrooms. Capping our entire center at 50 children ensures low student-teacher ratios, calm noise levels, personalized pacing, and a true boutique family environment where every educator knows your child deeply.',
  },
  {
    id: 'methodology',
    question: 'What teaching methodology do you follow—play-way or structured academics?',
    answer:
      'We follow a thoughtful blend of Montessori tactile discovery, play-way learning, and gentle daily structure. Younger toddlers learn through sensory exploration and stories, while Nursery through UKG gradually build joyful daily reading, phonics, numeracy, and neat worksheet habits—completely screen-free.',
  },
  {
    id: 'daily-updates',
    question: 'How do you keep parents updated on their child’s daily progress?',
    answer:
      'Every child has a Daily Parent-Teacher Loop—co-signed activity & reading trackers paired with crisp educator notes on meals, classroom engagement, social milestones, and gentle take-home prompts so parents stay effortlessly connected.',
  },
  {
    id: 'safety-hygiene',
    question: 'What safety and hygiene measures are in place on campus?',
    answer:
      'Our Sanskruti S-Square campus features rounded-edge child-safe furniture, non-toxic wooden and Montessori learning materials, daily sanitized activity zones and washrooms, controlled entry verification, and comprehensive CCTV monitoring across learning areas.',
  },
  {
    id: 'visit-before-admission',
    question: 'Can we visit the preschool with our child before taking admission?',
    answer:
      'Yes, we strongly encourage it! We invite parents and children for a scheduled personal tour and relaxed play interaction so you can experience our atmosphere, meet the teachers, and watch how comfortably your child responds before deciding.',
  },
];

export const CAMPUS_GALLERY = [
  {
    id: 'classroom-1',
    src: galleryClassroom1,
    caption: 'Our Bright Classroom — Tactile Wooden Puzzles',
    category: 'Classrooms',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'classroom-2',
    src: galleryClassroom2,
    caption: 'Small-Group Guided Study Tables',
    category: 'Classrooms',
    objectPosition: 'object-center',
  },
  {
    id: 'classroom-3',
    src: galleryClassroom3,
    caption: 'Interactive Educator-Led Circle Learning',
    category: 'Classrooms',
    objectPosition: 'object-center',
  },
  {
    id: 'art-class',
    src: galleryArtClass,
    caption: 'Creative Art & Crayon Expression Class',
    category: 'Play & Art',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'play-area-1',
    src: galleryPlayArea1,
    caption: 'Active Play Area & Team Movement Games',
    category: 'Play & Art',
    objectPosition: 'object-[center_20%]',
  },
  {
    id: 'play-area-2',
    src: galleryPlayArea2,
    caption: 'Vibrant Mural Play Hall at Sanskruti S-Square',
    category: 'Play & Art',
    objectPosition: 'object-center',
  },
  {
    id: 'afterschool-1',
    src: galleryAfterschool1,
    caption: 'Sunlit After-School Worksheet & Reading Hall',
    category: 'After-School',
    objectPosition: 'object-center',
  },
  {
    id: 'afterschool-2',
    src: galleryAfterschool2,
    caption: 'After-School Afternoon Circle & Bonding',
    category: 'After-School',
    objectPosition: 'object-center',
  },
  {
    id: 'afterschool-3',
    src: galleryAfterschool3,
    caption: 'Calm Mindfulness & Focus Routine',
    category: 'After-School',
    objectPosition: 'object-center',
  },
];

export const CAMPUS_TOUR_PHOTOS = Array.from({ length: 26 }, (_, index) => {
  const num = index + 1;
  return {
    id: `campus-tour-${num}`,
    src: TOUR_IMAGES[index],
    alt: `BaaMaa’s Boutique Preschool Campus Tour photo ${num}`,
  };
});

export const CAMPUS_INFO = {
  addressLine1: '2nd & 3rd Floor, Sanskruti S-Square,',
  addressLine2: 'Mehsana Cross Road, Visnagar, Gujarat 384315',
  hours: 'Mon – Sat: 9:00 AM – 6:00 PM',
  phones: [
    {
      display: '+91 99045 41491',
      href: 'tel:+919904541491',
    },
    {
      display: '+91 81280 22122',
      href: 'tel:+918128022122',
    },
  ],
  whatsappNumber: '919904541491',
  whatsappHref: 'https://wa.me/919904541491',
  email: 'admissions@baamaaspreschool.in',
};

export const VISIT_DAY_OPTIONS = [
  'Tomorrow (Weekday Morning, 9:30 AM – 12:30 PM)',
  'This Week (Afternoon, 3:30 PM – 5:30 PM)',
  'This Saturday (10:00 AM – 2:00 PM)',
  'Next Week (Flexible Timing)',
];
