export interface PathwayTerm {
  term: number;
  courses: string[];
  credits: number;
  notes?: string;
}

export interface AcademicPathway {
  id: string;
  title: string;
  duration: string;
  commitment: string;
  targetAudience: string;
  description: string;
  terms: PathwayTerm[];
  totalCredits: number;
}

export const ACADEMIC_PATHWAYS: AcademicPathway[] = [
  {
    id: 'aggressive-4',
    title: 'Aggressive Pathway (Fast-Track)',
    duration: '4 Terms (1 Year 4 Months)',
    commitment: '70+ Hours / Week (Full-time only)',
    targetAudience: 'Students dedicated exclusively to this program with strong programming/math foundation.',
    description:
      'The fastest route to complete both Diplomas (Programming & Data Science). Requires taking 4 courses per term simultaneously with high workload.',
    totalCredits: 52,
    terms: [
      {
        term: 1,
        courses: ['BDM (MS2001)', 'DBMS (CS2001)', 'PDSA (CS2002)', 'Java (CS2005)'],
        credits: 16,
        notes: 'High programming foundation intensity; establish database and algorithmic foundations.',
      },
      {
        term: 2,
        courses: ['MLF (CS2004)', 'MLT (CS2007)', 'MAD 1 Theory (CS2003)', 'BDM Project'],
        credits: 14,
        notes: 'Transition into machine learning algorithms while beginning full-stack app development.',
      },
      {
        term: 3,
        courses: ['MAD 1 Project', 'MAD 2 Theory (CS2006)', 'MLP (CS2008)', 'System Commands (SE2001)'],
        credits: 13,
        notes: 'Dual project deliverable period alongside Kaggle/MLP practical exams.',
      },
      {
        term: 4,
        courses: ['MAD 2 Project', 'MLP Project', 'Business Analytics (MS2002)', 'Tools in Data Science (SE2002)'],
        credits: 13,
        notes: 'Completion of remaining capstone projects, LLM systems, and analytics.',
      },
    ],
  },
  {
    id: 'comfortable-6',
    title: 'Comfortable Pathway (Recommended)',
    duration: '6 Terms (2 Years)',
    commitment: '35–45 Hours / Week',
    targetAudience: 'Working professionals, college students pursuing an on-campus degree concurrently.',
    description:
      'The balanced, officially recommended roadmap allowing deep learning without risk of burnout or failing course prerequisites.',
    totalCredits: 52,
    terms: [
      {
        term: 1,
        courses: ['BDM Theory (MS2001)', 'DBMS (CS2001)'],
        credits: 8,
        notes: 'Gentle introduction to data modeling and relational databases.',
      },
      {
        term: 2,
        courses: ['PDSA (CS2002)', 'Java (CS2005)'],
        credits: 8,
        notes: 'Intensive coding term focused on algorithmic problem solving.',
      },
      {
        term: 3,
        courses: ['MAD 1 Theory (CS2003)', 'MLF (CS2004)', 'BDM Project'],
        credits: 10,
        notes: 'First development project paired with foundational ML math.',
      },
      {
        term: 4,
        courses: ['MAD 1 Project', 'MAD 2 Theory (CS2006)', 'MLT (CS2007)'],
        credits: 10,
        notes: 'Full stack web project submission and advanced ML models.',
      },
      {
        term: 5,
        courses: ['MAD 2 Project', 'MLP Theory & Kaggle (CS2008)', 'System Commands (SE2001)'],
        credits: 9,
        notes: 'Linux tools and ML competitive programming.',
      },
      {
        term: 6,
        courses: ['MLP Project', 'Business Analytics (MS2002)', 'Tools in Data Science (SE2002)'],
        credits: 9,
        notes: 'Final capstone term; wrapping up both diplomas.',
      },
    ],
  },
  {
    id: 'relaxed-7',
    title: 'Very Comfortable Pathway (Paced)',
    duration: '7 Terms (2 Years 4 Months)',
    commitment: '25–35 Hours / Week',
    targetAudience: 'Learners new to coding or math who need ample time to master each topic systematically.',
    description:
      'Designed specifically so that heavy programming assignments and projects never overlap in the same term.',
    totalCredits: 52,
    terms: [
      {
        term: 1,
        courses: ['BDM Theory (MS2001)', 'DBMS (CS2001)'],
        credits: 8,
        notes: 'Strong conceptual database base without project pressure.',
      },
      {
        term: 2,
        courses: ['MAD 1 Theory (CS2003)', 'Java (CS2005)'],
        credits: 8,
        notes: 'Object-oriented programming and web foundations.',
      },
      {
        term: 3,
        courses: ['MAD 1 Project', 'BDM Project', 'PDSA (CS2002)'],
        credits: 8,
        notes: 'Dedicated project term with Python data structures.',
      },
      {
        term: 4,
        courses: ['MLF (CS2004)', 'MAD 2 Theory (CS2006)'],
        credits: 8,
        notes: 'Machine learning foundations and reactive web frameworks.',
      },
      {
        term: 5,
        courses: ['MLT (CS2007)', 'MAD 2 Project', 'System Commands (SE2001)'],
        credits: 9,
        notes: 'Intermediate ML techniques and Linux CLI mastery.',
      },
      {
        term: 6,
        courses: ['MLP (CS2008)', 'Business Analytics (MS2002)'],
        credits: 8,
        notes: 'Hands-on Kaggle assignments and executive analytics.',
      },
      {
        term: 7,
        courses: ['Tools in Data Science (SE2002)', 'MLP Project'],
        credits: 7,
        notes: 'Modern generative AI tooling and final diploma capstone.',
      },
    ],
  },
];
