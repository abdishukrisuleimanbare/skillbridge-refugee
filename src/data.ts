import type { Candidate, Opportunity } from '@/types';

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: 'o1',
    title: 'IT Support Returnship',
    partner: 'TechBridge Foundation',
    type: 'Returnship',
    skill: 'IT',
    location: 'Berlin, Germany',
    duration: '6 months, paid stipend',
    description:
      'Re-enter the tech workforce with a structured returnship on a support desk, with mentoring and a path to permanent roles.',
    minVerification: 'Evidence submitted',
    minScore: 40,
  },
  {
    id: 'o2',
    title: 'Business Analyst Fellowship',
    partner: 'Northwind Consulting',
    type: 'Fellowship',
    skill: 'Business',
    location: 'Remote / Amsterdam',
    duration: '9 months',
    description:
      'Applied analytics fellowship for displaced professionals with business or economics backgrounds. Includes certification coaching.',
    minVerification: 'Skills-tested',
    minScore: 60,
  },
  {
    id: 'o3',
    title: 'Healthcare Assistant Mentorship',
    partner: 'CarePath Network',
    type: 'Mentorship',
    skill: 'Healthcare support',
    location: 'Toronto, Canada',
    duration: '3 months, part-time',
    description:
      'Paired mentorship with a licensed care professional while you complete local re-certification requirements.',
    minVerification: 'Self-declared',
    minScore: 0,
  },
  {
    id: 'o4',
    title: 'Education Support Returnship',
    partner: 'LearnTogether Trust',
    type: 'Returnship',
    skill: 'Education',
    location: 'Lisbon, Portugal',
    duration: '5 months',
    description:
      'Classroom assistant returnship in inclusive schools, with supervisor references counted as verified local experience.',
    minVerification: 'Evidence submitted',
    minScore: 30,
  },
  {
    id: 'o5',
    title: 'Junior Developer Returnship',
    partner: 'CodeWorks Labs',
    type: 'Returnship',
    skill: 'IT',
    location: 'Remote',
    duration: '6 months',
    description:
      'Front-end development returnship. Portfolio evidence accepted in place of formal degrees.',
    minVerification: 'Evidence submitted',
    minScore: 50,
  },
  {
    id: 'o6',
    title: 'Finance & Operations Fellowship',
    partner: 'Horizon Impact Fund',
    type: 'Fellowship',
    skill: 'Business',
    location: 'Nairobi, Kenya',
    duration: '12 months',
    description:
      'Fellowship in operations and microfinance for professionals with accounting or management backgrounds.',
    minVerification: 'Skills-tested',
    minScore: 55,
  },
];

export const CANDIDATES: Candidate[] = [
  {
    id: 'c1',
    name: 'Amira K. (DEMO)',
    profession: 'Software Developer',
    skill: 'IT',
    country: 'Syria',
    years: 6,
    verification: 'Skills-tested',
    score: 82,
    languages: 'Arabic, English',
  },
  {
    id: 'c2',
    name: 'Jean-Paul M. (DEMO)',
    profession: 'Accountant',
    skill: 'Business',
    country: 'DR Congo',
    years: 9,
    verification: 'Partner-verified',
    score: 91,
    languages: 'French, English',
  },
  {
    id: 'c3',
    name: 'Fatima S. (DEMO)',
    profession: 'Registered Nurse',
    skill: 'Healthcare support',
    country: 'Afghanistan',
    years: 5,
    verification: 'Evidence submitted',
    score: 64,
    languages: 'Dari, Pashto, English',
  },
  {
    id: 'c4',
    name: 'Daniel O. (DEMO)',
    profession: 'Secondary Teacher',
    skill: 'Education',
    country: 'South Sudan',
    years: 11,
    verification: 'Self-declared',
    score: 38,
    languages: 'English, Swahili',
  },
  {
    id: 'c5',
    name: 'Mariam H. (DEMO)',
    profession: 'IT Support Specialist',
    skill: 'IT',
    country: 'Somalia',
    years: 4,
    verification: 'Skills-tested',
    score: 71,
    languages: 'Somali, Arabic, English',
  },
  {
    id: 'c6',
    name: 'Nadia R. (DEMO)',
    profession: 'Business Administrator',
    skill: 'Business',
    country: 'Ukraine',
    years: 7,
    verification: 'Evidence submitted',
    score: 68,
    languages: 'Ukrainian, Russian, English',
  },
];

export const TEST_QUESTIONS: Record<
  string,
  { question: string; options: string[]; answer: number }[]
