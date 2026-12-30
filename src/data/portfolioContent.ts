/**
 * Centralized editable content for Professor Apurva Katkar's portfolio.
 * Replace the bracketed placeholder text below with verified academic details
 * before publishing. No qualifications, subjects, or achievements are invented here.
 */

export type ExpertiseCategory =
  | 'Academic Interests'
  | 'Core Skills'
  | 'Specialization';

export interface ProfileFact {
  label: string;
  value: string;
}

export interface TeachingItem {
  index: string;
  title: string;
  level: string;
  description: string;
}

export interface ApproachItem {
  title: string;
  description: string;
  icon: 'compass' | 'users' | 'book';
}

export interface ExpertiseItem {
  id: string;
  title: string;
  category: ExpertiseCategory;
  note: string;
  description: string;
}

export const PORTFOLIO_CONTENT = {
  identity: {
    wordmark: 'Apurva Katkar',
    fullName: 'Professor Apurva Katkar',
    title: 'Professor',
    welcomeKicker: 'Welcome · Academic Portfolio',
    heroSummary:
      'Welcome to the academic portfolio of Professor Apurva Katkar. Add a concise welcome statement introducing academic focus, department affiliation, or teaching philosophy here.',
    profilePhoto: '/src/assets/images/professor_profile_portrait_1798642804620.jpg',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Teaching', href: '#teaching' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Contact', href: '#contact' },
  ],

  about: {
    sectionLabel: 'About',
    heading: 'Academic Introduction',
    lead: '[Insert a concise opening sentence summarizing academic role, department, and current focus.]',
    paragraphs: [
      '[Editable placeholder paragraph one: Share an overview of teaching background, scholarly interests, or institutional role. Keep the tone clear and concise for students, colleagues, and academic collaborators.]',
      '[Editable placeholder paragraph two: Outline ongoing academic initiatives, mentoring focus, or areas of contribution within the department or broader academic community.]',
    ],
    facts: [
      { label: 'Title', value: 'Professor' },
      { label: 'Department', value: '[Department Name]' },
      { label: 'Institution', value: '[Institution Name]' },
      { label: 'Academic Focus', value: '[Primary Area of Focus]' },
    ] satisfies ProfileFact[],
  },

  teaching: {
    sectionLabel: 'Teaching',
    heading: 'Teaching & Student-Focused Approach',
    description:
      'Editable space for teaching interests, academic subjects, and classroom methodology. Update each entry below with verified courses and instructional goals.',
    interestsHeading: 'Academic Subjects & Teaching Interests',
    subjects: [
      {
        index: '01',
        title: '[Subject or Course Title 1]',
        level: '[Program / Level Placeholder]',
        description:
          '[Brief summary of course objectives, foundational concepts covered, or teaching focus for this subject.]',
      },
      {
        index: '02',
        title: '[Subject or Course Title 2]',
        level: '[Program / Level Placeholder]',
        description:
          '[Brief summary of course objectives, practical applications, or learning outcomes for this subject.]',
      },
      {
        index: '03',
        title: '[Subject or Course Title 3]',
        level: '[Program / Level Placeholder]',
        description:
          '[Brief summary of course objectives, inquiry methods, or student projects associated with this subject.]',
      },
      {
        index: '04',
        title: '[Subject or Course Title 4]',
        level: '[Program / Level Placeholder]',
        description:
          '[Brief summary of elective topics, seminars, or advanced academic coursework to be added here.]',
      },
    ] satisfies TeachingItem[],
    approachHeading: 'Student-Focused Approach',
    approach: [
      {
        title: '[Teaching Pillar 1 — e.g., Clarity & Fundamentals]',
        description:
          '[Describe how lessons are structured to build strong foundational understanding and encourage active curiosity.]',
        icon: 'book',
      },
      {
        title: '[Teaching Pillar 2 — e.g., Mentorship & Support]',
        description:
          '[Describe how students are guided through academic questions, coursework, and independent learning.]',
        icon: 'users',
      },
      {
        title: '[Teaching Pillar 3 — e.g., Thoughtful Inquiry]',
        description:
          '[Describe how classroom discussions or applied exercises help connect concepts to meaningful outcomes.]',
        icon: 'compass',
      },
    ] satisfies ApproachItem[],
  },

  expertise: {
    sectionLabel: 'Expertise',
    heading: 'Skills, Academic Interests & Specialization',
    description:
      'Organize verified academic skills, areas of interest, and specializations using the editable entries below. Use the filter controls to browse by category.',
    items: [
      {
        id: 'interest-1',
        title: '[Academic Interest Area 1]',
        category: 'Academic Interests',
        note: '[Optional focus tag]',
        description:
          '[Editable description outlining this area of scholarly or academic interest.]',
      },
      {
        id: 'interest-2',
        title: '[Academic Interest Area 2]',
        category: 'Academic Interests',
        note: '[Optional focus tag]',
        description:
          '[Editable description outlining questions, topics, or themes explored in this area.]',
      },
      {
        id: 'skill-1',
        title: '[Academic or Professional Skill 1]',
        category: 'Core Skills',
        note: '[Optional context]',
        description:
          '[Editable description summarizing how this skill supports teaching, collaboration, or academic work.]',
      },
      {
        id: 'skill-2',
        title: '[Academic or Professional Skill 2]',
        category: 'Core Skills',
        note: '[Optional context]',
        description:
          '[Editable description summarizing methodology, communication, or instructional capabilities.]',
      },
      {
        id: 'spec-1',
        title: '[Area of Specialization 1]',
        category: 'Specialization',
        note: '[Primary focus placeholder]',
        description:
          '[Editable summary detailing this specific area of academic specialization.]',
      },
      {
        id: 'spec-2',
        title: '[Area of Specialization 2]',
        category: 'Specialization',
        note: '[Secondary focus placeholder]',
        description:
          '[Editable summary detailing additional specialized topics or domains.]',
      },
    ] satisfies ExpertiseItem[],
  },

  contact: {
    sectionLabel: 'Contact',
    heading: 'Academic Correspondence',
    description:
      'For academic inquiries, student guidance, or collaboration requests, please reach out using the placeholder details below once updated with verified information.',
    email: 'email@institution.edu',
    institution: '[Institution Name]',
    department: '[Department Name]',
    officeLocation: '[Campus / Building / Room Placeholder]',
    officeHours: '[Office Hours Placeholder]',
  },

  footer: {
    creditPrefix: 'Developed by',
    creditLinkText: 'Incubation Centre, DYPCOEI',
    creditUrl: 'https://dypcoeiincubationcentre.com/index.html',
  },
};
