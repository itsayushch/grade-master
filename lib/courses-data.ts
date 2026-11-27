export interface AssessmentComponent {
  id: string;
  label: string;
  shortLabel?: string;
  maxScore: number;
  weightDescription?: string;
  description?: string;
  category: 'assignment' | 'quiz' | 'exam' | 'project' | 'lab' | 'bonus';
}

export interface EligibilityRule {
  description: string;
  check: (scores: Record<string, number | undefined>) => {
    eligible: boolean;
    reason?: string;
    warning?: string;
  };
}

export interface FormulaBreakdownStep {
  label: string;
  expression: string;
  value: number;
  isWinning?: boolean;
}

export interface CourseSchema {
  id: string;
  code: string;
  name: string;
  degreeType: 'BS_DS' | 'BS_ES';
  level: 'Foundation' | 'Diploma_Prog' | 'Diploma_DS' | 'Diploma_ES' | 'Degree';
  credits: number;
  components: string[];
  calculateScore: (scores: Record<string, number | undefined>) => {
    total: number;
    baseScore: number;
    bonusAdded: number;
    breakdown: FormulaBreakdownStep[];
    winningFormulaName?: string;
  };
  eligibility?: EligibilityRule;
  officialFormulaText: string;
  notes?: string;
}

export const COMPONENTS: Record<string, AssessmentComponent> = {
  gaa: {
    id: 'gaa',
    label: 'Graded Assignments (GAA)',
    shortLabel: 'GAA',
    maxScore: 100,
    category: 'assignment',
    description: 'Average of the best weekly assignments (typically best 10 of 12 or best 5 of 7)',
  },
  gaa_sql: {
    id: 'gaa_sql',
    label: 'SQL Assignments (GAA2)',
    shortLabel: 'SQL (GAA2)',
    maxScore: 100,
    category: 'assignment',
    description: 'Database SQL Graded Assignments (3% weight in DBMS)',
  },
  gaa_prog: {
    id: 'gaa_prog',
    label: 'Programming Assignment (GAA3)',
    shortLabel: 'Prog (GAA3)',
    maxScore: 100,
    category: 'assignment',
    description: 'Python-DB Programming Graded Assignments (2% weight in DBMS)',
  },
  quiz1: {
    id: 'quiz1',
    label: 'Quiz 1',
    shortLabel: 'Qz 1',
    maxScore: 100,
    category: 'quiz',
    description: 'In-person center exam conducted around Week 4-5',
  },
  quiz2: {
    id: 'quiz2',
    label: 'Quiz 2',
    shortLabel: 'Qz 2',
    maxScore: 100,
    category: 'quiz',
    description: 'In-person center exam conducted around Week 8-9',
  },
  endTerm: {
    id: 'endTerm',
    label: 'End Term Exam (Final)',
    shortLabel: 'End Term (F)',
    maxScore: 100,
    category: 'exam',
    description: 'Comprehensive in-person center final examination',
  },
  oppe: {
    id: 'oppe',
    label: 'Online Proctored Programming Exam (OPPE)',
    shortLabel: 'OPPE',
    maxScore: 100,
    category: 'exam',
    description: 'Timed hands-on coding exam in proctored environment',
  },
  oppe1: {
    id: 'oppe1',
    label: 'OPPE 1',
    shortLabel: 'OPPE 1',
    maxScore: 100,
    category: 'exam',
    description: 'First Online Proctored Programming Exam',
  },
  oppe2: {
    id: 'oppe2',
    label: 'OPPE 2',
    shortLabel: 'OPPE 2',
    maxScore: 100,
    category: 'exam',
    description: 'Second Online Proctored Programming Exam',
  },
  pe1: {
    id: 'pe1',
    label: 'Programming Exam 1 (PE1)',
    shortLabel: 'PE1',
    maxScore: 100,
    category: 'exam',
    description: 'First Programming Exam (e.g. Python CS1002 / Java CS2005)',
  },
  pe2: {
    id: 'pe2',
    label: 'Programming Exam 2 (PE2)',
    shortLabel: 'PE2',
    maxScore: 100,
    category: 'exam',
    description: 'Second Programming Exam (e.g. Python CS1002 / Java CS2005)',
  },
  nppe1: {
    id: 'nppe1',
    label: 'NPPE 1',
    shortLabel: 'NPPE 1',
    maxScore: 100,
    category: 'exam',
    description: 'Non-Proctored Programming Evaluation 1',
  },
  nppe2: {
    id: 'nppe2',
    label: 'NPPE 2',
    shortLabel: 'NPPE 2',
    maxScore: 100,
    category: 'exam',
    description: 'Non-Proctored Programming Evaluation 2',
  },
  nppe: {
    id: 'nppe',
    label: 'NPPE Exam',
    shortLabel: 'NPPE',
    maxScore: 100,
    category: 'exam',
    description: 'Non-Proctored Programming Exam',
  },
  roe: {
    id: 'roe',
    label: 'Remote Online Exam (ROE)',
    shortLabel: 'ROE',
    maxScore: 100,
    category: 'exam',
    description: '45 mins open-internet online test (Tools in Data Science)',
  },
  project1: {
    id: 'project1',
    label: 'Project 1 (P1)',
    shortLabel: 'Project 1',
    maxScore: 100,
    category: 'project',
    description: 'First major project deliverable',
  },
  project2: {
    id: 'project2',
    label: 'Project 2 (P2)',
    shortLabel: 'Project 2',
    maxScore: 100,
    category: 'project',
    description: 'Second major project deliverable',
  },
  ka: {
    id: 'ka',
    label: 'Kaggle Assignments (KA)',
    shortLabel: 'Kaggle (KA)',
    maxScore: 100,
    category: 'assignment',
    description: 'Average of best 3 out of 4 Kaggle Competition Assignments',
  },
  gla: {
    id: 'gla',
    label: 'Graded Lab Assignments (GLA)',
    shortLabel: 'GLA',
    maxScore: 100,
    category: 'lab',
    description: 'Graded lab experiments and programming modules',
  },
  bpta: {
    id: 'bpta',
    label: 'Biweekly Programming Test Avg (BPTA)',
    shortLabel: 'BPTA',
    maxScore: 100,
    category: 'assignment',
    description: 'Average of bi-weekly programming tests (System Commands)',
  },
  gp1: {
    id: 'gp1',
    label: 'Group Project Milestone 1 (GP1)',
    shortLabel: 'GP 1',
    maxScore: 100,
    category: 'project',
    description: 'Group project milestones 1-3',
  },
  gp2: {
    id: 'gp2',
    label: 'Group Project Milestone 2 (GP2)',
    shortLabel: 'GP 2',
    maxScore: 100,
    category: 'project',
    description: 'Group project milestones 4-6',
  },
  pp: {
    id: 'pp',
    label: 'Project Presentation (PP)',
    shortLabel: 'Presentation',
    maxScore: 100,
    category: 'project',
    description: 'Viva and demonstration of completed project',
  },
  cp: {
    id: 'cp',
    label: 'Course Participation (CP)',
    shortLabel: 'Participation',
    maxScore: 100,
    category: 'assignment',
    description: 'Active discussion forum participation and community contribution',
  },
  viva: {
    id: 'viva',
    label: 'Viva Voce',
    shortLabel: 'Viva',
    maxScore: 100,
    category: 'exam',
    description: 'Oral evaluation by faculty / course team',
  },
  labExp: {
    id: 'labExp',
    label: 'Lab Experiments',
    shortLabel: 'Lab Exp',
    maxScore: 100,
    category: 'lab',
    description: 'Hands-on hardware or software lab evaluation',
  },
  inPersonDemo: {
    id: 'inPersonDemo',
    label: 'In-person Demonstration',
    shortLabel: 'Demo',
    maxScore: 100,
    category: 'lab',
    description: 'Center-based demonstration of laboratory setups',
  },
  bonus: {
    id: 'bonus',
    label: 'Bonus Marks',
    shortLabel: 'Bonus',
    maxScore: 5,
    category: 'bonus',
    description: 'Mock tests (>=40/100 gives 2 marks) + Discourse activity / badges (up to 3 marks). Added only if course is passed.',
  },
};