> = {
  IT: [
    {
      question: 'Which of these is a version control system?',
      options: ['Git', 'Apache', 'MySQL', 'Figma'],
      answer: 0,
    },
    {
      question: 'What does HTML stand for?',
      options: [
        'Hyperlinks and Text Markup Language',
        'Hyper Text Markup Language',
        'Home Tool Markup Language',
        'Hyper Transfer Markup Language',
      ],
      answer: 1,
    },
    {
      question: 'Which is a common relational database?',
      options: ['MongoDB', 'Redis', 'PostgreSQL', 'S3'],
      answer: 2,
    },
    {
      question: 'In networking, what does IP stand for?',
      options: ['Internet Protocol', 'Internal Port', 'Information Path', 'Interface Provider'],
      answer: 0,
    },
    {
      question: 'What is a secure way to store user passwords?',
      options: [
        'Plain text in a spreadsheet',
        'Hashed with a modern algorithm',
        'Encoded with Base64',
        'In a hidden file',
      ],
      answer: 1,
    },
  ],
  Business: [
    {
      question: 'What does ROI measure?',
      options: [
        'Return on investment',
        'Rate of inflation',
        'Revenue over income',
        'Risk of insolvency',
      ],
      answer: 0,
    },
    {
      question: 'A cash flow statement primarily tracks:',
      options: ['Profit margins', 'Money moving in and out', 'Employee performance', 'Market share'],
      answer: 1,
    },
    {
      question: 'Which best describes a stakeholder?',
      options: [
        'Only a company shareholder',
        'Anyone affected by the project',
        'Only the project manager',
        'Only a customer',
      ],
      answer: 1,
    },
    {
      question: 'Break-even analysis identifies the point where:',
      options: [
        'Revenue equals total costs',
        'Profit is maximised',
        'Taxes are due',
        'Demand falls',
      ],
      answer: 0,
    },
    {
      question: 'Which is a key principle of customer service?',
      options: [
        'Answer fast and stop listening',
        'Active listening and follow-up',
        'Always offer discounts',
        'Avoid complaints',
      ],
      answer: 1,
    },
  ],
  'Healthcare support': [
    {
      question: 'The first step before assisting a patient is to:',
      options: ['Explain what you will do', 'Work quickly', 'Skip consent', 'Avoid eye contact'],
      answer: 0,
    },
    {
      question: 'Hand hygiene should be performed:',
      options: [
        'Once per shift',
        'Before and after patient contact',
        'Only when visibly dirty',
        'Never with gloves',
      ],
      answer: 1,
    },
    {
      question: 'A resident stops eating and seems weak. You should:',
      options: [
        'Wait a week',
        'Report it to a supervisor promptly',
        'Force-feed them',
        'Ignore it if quiet',
      ],
      answer: 1,
    },
    {
      question: 'Which is part of safe lifting technique?',
      options: ['Bend your back', 'Lift with legs, keep back straight', 'Twist while lifting', 'Lift alone always'],
      answer: 1,
    },
    {
      question: 'Confidential patient information may be shared with:',
      options: ['Anyone who asks', 'Only authorised care team members', 'Friends and family', 'Social media'],
      answer: 1,
    },
  ],
  Education: [
    {
      question: 'Differentiated instruction means:',
      options: [
        'Same task for everyone',
        'Adapting teaching to learner needs',
        'Only lecturing',
        'Testing weekly',
      ],
      answer: 1,
    },
    {
      question: 'A positive classroom climate is built on:',
      options: ['Fear of punishment', 'Clear expectations and respect', 'Silence only', 'Competition alone'],
      answer: 1,
    },
    {
      question: 'Formative assessment is used to:',
      options: [
        'Rank students publicly',
        'Guide teaching and feedback',
        'Replace teachers',
        'Punish errors',
      ],
      answer: 1,
    },
    {
      question: 'When a learner is multilingual, a good practice is to:',
      options: [
        'Ban the home language',
        'Value the home language while teaching the new one',
        'Ignore language background',
        'Delay all speaking tasks',
      ],
      answer: 1,
    },
    {
      question: 'Inclusive education means:',
      options: [
        'Separate schools for learners with disabilities',
        'All learners participate with needed support',
        'Only advanced learners succeed',
        'One fixed teaching style',
      ],
      answer: 1,
    },
  ],
};

export interface BridgingStep {
  title: string;
  description: string;
  duration: string;
}

export const BRIDGING_STEPS_BY_PROFESSION: Record<string, BridgingStep[]> = {
  IT: [
    {
      title: 'Skills assessment test',
      description: 'Re-take the SkillBridge IT category test after practice. A higher score widens your matching options.',
      duration: '1–2 weeks of practice (demo)',
    },
    {
      title: 'Portfolio evidence review',
      description: 'Build a small portfolio of code, projects or work samples plus one professional reference to substitute for missing certificates.',
      duration: '2–4 weeks (demo)',
    },
    {
      title: 'Local tech onboarding course',
      description: 'A short course on tools, workflows and workplace norms commonly used by technology teams in your host country.',
      duration: '4–8 weeks (demo)',
    },
  ],
  Business: [
    {
      title: 'Skills assessment test',
      description: 'Re-take the SkillBridge Business category test after practice to demonstrate current knowledge.',
      duration: '1–2 weeks of practice (demo)',
    },
    {
      title: 'Evidence review (references & work samples)',
      description: 'Collect references from past employers and samples of reports, plans or analyses you have produced.',
      duration: '2–4 weeks (demo)',
    },
    {
      title: 'Bridging / re-certification step',
      description: 'A guided pathway to have your business or accounting qualification recognised locally, which may include coursework or exams.',
      duration: '2–6 months (demo)',
    },
  ],
  'Healthcare support': [
    {
      title: 'Skills assessment test',
      description: 'Re-take the SkillBridge Healthcare support test after practice on care standards and safety.',
      duration: '1–2 weeks of practice (demo)',
    },
    {
      title: 'Supervised practice evidence',
      description: 'Gather shift records, supervisor references and training certificates from previous care work as supporting evidence.',
      duration: '3–6 weeks (demo)',
    },
    {
      title: 'Re-certification pathway',
      description: 'A structured bridging step toward local care certification, often including supervised practice and a final assessment.',
      duration: '3–9 months (demo)',
    },
  ],
  Education: [
    {
      title: 'Skills assessment test',
      description: 'Re-take the SkillBridge Education category test after practice on teaching methods and classroom practice.',
      duration: '1–2 weeks of practice (demo)',
    },
    {
      title: 'Teaching portfolio & references',
      description: 'Compile lesson plans, learner feedback and references from schools where you have taught.',
      duration: '2–4 weeks (demo)',
    },
    {
      title: 'Classroom placement / re-certification step',
      description: 'A supervised classroom placement or local teaching-certification bridge that converts your experience into recognised practice.',
      duration: '2–6 months (demo)',
    },
  ],
};
