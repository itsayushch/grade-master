import { CourseSchema } from './courses-data';

export type LetterGrade = 'S' | 'A' | 'B' | 'C' | 'D' | 'E' | 'U' | 'I' | 'I_OP' | 'I_BOTH';

export interface GradeInfo {
  grade: LetterGrade;
  points: number;
  label: string;
  color: string;
  bgLight: string;
  borderColor: string;
  description: string;
  isPassing: boolean;
}

export const GRADE_SCALE: Record<string, { minScore: number; points: number; label: string; color: string; bgLight: string; borderColor: string; description: string }> = {
  S: {
    minScore: 90,
    points: 10,
    label: 'Outstanding',
    color: 'text-emerald-500 dark:text-emerald-400',
    bgLight: 'bg-emerald-500/10 dark:bg-emerald-500/20',
    borderColor: 'border-emerald-500/40',
    description: 'Top tier performance (Grade Point 10)',
  },
  A: {
    minScore: 80,
    points: 9,
    label: 'Excellent',
    color: 'text-blue-500 dark:text-blue-400',
    bgLight: 'bg-blue-500/10 dark:bg-blue-500/20',
    borderColor: 'border-blue-500/40',
    description: 'Very strong mastery (Grade Point 9)',
  },
  B: {
    minScore: 70,
    points: 8,
    label: 'Very Good',
    color: 'text-cyan-500 dark:text-cyan-400',
    bgLight: 'bg-cyan-500/10 dark:bg-cyan-500/20',
    borderColor: 'border-cyan-500/40',
    description: 'Above average understanding (Grade Point 8)',
  },
  C: {
    minScore: 60,
    points: 7,
    label: 'Good',
    color: 'text-amber-500 dark:text-amber-400',
    bgLight: 'bg-amber-500/10 dark:bg-amber-500/20',
    borderColor: 'border-amber-500/40',
    description: 'Sound conceptual grounding (Grade Point 7)',
  },
  D: {
    minScore: 50,
    points: 6,
    label: 'Satisfactory',
    color: 'text-orange-500 dark:text-orange-400',
    bgLight: 'bg-orange-500/10 dark:bg-orange-500/20',
    borderColor: 'border-orange-500/40',
    description: 'Meets minimum standard (Grade Point 6)',
  },
  E: {
    minScore: 40,
    points: 4,
    label: 'Pass',
    color: 'text-yellow-600 dark:text-yellow-400',
    bgLight: 'bg-yellow-500/10 dark:bg-yellow-500/20',
    borderColor: 'border-yellow-500/40',
    description: 'Passed course credit requirements (Grade Point 4)',
  },
  U: {
    minScore: 0,
    points: 0,
    label: 'Fail / Repeat',
    color: 'text-rose-500 dark:text-rose-400',
    bgLight: 'bg-rose-500/10 dark:bg-rose-500/20',
    borderColor: 'border-rose-500/40',
    description: 'Score < 40 or unmet mandatory pass criteria (Grade Point 0)',
  },
};

export function determineGrade(
  totalScore: number,
  isEligible: boolean = true,
  eligibilityReason?: string
): GradeInfo {
  if (!isEligible) {
    if (eligibilityReason?.includes('I_OP')) {
      return {
        grade: 'I_OP',
        points: 0,
        label: 'Incomplete (OPPE)',
        color: 'text-amber-500',
        bgLight: 'bg-amber-500/10',
        borderColor: 'border-amber-500/40',
        description: 'Completed ET & passed T, but failed OPPE. Complete OPPE alone in next term.',
        isPassing: false,
      };
    }
    if (eligibilityReason?.includes('I_BOTH')) {
      return {
        grade: 'I_BOTH',
        points: 0,
        label: 'Incomplete (Both)',
        color: 'text-rose-500',
        bgLight: 'bg-rose-500/10',
        borderColor: 'border-rose-500/40',
        description: 'Failed OPPE and absent in ET. Redo ET and OPPE in next term.',
        isPassing: false,
      };
    }
  }

  if (totalScore >= 90) {
    return { ...GRADE_SCALE.S, grade: 'S', isPassing: true };
  } else if (totalScore >= 80) {
    return { ...GRADE_SCALE.A, grade: 'A', isPassing: true };
  } else if (totalScore >= 70) {
    return { ...GRADE_SCALE.B, grade: 'B', isPassing: true };
  } else if (totalScore >= 60) {
    return { ...GRADE_SCALE.C, grade: 'C', isPassing: true };
  } else if (totalScore >= 50) {
    return { ...GRADE_SCALE.D, grade: 'D', isPassing: true };
  } else if (totalScore >= 40) {
    return { ...GRADE_SCALE.E, grade: 'E', isPassing: true };
  } else {
    return { ...GRADE_SCALE.U, grade: 'U', isPassing: false };
  }
}