// Helper to calculate standard Foundation theory score
function calcStandardFoundationTheory(scores: Record<string, number | undefined>, hasGAA: boolean = false, gaaWeight: number = 0) {
  const gaa = scores.gaa ?? 0;
  const q1 = scores.quiz1 ?? 0;
  const q2 = scores.quiz2 ?? 0;
  const f = scores.endTerm ?? 0;
  const bonus = Math.min(5, scores.bonus ?? 0);

  const maxQ = Math.max(q1, q2);

  // Option 1: 0.6 * F + 0.3 * max(Q1, Q2)
  const opt1 = 0.6 * f + 0.3 * maxQ;
  // Option 2: 0.45 * F + 0.25 * Q1 + 0.3 * Q2
  const opt2 = 0.45 * f + 0.25 * q1 + 0.3 * q2;

  const bestOpt = Math.max(opt1, opt2);
  const base = hasGAA ? gaaWeight * gaa + bestOpt : bestOpt;
  const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

  const breakdown: FormulaBreakdownStep[] = [
    {
      label: 'Formula 1 (Single Quiz Focus)',
      expression: hasGAA
        ? `${gaaWeight}×${gaa} + 0.60×${f} + 0.30×max(${q1}, ${q2})`
        : `0.60×${f} + 0.30×max(${q1}, ${q2})`,
      value: Math.round((hasGAA ? gaaWeight * gaa + opt1 : opt1) * 100) / 100,
      isWinning: opt1 >= opt2,
    },
    {
      label: 'Formula 2 (Both Quizzes Weighted)',
      expression: hasGAA
        ? `${gaaWeight}×${gaa} + 0.45×${f} + 0.25×${q1} + 0.30×${q2}`
        : `0.45×${f} + 0.25×${q1} + 0.30×${q2}`,
      value: Math.round((hasGAA ? gaaWeight * gaa + opt2 : opt2) * 100) / 100,
      isWinning: opt2 > opt1,
    },
  ];

  if (bonus > 0) {
    breakdown.push({
      label: 'Bonus Applied (Pass Required)',
      expression: `+${bonus} (Capped at 100 max)`,
      value: bonus,
    });
  }

  return {
    total,
    baseScore: Math.round(base * 100) / 100,
    bonusAdded: bonus,
    breakdown,
    winningFormulaName: opt1 >= opt2 ? 'Formula 1 (Higher weight on Final & Best Quiz)' : 'Formula 2 (Both Quizzes active)',
  };
}

// Standard Diploma Theory (0.05 GAA + max(0.6F + 0.25 max(Q1, Q2), 0.4F + 0.25 Q1 + 0.3 Q2))
function calcDiplomaTheory(scores: Record<string, number | undefined>, gaaWeight: number = 0.05) {
  const gaa = scores.gaa ?? 0;
  const q1 = scores.quiz1 ?? 0;
  const q2 = scores.quiz2 ?? 0;
  const f = scores.endTerm ?? 0;
  const bonus = Math.min(5, scores.bonus ?? 0);

  const maxQ = Math.max(q1, q2);
  const opt1 = 0.6 * f + 0.25 * maxQ;
  const opt2 = 0.4 * f + 0.25 * q1 + 0.3 * q2;

  const bestOpt = Math.max(opt1, opt2);
  const base = gaaWeight * gaa + bestOpt;
  const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

  return {
    total,
    baseScore: Math.round(base * 100) / 100,
    bonusAdded: bonus,
    breakdown: [
      {
        label: 'Formula 1 (Best Quiz)',
        expression: `${gaaWeight}×${gaa} + 0.60×${f} + 0.25×max(${q1}, ${q2})`,
        value: Math.round((gaaWeight * gaa + opt1) * 100) / 100,
        isWinning: opt1 >= opt2,
      },
      {
        label: 'Formula 2 (Both Quizzes)',
        expression: `${gaaWeight}×${gaa} + 0.40×${f} + 0.25×${q1} + 0.30×${q2}`,
        value: Math.round((gaaWeight * gaa + opt2) * 100) / 100,
        isWinning: opt2 > opt1,
      },
      ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
    ],
    winningFormulaName: opt1 >= opt2 ? 'Formula 1 (Best Quiz)' : 'Formula 2 (Both Quizzes)',
  };
}

export const COURSES: CourseSchema[] = [
  // ==========================================
  // FOUNDATION LEVEL (BS in Data Science)
  // ==========================================
  {
    id: 'ma1001',
    code: 'MA1001',
    name: 'Mathematics for Data Science 1',
    degreeType: 'BS_DS',
    level: 'Foundation',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = max(0.60F + 0.30max(Qz1, Qz2), 0.45F + 0.25Qz1 + 0.30Qz2)',
    notes: 'Eligibility: Best 5 of first 7 weekly assignments >= 40/100 AND attendance in at least one quiz.',
    calculateScore: (scores) => calcStandardFoundationTheory(scores),
    eligibility: {
      description: 'GAA >= 40/100 (best 5 of first 7) AND attended at least 1 Quiz in-person.',
      check: (scores) => {
        const gaa = scores.gaa ?? 0;
        const q1 = scores.quiz1 ?? 0;
        const q2 = scores.quiz2 ?? 0;
        const attendedQuiz = q1 > 0 || q2 > 0;
        if (gaa < 40) return { eligible: false, reason: 'GAA is below the required 40/100 threshold for End Term eligibility.' };
        if (!attendedQuiz) return { eligible: false, reason: 'Attendance in at least one in-person Quiz (Quiz 1 or Quiz 2) is mandatory.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'hs1001',
    code: 'HS1001',
    name: 'English 1',
    degreeType: 'BS_DS',
    level: 'Foundation',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = max(0.60F + 0.30max(Qz1, Qz2), 0.45F + 0.25Qz1 + 0.30Qz2)',
    calculateScore: (scores) => calcStandardFoundationTheory(scores),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100 to write End Term.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend at least Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'cs1001',
    code: 'CS1001',
    name: 'Computational Thinking',
    degreeType: 'BS_DS',
    level: 'Foundation',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = max(0.60F + 0.30max(Qz1, Qz2), 0.45F + 0.25Qz1 + 0.30Qz2)',
    calculateScore: (scores) => calcStandardFoundationTheory(scores),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'ma1002',
    code: 'MA1002',
    name: 'Statistics for Data Science 1',
    degreeType: 'BS_DS',
    level: 'Foundation',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = max(0.60F + 0.30max(Qz1, Qz2), 0.45F + 0.25Qz1 + 0.30Qz2) + Bonus',
    calculateScore: (scores) => calcStandardFoundationTheory(scores),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'ma1003',
    code: 'MA1003',
    name: 'Mathematics for Data Science 2',
    degreeType: 'BS_DS',
    level: 'Foundation',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = max(0.60F + 0.30max(Qz1, Qz2), 0.45F + 0.25Qz1 + 0.30Qz2) + Bonus (capped to 100)',
    calculateScore: (scores) => calcStandardFoundationTheory(scores),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'hs1002',
    code: 'HS1002',
    name: 'English 2',
    degreeType: 'BS_DS',
    level: 'Foundation',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = max(0.60F + 0.30max(Qz1, Qz2), 0.45F + 0.25Qz1 + 0.30Qz2)',
    calculateScore: (scores) => calcStandardFoundationTheory(scores),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'cs1002',
    code: 'CS1002',
    name: 'Programming in Python',
    degreeType: 'BS_DS',
    level: 'Foundation',
    credits: 4,
    components: ['gaa', 'quiz1', 'pe1', 'pe2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.15Qz1 + 0.40F + 0.25max(PE1, PE2) + 0.20min(PE1, PE2) + Bonus',
    notes: 'Criteria to pass: Must score >= 40/100 in at least one OPPE (or >=35 for I_OP) and T >= 40.',
    calculateScore: (scores) => {
      const q1 = scores.quiz1 ?? 0;
      const f = scores.endTerm ?? 0;
      const pe1 = scores.pe1 ?? 0;
      const pe2 = scores.pe2 ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const maxPe = Math.max(pe1, pe2);
      const minPe = Math.min(pe1, pe2);
      const base = 0.15 * q1 + 0.40 * f + 0.25 * maxPe + 0.20 * minPe;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          {
            label: 'Quiz 1 (15%)',
            expression: `0.15 × ${q1}`,
            value: Math.round(0.15 * q1 * 100) / 100,
          },
          {
            label: 'End Term Final (40%)',
            expression: `0.40 × ${f}`,
            value: Math.round(0.40 * f * 100) / 100,
          },
          {
            label: 'Best OPPE (25%)',
            expression: `0.25 × ${maxPe}`,
            value: Math.round(0.25 * maxPe * 100) / 100,
          },
          {
            label: 'Lower OPPE (20%)',
            expression: `0.20 × ${minPe}`,
            value: Math.round(0.20 * minPe * 100) / 100,
          },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: 'Python Weighted Combined Formula',
      };
    },
    eligibility: {
      description: 'Must score >= 40/100 in at least one OPPE to pass the course.',
      check: (scores) => {
        const pe1 = scores.pe1 ?? 0;
        const pe2 = scores.pe2 ?? 0;
        const maxPe = Math.max(pe1, pe2);
        if (maxPe < 35) {
          return {
            eligible: false,
            reason: 'Score in both OPPE1 and OPPE2 is < 35. You must score >= 40 to pass (or >= 35 for I_OP condition).',
          };
        }
        if (maxPe < 40) {
          return {
            eligible: true,
            warning: 'Your OPPE score is between 35 and 39. If T >= 40, this leads to an I_OP grade (must repeat OPPE next term).',
          };
        }
        return { eligible: true };
      },
    },
  },
  {
    id: 'ma1004',
    code: 'MA1004',
    name: 'Statistics for Data Science 2',
    degreeType: 'BS_DS',
    level: 'Foundation',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = max(0.60F + 0.30max(Qz1, Qz2), 0.45F + 0.25Qz1 + 0.30Qz2) + Bonus',
    calculateScore: (scores) => calcStandardFoundationTheory(scores),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },

  // ==========================================
  // DIPLOMA IN DATA SCIENCE
  // ==========================================
  {
    id: 'cs2004',
    code: 'CS2004',
    name: 'Machine Learning Foundations (MLF)',
    degreeType: 'BS_DS',
    level: 'Diploma_DS',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = max(0.60F + 0.30max(Qz1, Qz2), 0.45F + 0.25Qz1 + 0.30Qz2) + Bonus',
    calculateScore: (scores) => calcStandardFoundationTheory(scores),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz in center.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'cs2007',
    code: 'CS2007',
    name: 'Machine Learning Techniques (MLT)',
    degreeType: 'BS_DS',
    level: 'Diploma_DS',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + max(0.60F + 0.25max(Qz1, Qz2), 0.40F + 0.25Qz1 + 0.30Qz2) + Bonus',
    calculateScore: (scores) => calcDiplomaTheory(scores, 0.05),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz in center.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'cs2008',
    code: 'CS2008',
    name: 'Machine Learning Practice (MLP)',
    degreeType: 'BS_DS',
    level: 'Diploma_DS',
    credits: 4,
    components: ['gaa', 'oppe1', 'oppe2', 'endTerm', 'ka', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + 0.40F + 0.20OPPE1 + 0.20OPPE2 + 0.15KA + Bonus',
    notes: 'Must score >= 40/100 in at least one OPPE to get final course grade.',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const f = scores.endTerm ?? 0;
      const op1 = scores.oppe1 ?? 0;
      const op2 = scores.oppe2 ?? 0;
      const ka = scores.ka ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const base = 0.05 * gaa + 0.40 * f + 0.20 * op1 + 0.20 * op2 + 0.15 * ka;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: Math.round(0.05 * gaa * 100) / 100 },
          { label: 'End Term Final (40%)', expression: `0.40 × ${f}`, value: Math.round(0.40 * f * 100) / 100 },
          { label: 'OPPE 1 (20%)', expression: `0.20 × ${op1}`, value: Math.round(0.20 * op1 * 100) / 100 },
          { label: 'OPPE 2 (20%)', expression: `0.20 × ${op2}`, value: Math.round(0.20 * op2 * 100) / 100 },
          { label: 'Kaggle Assignments (15%)', expression: `0.15 × ${ka}`, value: Math.round(0.15 * ka * 100) / 100 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: 'MLP Standard Evaluation',
      };
    },
    eligibility: {
      description: 'Must score at least 40/100 in one of the OPPEs (Programming Exams).',
      check: (scores) => {
        const op1 = scores.oppe1 ?? 0;
        const op2 = scores.oppe2 ?? 0;
        if (Math.max(op1, op2) < 40) {
          return { eligible: false, reason: 'You must score at least 40/100 in one of the OPPEs to be eligible for a passing grade.' };
        }
        return { eligible: true };
      },
    },
  },
  {
    id: 'ms2001',
    code: 'MS2001',
    name: 'Business Data Management (BDM)',
    degreeType: 'BS_DS',
    level: 'Diploma_DS',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + max(0.60F + 0.25max(Qz1, Qz2), 0.40F + 0.25Qz1 + 0.30Qz2) + Bonus',
    calculateScore: (scores) => calcDiplomaTheory(scores, 0.05),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'ms2002',
    code: 'MS2002',
    name: 'Business Analytics (BA)',
    degreeType: 'BS_DS',
    level: 'Diploma_DS',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + max(0.60F + 0.25max(Qz1, Qz2), 0.40F + 0.25Qz1 + 0.30Qz2) + Bonus',
    notes: 'Mandatory: End term exam score must be >= 10/40 (25%) AND T >= 40 to pass.',
    calculateScore: (scores) => calcDiplomaTheory(scores, 0.05),
    eligibility: {
      description: 'Must score >= 25% (10/40) in End Term Final and T >= 40.',
      check: (scores) => {
        const f = scores.endTerm ?? 0;
        if (f < 25) {
          return { eligible: false, reason: 'End Term score must be >= 25/100 (10/40 equivalent) to pass Business Analytics.' };
        }
        return { eligible: true };
      },
    },
  },
  {
    id: 'se2002',
    code: 'SE2002',
    name: 'Tools in Data Science (TDS)',
    degreeType: 'BS_DS',
    level: 'Diploma_DS',
    credits: 4,
    components: ['gaa', 'roe', 'project1', 'project2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.20GAA + 0.20ROE + 0.20P1 + 0.20P2 + 0.20F + Bonus',
    notes: 'No in-centre quizzes. Evaluated via GAA, ROE, Project 1 & 2, and in-person End Term.',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const roe = scores.roe ?? 0;
      const p1 = scores.project1 ?? 0;
      const p2 = scores.project2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const base = 0.20 * gaa + 0.20 * roe + 0.20 * p1 + 0.20 * p2 + 0.20 * f;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (20%)', expression: `0.20 × ${gaa}`, value: Math.round(0.20 * gaa * 100) / 100 },
          { label: 'ROE (20%)', expression: `0.20 × ${roe}`, value: Math.round(0.20 * roe * 100) / 100 },
          { label: 'Project 1 (20%)', expression: `0.20 × ${p1}`, value: Math.round(0.20 * p1 * 100) / 100 },
          { label: 'Project 2 (20%)', expression: `0.20 × ${p2}`, value: Math.round(0.20 * p2 * 100) / 100 },
          { label: 'End Term Final (20%)', expression: `0.20 × ${f}`, value: Math.round(0.20 * f * 100) / 100 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: 'TDS Equal 5-Way Split Formula',
      };
    },
    eligibility: {
      description: 'Average score in best 2 of first 4 GAs >= 40/100 to write End Term.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100 to write End Term.' };
        return { eligible: true };
      },
    },
  },

  // ==========================================
  // DIPLOMA IN PROGRAMMING
  // ==========================================
  {
    id: 'cs2002',
    code: 'CS2002',
    name: 'Programming Data Structures and Algorithms (PDSA)',
    degreeType: 'BS_DS',
    level: 'Diploma_Prog',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'oppe', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + 0.20OPPE + 0.45F + max(0.20max(Qz1, Qz2), 0.10Qz1 + 0.20Qz2) + Bonus',
    notes: 'Eligibility: Best 5 of first 7 weekly assessments >= 40/100 AND attendance in at least one quiz.',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const oppe = scores.oppe ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const qOpt1 = 0.20 * Math.max(q1, q2);
      const qOpt2 = 0.10 * q1 + 0.20 * q2;
      const bestQ = Math.max(qOpt1, qOpt2);

      const base = 0.05 * gaa + 0.20 * oppe + 0.45 * f + bestQ;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: Math.round(0.05 * gaa * 100) / 100 },
          { label: 'OPPE (20%)', expression: `0.20 × ${oppe}`, value: Math.round(0.20 * oppe * 100) / 100 },
          { label: 'End Term (45%)', expression: `0.45 × ${f}`, value: Math.round(0.45 * f * 100) / 100 },
          {
            label: 'Quiz Term (Max of Best Q or Both Q)',
            expression: qOpt1 >= qOpt2 ? `0.20 × max(${q1}, ${q2})` : `0.10×${q1} + 0.20×${q2}`,
            value: Math.round(bestQ * 100) / 100,
            isWinning: true,
          },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: qOpt1 >= qOpt2 ? 'Formula A (Single Best Quiz)' : 'Formula B (Both Quizzes)',
      };
    },
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'cs2001',
    code: 'CS2001',
    name: 'Database Management Systems (DBMS)',
    degreeType: 'BS_DS',
    level: 'Diploma_Prog',
    credits: 4,
    components: ['gaa_sql', 'gaa_prog', 'quiz1', 'quiz2', 'oppe', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.03GAA2 + 0.02GAA3 + 0.20OPPE + 0.45F + max(0.20max(Qz1, Qz2), 0.10Qz1 + 0.20Qz2)',
    notes: 'Criteria to pass: Must score >= 35 in OPPE AND Python-DB question must be correct.',
    calculateScore: (scores) => {
      const sql = scores.gaa_sql ?? 0;
      const prog = scores.gaa_prog ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const oppe = scores.oppe ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const qOpt1 = 0.20 * Math.max(q1, q2);
      const qOpt2 = 0.10 * q1 + 0.20 * q2;
      const bestQ = Math.max(qOpt1, qOpt2);

      const base = 0.03 * sql + 0.02 * prog + 0.20 * oppe + 0.45 * f + bestQ;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'SQL GAA2 (3%)', expression: `0.03 × ${sql}`, value: Math.round(0.03 * sql * 100) / 100 },
          { label: 'Prog GAA3 (2%)', expression: `0.02 × ${prog}`, value: Math.round(0.02 * prog * 100) / 100 },
          { label: 'OPPE (20%)', expression: `0.20 × ${oppe}`, value: Math.round(0.20 * oppe * 100) / 100 },
          { label: 'End Term (45%)', expression: `0.45 × ${f}`, value: Math.round(0.45 * f * 100) / 100 },
          {
            label: 'Quiz Term',
            expression: qOpt1 >= qOpt2 ? `0.20 × max(${q1}, ${q2})` : `0.10×${q1} + 0.20×${q2}`,
            value: Math.round(bestQ * 100) / 100,
            isWinning: true,
          },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: qOpt1 >= qOpt2 ? 'Single Best Quiz Formula' : 'Both Quizzes Formula',
      };
    },
    eligibility: {
      description: 'OPPE >= 35/100 and Python-DB question solved to get passing grade.',
      check: (scores) => {
        const op = scores.oppe ?? 0;
        if (op < 35) {
          return { eligible: false, reason: 'OPPE score is < 35. You must score >= 35 in OPPE to pass (otherwise leads to U or I_OP).' };
        }
        return { eligible: true };
      },
    },
  },
  {
    id: 'cs2003',
    code: 'CS2003',
    name: 'Application Development - 1 (MAD 1)',
    degreeType: 'BS_DS',
    level: 'Diploma_Prog',
    credits: 4,
    components: ['gla', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GLA + max(0.60F + 0.25max(Qz1, Qz2), 0.40F + 0.25Qz1 + 0.30Qz2) + Bonus',
    calculateScore: (scores) => {
      const gla = scores.gla ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const opt1 = 0.60 * f + 0.25 * Math.max(q1, q2);
      const opt2 = 0.40 * f + 0.25 * q1 + 0.30 * q2;
      const bestOpt = Math.max(opt1, opt2);
      const base = 0.05 * gla + bestOpt;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GLA Lab Assignments (5%)', expression: `0.05 × ${gla}`, value: Math.round(0.05 * gla * 100) / 100 },
          {
            label: 'Formula 1 (Single Quiz)',
            expression: `0.60×${f} + 0.25×max(${q1}, ${q2})`,
            value: Math.round(opt1 * 100) / 100,
            isWinning: opt1 >= opt2,
          },
          {
            label: 'Formula 2 (Both Quizzes)',
            expression: `0.40×${f} + 0.25×${q1} + 0.30×${q2}`,
            value: Math.round(opt2 * 100) / 100,
            isWinning: opt2 > opt1,
          },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: opt1 >= opt2 ? 'Formula 1 (Higher End Term Weight)' : 'Formula 2 (Balanced Quizzes)',
      };
    },
    eligibility: {
      description: 'GLA/Weekly assessments >= 40/100 AND attended at least 1 Quiz.',
      check: (scores) => {
        if ((scores.gla ?? 0) < 40) return { eligible: false, reason: 'Weekly assessments must average >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend at least one Quiz.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'cs2005',
    code: 'CS2005',
    name: 'Programming Concepts using Java',
    degreeType: 'BS_DS',
    level: 'Diploma_Prog',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'pe1', 'pe2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + 0.20max(PE1, PE2) + 0.45F + max(0.20max(Qz1, Qz2), 0.10Qz1 + 0.20Qz2) + 0.10min(PE1, PE2)',
    notes: 'Criteria to pass: Attending End Term AND at least one programming exam with score >= 30%.',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const pe1 = scores.pe1 ?? 0;
      const pe2 = scores.pe2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const maxPe = Math.max(pe1, pe2);
      const minPe = Math.min(pe1, pe2);
      const peBonus = 0.10 * minPe; // min PE acts as up to 10 bonus marks!

      const qOpt1 = 0.20 * Math.max(q1, q2);
      const qOpt2 = 0.10 * q1 + 0.20 * q2;
      const bestQ = Math.max(qOpt1, qOpt2);

      const base = 0.05 * gaa + 0.20 * maxPe + 0.45 * f + bestQ + peBonus;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus + peBonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: Math.round(0.05 * gaa * 100) / 100 },
          { label: 'Best PE (20%)', expression: `0.20 × ${maxPe}`, value: Math.round(0.20 * maxPe * 100) / 100 },
          { label: 'End Term (45%)', expression: `0.45 × ${f}`, value: Math.round(0.45 * f * 100) / 100 },
          {
            label: 'Quiz Term',
            expression: qOpt1 >= qOpt2 ? `0.20 × max(${q1}, ${q2})` : `0.10×${q1} + 0.20×${q2}`,
            value: Math.round(bestQ * 100) / 100,
            isWinning: true,
          },
          { label: 'PE Bonus (10% of Min PE)', expression: `0.10 × ${minPe}`, value: Math.round(peBonus * 100) / 100 },
          ...(bonus > 0 ? [{ label: 'General Course Bonus', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: 'Java Official Grading Formula',
      };
    },
    eligibility: {
      description: 'At least one programming exam (PE1 or PE2) with score >= 30%.',
      check: (scores) => {
        const pe1 = scores.pe1 ?? 0;
        const pe2 = scores.pe2 ?? 0;
        if (Math.max(pe1, pe2) < 30) {
          return { eligible: false, reason: 'Must score >= 30% in at least one programming exam to receive a passing grade.' };
        }
        return { eligible: true };
      },
    },
  },
  {
    id: 'se2001',
    code: 'SE2001',
    name: 'System Commands',
    degreeType: 'BS_DS',
    level: 'Diploma_Prog',
    credits: 3,
    components: ['gaa', 'quiz1', 'bpta', 'oppe', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + 0.25Qz1 + 0.30OPPE + 0.30F + 0.10BPTA + Bonus',
    notes: 'Eligibility for OPPE: Average of first 3 BPT >= 40/100.',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const bpta = scores.bpta ?? 0;
      const oppe = scores.oppe ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const base = 0.05 * gaa + 0.25 * q1 + 0.10 * bpta + 0.30 * oppe + 0.30 * f;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: Math.round(0.05 * gaa * 100) / 100 },
          { label: 'Quiz 1 (25%)', expression: `0.25 × ${q1}`, value: Math.round(0.25 * q1 * 100) / 100 },
          { label: 'BPTA Biweekly Tests (10%)', expression: `0.10 × ${bpta}`, value: Math.round(0.10 * bpta * 100) / 100 },
          { label: 'OPPE (30%)', expression: `0.30 × ${oppe}`, value: Math.round(0.30 * oppe * 100) / 100 },
          { label: 'End Term (30%)', expression: `0.30 × ${f}`, value: Math.round(0.30 * f * 100) / 100 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: 'System Commands Formula',
      };
    },
    eligibility: {
      description: 'Average of first three BPT >= 40/100 for OPPE eligibility.',
      check: (scores) => {
        if ((scores.bpta ?? 0) < 40) return { eligible: false, reason: 'BPT average must be >= 40/100 for OPPE eligibility.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'cs2006',
    code: 'CS2006',
    name: 'Application Development - 2 (MAD 2)',
    degreeType: 'BS_DS',
    level: 'Diploma_Prog',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + max(0.60F + 0.25max(Qz1, Qz2), 0.40F + 0.25Qz1 + 0.30Qz2) + Bonus',
    calculateScore: (scores) => calcDiplomaTheory(scores, 0.05),
    eligibility: {
      description: 'GAA >= 40/100 AND attended at least 1 Quiz in center.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },
  {
    id: 'da2001',
    code: 'DA2001',
    name: 'Introduction to Deep Learning and Generative AI',
    degreeType: 'BS_DS',
    level: 'Diploma_DS',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'nppe1', 'nppe2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.10GAA + 0.20Qz1 + 0.20Qz2 + 0.25F + 0.10NPPE1 + 0.15NPPE2 + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const np1 = scores.nppe1 ?? 0;
      const np2 = scores.nppe2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);

      const base = 0.10 * gaa + 0.20 * q1 + 0.20 * q2 + 0.25 * f + 0.10 * np1 + 0.15 * np2;
      const total = Math.min(100, Math.round((base + bonus) * 100) / 100);

      return {
        total,
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (10%)', expression: `0.10 × ${gaa}`, value: Math.round(0.10 * gaa * 100) / 100 },
          { label: 'Quiz 1 (20%)', expression: `0.20 × ${q1}`, value: Math.round(0.20 * q1 * 100) / 100 },
          { label: 'Quiz 2 (20%)', expression: `0.20 × ${q2}`, value: Math.round(0.20 * q2 * 100) / 100 },
          { label: 'End Term (25%)', expression: `0.25 × ${f}`, value: Math.round(0.25 * f * 100) / 100 },
          { label: 'NPPE 1 (10%)', expression: `0.10 × ${np1}`, value: Math.round(0.10 * np1 * 100) / 100 },
          { label: 'NPPE 2 (15%)', expression: `0.15 × ${np2}`, value: Math.round(0.15 * np2 * 100) / 100 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: 'GenAI Weighted Formula',
      };
    },
    eligibility: {
      description: 'Average of first 5 weekly assessments >= 40/100 AND attended at least 1 Quiz in center.',
      check: (scores) => {
        if ((scores.gaa ?? 0) < 40) return { eligible: false, reason: 'GAA must be >= 40/100.' };
        if ((scores.quiz1 ?? 0) === 0 && (scores.quiz2 ?? 0) === 0) return { eligible: false, reason: 'Must attend Quiz 1 or Quiz 2.' };
        return { eligible: true };
      },
    },
  },

  // ==========================================
  // DEGREE LEVEL COURSES (Key Highlights)
  // ==========================================
  {
    id: 'cs3002',
    code: 'CS3002',
    name: 'Software Testing',
    degreeType: 'BS_DS',
    level: 'Degree',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.10GAA + 0.40F + 0.25Qz1 + 0.25Qz2 + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const base = 0.10 * gaa + 0.40 * f + 0.25 * q1 + 0.25 * q2;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (10%)', expression: `0.10 × ${gaa}`, value: 0.10 * gaa },
          { label: 'End Term (40%)', expression: `0.40 × ${f}`, value: 0.40 * f },
          { label: 'Quiz 1 (25%)', expression: `0.25 × ${q1}`, value: 0.25 * q1 },
          { label: 'Quiz 2 (25%)', expression: `0.25 × ${q2}`, value: 0.25 * q2 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: 'Degree Standard Evaluation',
      };
    },
  },
  {
    id: 'cs3001',
    code: 'CS3001',
    name: 'Software Engineering',
    degreeType: 'BS_DS',
    level: 'Degree',
    credits: 4,
    components: ['gaa', 'quiz2', 'gp1', 'gp2', 'pp', 'cp', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + 0.20Qz2 + 0.40F + 0.10GP1 + 0.10GP2 + 0.10PP + 0.05CP + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const gp1 = scores.gp1 ?? 0;
      const gp2 = scores.gp2 ?? 0;
      const pp = scores.pp ?? 0;
      const cp = scores.cp ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const base = 0.05 * gaa + 0.20 * q2 + 0.40 * f + 0.10 * gp1 + 0.10 * gp2 + 0.10 * pp + 0.05 * cp;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: 0.05 * gaa },
          { label: 'Quiz 2 (20%)', expression: `0.20 × ${q2}`, value: 0.20 * q2 },
          { label: 'End Term (40%)', expression: `0.40 × ${f}`, value: 0.40 * f },
          { label: 'Group Project 1 (10%)', expression: `0.10 × ${gp1}`, value: 0.10 * gp1 },
          { label: 'Group Project 2 (10%)', expression: `0.10 × ${gp2}`, value: 0.10 * gp2 },
          { label: 'Project Presentation (10%)', expression: `0.10 × ${pp}`, value: 0.10 * pp },
          { label: 'Course Participation (5%)', expression: `0.05 × ${cp}`, value: 0.05 * cp },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
        winningFormulaName: 'Software Engineering Project-Driven Scheme',
      };
    },
  },
  {
    id: 'cs3004',
    code: 'CS3004',
    name: 'Deep Learning',
    degreeType: 'BS_DS',
    level: 'Degree',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + 0.25Qz1 + 0.25Qz2 + 0.45F + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const base = 0.05 * gaa + 0.25 * q1 + 0.25 * q2 + 0.45 * f;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: 0.05 * gaa },
          { label: 'Quiz 1 (25%)', expression: `0.25 × ${q1}`, value: 0.25 * q1 },
          { label: 'Quiz 2 (25%)', expression: `0.25 × ${q2}`, value: 0.25 * q2 },
          { label: 'End Term (45%)', expression: `0.45 × ${f}`, value: 0.45 * f },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
      };
    },
  },
  {
    id: 'da5004',
    code: 'DA5004',
    name: 'Large Language Models (LLM)',
    degreeType: 'BS_DS',
    level: 'Degree',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + 0.35F + 0.30Qz1 + 0.30Qz2 + Bonus (5 marks)',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const base = 0.05 * gaa + 0.35 * f + 0.30 * q1 + 0.30 * q2;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: 0.05 * gaa },
          { label: 'Quiz 1 (30%)', expression: `0.30 × ${q1}`, value: 0.30 * q1 },
          { label: 'Quiz 2 (30%)', expression: `0.30 × ${q2}`, value: 0.30 * q2 },
          { label: 'End Term (35%)', expression: `0.35 × ${f}`, value: 0.35 * f },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
      };
    },
  },
  {
    id: 'cs3005',
    code: 'CS3005',
    name: 'Programming in C',
    degreeType: 'BS_DS',
    level: 'Degree',
    credits: 4,
    components: ['gaa', 'quiz1', 'oppe1', 'oppe2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.10GAA + 0.20Qz1 + 0.20OPPE1 + 0.20OPPE2 + 0.30F + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const op1 = scores.oppe1 ?? 0;
      const op2 = scores.oppe2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const base = 0.10 * gaa + 0.20 * q1 + 0.20 * op1 + 0.20 * op2 + 0.30 * f;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (10%)', expression: `0.10 × ${gaa}`, value: 0.10 * gaa },
          { label: 'Quiz 1 (20%)', expression: `0.20 × ${q1}`, value: 0.20 * q1 },
          { label: 'OPPE 1 (20%)', expression: `0.20 × ${op1}`, value: 0.20 * op1 },
          { label: 'OPPE 2 (20%)', expression: `0.20 × ${op2}`, value: 0.20 * op2 },
          { label: 'End Term (30%)', expression: `0.30 × ${f}`, value: 0.30 * f },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
      };
    },
  },

  // ==========================================
  // ELECTRONIC SYSTEMS (BS in Electronic Systems)
  // ==========================================
  {
    id: 'ee2105',
    code: 'EE2105',
    name: 'Electronic Testing and Measurement',
    degreeType: 'BS_ES',
    level: 'Diploma_ES',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.10GAA + max(0.60F + 0.20max(Qz1, Qz2), 0.50F + 0.20Qz1 + 0.20Qz2) + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const opt1 = 0.60 * f + 0.20 * Math.max(q1, q2);
      const opt2 = 0.50 * f + 0.20 * q1 + 0.20 * q2;
      const best = Math.max(opt1, opt2);
      const base = 0.10 * gaa + best;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (10%)', expression: `0.10 × ${gaa}`, value: 0.10 * gaa },
          { label: 'Formula 1', expression: `0.60×${f} + 0.20×max(${q1}, ${q2})`, value: opt1, isWinning: opt1 >= opt2 },
          { label: 'Formula 2', expression: `0.50×${f} + 0.20×${q1} + 0.20×${q2}`, value: opt2, isWinning: opt2 > opt1 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
      };
    },
  },
  {
    id: 'ee4103',
    code: 'EE4103',
    name: 'Communication Systems',
    degreeType: 'BS_ES',
    level: 'Degree',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.10GAA + max(0.60F + 0.20max(Qz1, Qz2), 0.40F + 0.20Qz1 + 0.30Qz2) + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const opt1 = 0.60 * f + 0.20 * Math.max(q1, q2);
      const opt2 = 0.40 * f + 0.20 * q1 + 0.30 * q2;
      const best = Math.max(opt1, opt2);
      const base = 0.10 * gaa + best;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (10%)', expression: `0.10 × ${gaa}`, value: 0.10 * gaa },
          { label: 'Formula 1', expression: `0.60×${f} + 0.20×max(${q1}, ${q2})`, value: opt1, isWinning: opt1 >= opt2 },
          { label: 'Formula 2', expression: `0.40×${f} + 0.20×${q1} + 0.30×${q2}`, value: opt2, isWinning: opt2 > opt1 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
      };
    },
  },
  {
    id: 'ee2103',
    code: 'EE2103',
    name: 'Digital System Design (DSD)',
    degreeType: 'BS_ES',
    level: 'Diploma_ES',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + max(0.60F + 0.25max(Qz1, Qz2), 0.50F + 0.20Qz1 + 0.25Qz2) + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const opt1 = 0.60 * f + 0.25 * Math.max(q1, q2);
      const opt2 = 0.50 * f + 0.20 * q1 + 0.25 * q2;
      const best = Math.max(opt1, opt2);
      const base = 0.05 * gaa + best;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: 0.05 * gaa },
          { label: 'Formula 1', expression: `0.60×${f} + 0.25×max(${q1}, ${q2})`, value: opt1, isWinning: opt1 >= opt2 },
          { label: 'Formula 2', expression: `0.50×${f} + 0.20×${q1} + 0.25×${q2}`, value: opt2, isWinning: opt2 > opt1 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
      };
    },
  },
  {
    id: 'ee2106',
    code: 'EE2106',
    name: 'Computer Organization',
    degreeType: 'BS_ES',
    level: 'Degree',
    credits: 4,
    components: ['gaa', 'quiz1', 'quiz2', 'endTerm', 'bonus'],
    officialFormulaText: 'T = 0.05GAA + max(0.60F + 0.25max(Qz1, Qz2), 0.50F + 0.20Qz1 + 0.25Qz2) + Bonus',
    calculateScore: (scores) => {
      const gaa = scores.gaa ?? 0;
      const q1 = scores.quiz1 ?? 0;
      const q2 = scores.quiz2 ?? 0;
      const f = scores.endTerm ?? 0;
      const bonus = Math.min(5, scores.bonus ?? 0);
      const opt1 = 0.60 * f + 0.25 * Math.max(q1, q2);
      const opt2 = 0.50 * f + 0.20 * q1 + 0.25 * q2;
      const best = Math.max(opt1, opt2);
      const base = 0.05 * gaa + best;
      return {
        total: Math.min(100, Math.round((base + bonus) * 100) / 100),
        baseScore: Math.round(base * 100) / 100,
        bonusAdded: bonus,
        breakdown: [
          { label: 'GAA (5%)', expression: `0.05 × ${gaa}`, value: 0.05 * gaa },
          { label: 'Formula 1', expression: `0.60×${f} + 0.25×max(${q1}, ${q2})`, value: opt1, isWinning: opt1 >= opt2 },
          { label: 'Formula 2', expression: `0.50×${f} + 0.20×${q1} + 0.25×${q2}`, value: opt2, isWinning: opt2 > opt1 },
          ...(bonus > 0 ? [{ label: 'Bonus Marks', expression: `+${bonus}`, value: bonus }] : []),
        ],
      };
    },
  },
];