export interface PredictionResult {
  targetGrade: 'S' | 'A' | 'B' | 'C' | 'D' | 'E';
  targetCutoff: number;
  requiredEndTerm: number | null; // null if impossible (> 100) or already achieved (<= 0)
  status: 'achieved' | 'easy' | 'moderate' | 'hard' | 'extreme' | 'impossible';
  statusText: string;
  scenarios?: {
    quiz2Assumption: number;
    quiz2Label: string;
    requiredEndTerm: number | null;
    isPossible: boolean;
  }[];
}

/**
 * Computes the minimum End Term score needed to achieve a target grade given known scores.
 */
export function predictRequiredEndTerm(
  course: CourseSchema,
  knownScores: Record<string, number | undefined>,
  targetGrade: 'S' | 'A' | 'B' | 'C' | 'D' | 'E'
): PredictionResult {
  const cutoff = GRADE_SCALE[targetGrade].minScore;

  // Coerce all undefined known scores to 0 (they haven't been entered)
  const baseScores: Record<string, number> = {};
  for (const k of course.components) {
    if (k !== 'endTerm') baseScores[k] = knownScores[k] ?? 0;
  }

  // Function to solve for minimal integer F in [0, 100]
  const solveForF = (overrides: Record<string, number | undefined>): number | null => {
    const scores = { ...baseScores, ...overrides };
    // Test from 0 to 100
    for (let f = 0; f <= 100; f++) {
      const res = course.calculateScore({ ...scores, endTerm: f });
      if (res.total >= cutoff) {
        return f;
      }
    }
    return null; // Not reachable even with 100
  };

  const hasQuiz2 = course.components.includes('quiz2');
  const quiz2Given = knownScores.quiz2 !== undefined;

  let baseRequired: number | null;
  let scenarios: PredictionResult['scenarios'] | undefined;

  if (hasQuiz2 && !quiz2Given) {
    // Generate scenarios for Quiz 2:
    // 1. High (85)
    // 2. Moderate (65)
    // 3. Skip Quiz 2 (0)
    const q1 = baseScores['quiz1'] ?? 70;
    const s1 = solveForF({ quiz2: 85 });
    const s2 = solveForF({ quiz2: q1 });
    const s3 = solveForF({ quiz2: 0 });

    scenarios = [
      { quiz2Assumption: 85, quiz2Label: 'High Quiz 2 (85/100)', requiredEndTerm: s1, isPossible: s1 !== null },
      { quiz2Assumption: q1, quiz2Label: `Match Quiz 1 (${q1}/100)`, requiredEndTerm: s2, isPossible: s2 !== null },
      { quiz2Assumption: 0, quiz2Label: 'Skip Quiz 2 (0/100 - Formula 1 takes over)', requiredEndTerm: s3, isPossible: s3 !== null },
    ];

    // default base required uses matching Quiz 1 or moderate 70
    baseRequired = s2;
  } else {
    baseRequired = solveForF({});
  }

  // Determine feasibility status
  let status: PredictionResult['status'];
  let statusText: string;

  if (baseRequired === 0) {
    status = 'achieved';
    statusText = 'Already Secured! Current marks already meet or exceed this grade.';
  } else if (baseRequired === null) {
    status = 'impossible';
    statusText = 'Mathematically Unreachable even with 100/100 in remaining assessments.';
  } else if (baseRequired <= 45) {
    status = 'easy';
    statusText = `Comfortably Achievable — requires just ${baseRequired}/100 in End Term.`;
  } else if (baseRequired <= 70) {
    status = 'moderate';
    statusText = `Very Realistic — requires ${baseRequired}/100 in End Term.`;
  } else if (baseRequired <= 85) {
    status = 'hard';
    statusText = `Challenging — requires ${baseRequired}/100 in End Term. Solid prep needed.`;
  } else {
    status = 'extreme';
    statusText = `High Stakes — requires ${baseRequired}/100 in End Term. Near perfect performance required.`;
  }

  return {
    targetGrade,
    targetCutoff: cutoff,
    requiredEndTerm: baseRequired,
    status,
    statusText,
    scenarios,
  };
}
