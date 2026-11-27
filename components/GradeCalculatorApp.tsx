'use client';

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { COURSES, CourseSchema, COMPONENTS, AssessmentComponent } from '@/lib/courses-data';
import { GRADE_SCALE, predictRequiredEndTerm } from '@/lib/grading-engine';
import confetti from 'canvas-confetti';

import { Button, buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

import {
  GraduationCap,
  Cpu,
  BookOpen,
  Search,
  ChevronDown,
  Check,
  RotateCcw,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  ExternalLink,
  Sun,
  Moon,
  X,
  Sparkles,
  Award,
  Zap,
  PenTool,
  ClipboardList,
  FlaskConical,
  FileCode2,
  ShieldCheck,
  ArrowDown,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Types & Constants
// ─────────────────────────────────────────────────────────────────────────────
type DegreeType = 'BS_DS' | 'BS_ES';
type LevelKey = string;
type TargetGrade = 'S' | 'A' | 'B' | 'C' | 'D' | 'E';

const GRADE_STYLE: Record<
  string,
  {
    label: string;
    min: number;
    badgeClass: string;
    textClass: string;
    ringClass: string;
  }
> = {
  S: {
    label: 'Outstanding',
    min: 90,
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    ringClass: 'ring-emerald-500/30 bg-emerald-500/10',
  },
  A: {
    label: 'Excellent',
    min: 80,
    badgeClass: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
    textClass: 'text-blue-600 dark:text-blue-400',
    ringClass: 'ring-blue-500/30 bg-blue-500/10',
  },
  B: {
    label: 'Very Good',
    min: 70,
    badgeClass: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    textClass: 'text-cyan-600 dark:text-cyan-400',
    ringClass: 'ring-cyan-500/30 bg-cyan-500/10',
  },
  C: {
    label: 'Good',
    min: 60,
    badgeClass: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    textClass: 'text-amber-600 dark:text-amber-400',
    ringClass: 'ring-amber-500/30 bg-amber-500/10',
  },
  D: {
    label: 'Satisfactory',
    min: 50,
    badgeClass: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30',
    textClass: 'text-orange-600 dark:text-orange-400',
    ringClass: 'ring-orange-500/30 bg-orange-500/10',
  },
  E: {
    label: 'Pass',
    min: 40,
    badgeClass: 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-300 border-yellow-500/30',
    textClass: 'text-yellow-600 dark:text-yellow-400',
    ringClass: 'ring-yellow-500/30 bg-yellow-500/10',
  },
  U: {
    label: 'Fail / Repeat',
    min: 0,
    badgeClass: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    textClass: 'text-rose-600 dark:text-rose-400',
    ringClass: 'ring-rose-500/30 bg-rose-500/10',
  },
};

const LEVEL_OPTIONS: Record<DegreeType, { key: string; label: string; short: string }[]> = {
  BS_DS: [
    { key: 'Foundation', label: 'Foundation', short: 'Foundation' },
    { key: 'Diploma_Prog', label: 'Diploma in Programming', short: 'Diploma Prog' },
    { key: 'Diploma_DS', label: 'Diploma in Data Science', short: 'Diploma DS' },
    { key: 'Degree', label: 'BSc / Degree Level', short: 'Degree' },
  ],
  BS_ES: [
    { key: 'Foundation', label: 'Foundation', short: 'Foundation' },
    { key: 'Diploma_ES', label: 'Diploma Level', short: 'Diploma' },
    { key: 'Degree', label: 'Degree Level', short: 'Degree' },
  ],
};

function gradeFromScore(s: number): string {
  if (s >= 90) return 'S';
  if (s >= 80) return 'A';
  if (s >= 70) return 'B';
  if (s >= 60) return 'C';
  if (s >= 50) return 'D';
  if (s >= 40) return 'E';
  return 'U';
}

// ─────────────────────────────────────────────────────────────────────────────
// Subject Combobox (Popover-style Dropdown)
// ─────────────────────────────────────────────────────────────────────────────
function SubjectCombobox({
  courses,
  selected,
  onSelect,
}: {
  courses: CourseSchema[];
  selected: CourseSchema;
  onSelect: (c: CourseSchema) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      c => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
    );
  }, [courses, query]);

  return (
    <div ref={ref} className="relative flex-1 min-w-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen(v => !v)}
        className="w-full h-10 px-3 rounded-md border bg-background hover:bg-accent/50 transition-colors flex items-center justify-between gap-2 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <BookOpen className="w-4 h-4 text-primary shrink-0" />
          <Badge variant="secondary" className="font-mono text-[10px] px-1.5 py-0 shrink-0">
            {selected.code}
          </Badge>
          <span className="text-sm font-medium truncate">{selected.name}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline text-[11px] font-mono text-muted-foreground">
            {selected.credits} cr
          </span>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>

      {open && (
        <div className="absolute z-50 left-0 right-0 mt-1.5 rounded-lg border bg-popover text-popover-foreground shadow-lg overflow-hidden">
          <div className="p-2 border-b">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search subject or code..."
                className="pl-8 h-8 text-xs"
              />
            </div>
          </div>
          <div className="max-h-64 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <p className="py-5 text-center text-xs text-muted-foreground">
                No courses found
              </p>
            ) : (
              filtered.map(c => {
                const isSel = c.id === selected.id;
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => {
                      onSelect(c);
                      setOpen(false);
                      setQuery('');
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-left text-xs transition-colors cursor-pointer ${
                      isSel
                        ? 'bg-accent text-accent-foreground font-semibold'
                        : 'hover:bg-accent/50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[10px] text-muted-foreground w-14 shrink-0">
                        {c.code}
                      </span>
                      <span className="truncate">{c.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] text-muted-foreground">{c.credits} cr</span>
                      {isSel && <Check className="w-3.5 h-3.5 text-primary" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function getComponentIcon(category: AssessmentComponent['category'], isEndTerm: boolean) {
  if (isEndTerm) return { Icon: Award, color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/25' };
  switch (category) {
    case 'bonus':
      return { Icon: Zap, color: 'text-amber-500 bg-amber-500/10 border-amber-500/25' };
    case 'quiz':
      return { Icon: PenTool, color: 'text-sky-500 bg-sky-500/10 border-sky-500/25' };
    case 'exam':
      return { Icon: FileCode2, color: 'text-violet-500 bg-violet-500/10 border-violet-500/25' };
    case 'lab':
      return { Icon: FlaskConical, color: 'text-teal-500 bg-teal-500/10 border-teal-500/25' };
    default:
      return { Icon: ClipboardList, color: 'text-primary bg-primary/10 border-primary/20' };
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Compact Score Card (2-column friendly)
// ─────────────────────────────────────────────────────────────────────────────
function ScoreCard({
  comp,
  value,
  onChange,
  isEndTerm,
}: {
  comp: AssessmentComponent;
  value: number | undefined;
  onChange: (v: number | undefined) => void;
  isEndTerm: boolean;
}) {
  const isPredict = isEndTerm && value === undefined;
  const { Icon, color } = getComponentIcon(comp.category, isEndTerm);
  const pct = value !== undefined ? Math.round((value / comp.maxScore) * 100) : null;

  return (
    <Card
      className={`transition-all ${
        isPredict
          ? 'border-emerald-500/40 bg-emerald-500/[0.03]'
          : value !== undefined
          ? 'border-border/80 bg-card'
          : 'bg-card/60'
      }`}
    >
      <CardContent className="p-3.5 space-y-3">
        {/* Top Row: Icon + Label + Badges */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${color}`}
            >
              <Icon className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-semibold truncate">{comp.label}</span>
            {comp.description && (
              <Tooltip>
                <TooltipTrigger
                  type="button"
                  className="text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
                  aria-label={`Info about ${comp.label}`}
                >
                  <Info className="w-3.5 h-3.5" />
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs text-xs">
                  {comp.description}
                </TooltipContent>
              </Tooltip>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {isPredict && (
              <Badge
                variant="outline"
                className="text-[10px] h-5 px-1.5 border-emerald-500/30 text-emerald-500 bg-emerald-500/10"
              >
                Predict
              </Badge>
            )}
            {comp.category === 'bonus' && (
              <Badge
                variant="outline"
                className="text-[10px] h-5 px-1.5 border-amber-500/30 text-amber-500 bg-amber-500/10"
              >
                Bonus
              </Badge>
            )}
            {value !== undefined && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-5 w-5 text-muted-foreground hover:text-foreground"
                onClick={() => onChange(undefined)}
                aria-label={`Clear ${comp.label}`}
              >
                <X className="w-3 h-3" />
              </Button>
            )}
          </div>
        </div>

        {/* Integrated Score Input Pill */}
        <div className="flex items-center justify-between gap-2 rounded-lg border bg-muted/40 px-3 py-1.5 focus-within:ring-2 focus-within:ring-ring/50 focus-within:border-primary/50 transition-all">
          <input
            type="number"
            min={0}
            max={comp.maxScore}
            step={0.5}
            value={value !== undefined ? value : ''}
            placeholder={isPredict ? 'Auto' : '0'}
            onChange={e => {
              if (e.target.value === '') {
                onChange(undefined);
                return;
              }
              const n = parseFloat(e.target.value);
              if (!isNaN(n)) onChange(Math.min(comp.maxScore, Math.max(0, n)));
            }}
            className={`w-full bg-transparent font-mono tabular-nums text-2xl font-bold tracking-tight focus:outline-none ${
              value === undefined
                ? isPredict
                  ? 'placeholder:text-emerald-500/40 text-emerald-400'
                  : 'placeholder:text-muted-foreground/35 text-foreground'
                : 'text-foreground'
            }`}
          />
          <div className="flex items-center gap-2 shrink-0">
            {pct !== null && (
              <span className="font-mono text-[10px] font-medium px-1.5 py-0.5 rounded bg-background/80 text-muted-foreground border">
                {pct}%
              </span>
            )}
            <span className="font-mono text-xs font-medium text-muted-foreground">
              / {comp.maxScore}
            </span>
          </div>
        </div>

        {/* Slider */}
        <div className="pt-0.5">
          <Slider
            min={0}
            max={comp.maxScore}
            step={0.5}
            value={[value ?? 0]}
            onValueChange={next => {
              const v = Array.isArray(next) ? next[0] : next;
              onChange(v);
            }}
            aria-label={`${comp.label} slider`}
          />
        </div>
      </CardContent>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Sticky Results / Predictor Panel
// ─────────────────────────────────────────────────────────────────────────────
function ResultsPanel({
  course,
  scores,
  hasEndTerm,
  targetGrade,
  setTargetGrade,
}: {
  course: CourseSchema;
  scores: Record<string, number | undefined>;
  hasEndTerm: boolean;
  targetGrade: TargetGrade;
  setTargetGrade: (g: TargetGrade) => void;
}) {
  const resolved = useMemo(() => {
    const r: Record<string, number | undefined> = {};
    course.components.forEach(cid => {
      r[cid] = scores[cid] ?? 0;
    });
    return r;
  }, [course, scores]);

  const calc = useMemo(() => course.calculateScore(resolved), [course, resolved]);
  const grade = gradeFromScore(calc.total);
  const gradeStyle = GRADE_STYLE[grade];
  const eligResult = course.eligibility ? course.eligibility.check(resolved) : { eligible: true };

  const prevGradeRef = useRef<string | null>(null);
  useEffect(() => {
    if (hasEndTerm && grade !== prevGradeRef.current && (grade === 'S' || grade === 'A')) {
      confetti({ particleCount: 70, spread: 65, origin: { y: 0.6 } });
    }
    prevGradeRef.current = grade;
  }, [grade, hasEndTerm]);

  const predScores = useMemo(() => {
    const r: Record<string, number | undefined> = {};
    course.components.forEach(cid => {
      r[cid] = cid === 'endTerm' ? undefined : scores[cid] ?? 0;
    });
    return r;
  }, [course, scores]);

  const allPredictions = useMemo(() => {
    const grades: TargetGrade[] = ['S', 'A', 'B', 'C', 'D', 'E'];
    return grades.map(g => ({
      grade: g,
      result: predictRequiredEndTerm(course, predScores, g),
    }));
  }, [course, predScores]);

  const prediction =
    allPredictions.find(p => p.grade === targetGrade)?.result ?? allPredictions[0].result;

  const anyScoreEntered = course.components
    .filter(c => c !== 'endTerm')
    .some(c => scores[c] !== undefined);

  // 1. Empty state
  if (!hasEndTerm && !anyScoreEntered) {
    return (
      <div className="py-10 text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-muted mx-auto flex items-center justify-center text-muted-foreground">
          <TrendingUp className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-semibold">Results Pending</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-[240px] mx-auto leading-relaxed">
            Enter your scores on the left to predict your required End Term score or calculate your final grade.
          </p>
        </div>
      </div>
    );
  }

  // 2. Predict Mode
  if (!hasEndTerm) {
    const req = prediction.requiredEndTerm;

    return (
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Target Grade & Needed End Term
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              Cutoff ≥ {GRADE_STYLE[targetGrade].min}
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {allPredictions.map(({ grade: g, result }) => {
              const st = GRADE_STYLE[g];
              const active = targetGrade === g;
              const r = result.requiredEndTerm;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setTargetGrade(g)}
                  className={`py-2 px-1 rounded-lg border text-center transition-all cursor-pointer ${
                    active
                      ? `border-primary bg-primary/10 ring-1 ring-primary/30 ${st.textClass}`
                      : 'hover:bg-muted text-muted-foreground'
                  }`}
                >
                  <div className="text-sm font-black leading-none">{g}</div>
                  <div className="text-[10px] font-mono mt-1 font-semibold">
                    {r === null ? (
                      <span className="text-rose-500">✕</span>
                    ) : r === 0 ? (
                      <span className="text-emerald-500">✓</span>
                    ) : (
                      <span>{r}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {req === null ? (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertTitle>Unreachable</AlertTitle>
            <AlertDescription className="text-xs">
              Grade {targetGrade} is not possible even with 100/100 in End Term.
            </AlertDescription>
          </Alert>
        ) : req === 0 ? (
          <Alert>
            <Sparkles className="h-4 w-4 text-emerald-500" />
            <AlertTitle>Already Secured!</AlertTitle>
            <AlertDescription className="text-xs">
              Your current marks already achieve Grade {targetGrade}.
            </AlertDescription>
          </Alert>
        ) : (
          <div className="rounded-xl border bg-muted/30 p-5 text-center space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Minimum End Term Needed
            </p>
            <div className="flex items-baseline justify-center gap-1">
              <span className="font-mono text-5xl font-black tracking-tight">{req}</span>
              <span className="font-mono text-sm text-muted-foreground">/ 100</span>
            </div>
            <Progress value={Math.min(100, req)} className="h-2" />
            {prediction.statusText && (
              <Badge
                variant="secondary"
                className="mt-1 whitespace-normal h-auto py-1 px-3 text-center leading-snug max-w-full"
              >
                {prediction.statusText}
              </Badge>
            )}
          </div>
        )}

        {prediction.scenarios && prediction.scenarios.length > 0 && (
          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs h-8">Quiz 2 Scenario</TableHead>
                  <TableHead className="text-xs h-8 text-right">Need in End Term</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prediction.scenarios.map((s, i) => (
                  <TableRow key={i}>
                    <TableCell className="text-xs py-2">{s.quiz2Label}</TableCell>
                    <TableCell className="text-right font-mono text-xs font-bold py-2">
                      {s.requiredEndTerm !== null ? (
                        `${s.requiredEndTerm}/100`
                      ) : (
                        <span className="text-rose-500">Impossible</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    );
  }

  // 3. Result Mode
  return (
    <div className="space-y-4">
      <div className="rounded-xl border bg-muted/30 p-5 text-center space-y-2">
        <div
          className={`w-16 h-16 rounded-2xl ring-1 mx-auto flex items-center justify-center text-3xl font-black ${gradeStyle.ringClass} ${gradeStyle.textClass}`}
        >
          {grade}
        </div>
        <div className="font-mono text-2xl font-extrabold">
          {calc.total.toFixed(1)}
          <span className="text-xs font-normal text-muted-foreground"> / 100</span>
        </div>
        <p className={`text-xs font-semibold ${gradeStyle.textClass}`}>
          {gradeStyle.label} · {GRADE_SCALE[grade]?.points ?? 0} Grade Points
        </p>
        {calc.bonusAdded > 0 && (
          <Badge variant="outline" className="text-[10px]">
            +{calc.bonusAdded} bonus applied
          </Badge>
        )}
        <Progress value={Math.min(100, calc.total)} className="h-2 mt-2" />
      </div>

      {eligResult.eligible ? (
        <Alert>
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <AlertTitle className="text-xs">Eligible</AlertTitle>
          <AlertDescription className="text-xs">
            Eligible for final course grade.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertTitle className="text-xs">Not Eligible</AlertTitle>
          <AlertDescription className="text-xs">{eligResult.reason}</AlertDescription>
        </Alert>
      )}

      {eligResult.warning && (
        <Alert>
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <AlertTitle className="text-xs">Warning</AlertTitle>
          <AlertDescription className="text-xs">{eligResult.warning}</AlertDescription>
        </Alert>
      )}

      <div className="rounded-lg border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs h-8">Breakdown</TableHead>
              <TableHead className="text-xs h-8 text-right">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {calc.breakdown.map((s, i) => (
              <TableRow key={i} className={s.isWinning ? 'bg-primary/[0.04]' : undefined}>
                <TableCell className="text-xs py-2">
                  <div className="flex items-center gap-1.5">
                    <span>{s.label}</span>
                    {s.isWinning && <Badge className="text-[9px] h-4 px-1">Best</Badge>}
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono text-xs font-semibold py-2">
                  {s.value.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="bg-muted/50 font-bold">
              <TableCell className="text-xs py-2.5">Total (T)</TableCell>
              <TableCell className={`text-right font-mono text-sm py-2.5 ${gradeStyle.textClass}`}>
                {calc.total.toFixed(2)}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────────────────────
function readSavedState(): {
  course?: CourseSchema;
  scores?: Record<string, number | undefined>;
  targetGrade?: TargetGrade;
} {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem('grademaster-state-v1');
    if (!raw) return {};
    const parsed = JSON.parse(raw) as {
      courseId?: string;
      scores?: Record<string, number | undefined>;
      targetGrade?: TargetGrade;
    };
    const course = parsed.courseId ? COURSES.find(c => c.id === parsed.courseId) : undefined;
    return { course, scores: parsed.scores, targetGrade: parsed.targetGrade };
  } catch {
    return {};
  }
}

export default function GradeCalculatorApp() {
  const [initialSaved] = useState(readSavedState);
  const defaultCourse =
    initialSaved.course ??
    COURSES.find(c => c.degreeType === 'BS_DS' && c.level === 'Foundation') ??
    COURSES[0];

  const [isDark, setIsDark] = useState(true);
  const [degreeType, setDegreeType] = useState<DegreeType>(defaultCourse.degreeType);
  const [levelKey, setLevelKey] = useState<LevelKey>(defaultCourse.level);
  const [scores, setScores] = useState<Record<string, number | undefined>>(
    () => initialSaved.scores ?? {}
  );
  const [targetGrade, setTargetGrade] = useState<TargetGrade>(
    initialSaved.targetGrade ?? 'S'
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const levelOptions = LEVEL_OPTIONS[degreeType];
  const coursesForLevel = useMemo(
    () => COURSES.filter(c => c.degreeType === degreeType && c.level === levelKey),
    [degreeType, levelKey]
  );

  const [selectedCourse, setSelectedCourse] = useState<CourseSchema>(defaultCourse);

  // Persist course & scores
  useEffect(() => {
    try {
      localStorage.setItem(
        'grademaster-state-v1',
        JSON.stringify({ courseId: selectedCourse.id, scores, targetGrade })
      );
    } catch {
      // ignore storage errors
    }
  }, [selectedCourse.id, scores, targetGrade]);

  const initScores = useCallback((c: CourseSchema) => {
    const init: Record<string, number | undefined> = {};
    c.components.forEach(cid => {
      init[cid] = undefined;
    });
    setScores(init);
  }, []);

  const handleCourseChange = useCallback(
    (c: CourseSchema) => {
      setSelectedCourse(c);
      initScores(c);
    },
    [initScores]
  );

  const handleLevelChange = useCallback(
    (key: LevelKey) => {
      setLevelKey(key);
      const first = COURSES.find(c => c.degreeType === degreeType && c.level === key);
      if (first) handleCourseChange(first);
    },
    [degreeType, handleCourseChange]
  );

  const handleDegreeChange = useCallback(
    (d: DegreeType) => {
      setDegreeType(d);
      const firstLevel = LEVEL_OPTIONS[d][0].key;
      setLevelKey(firstLevel);
      const first = COURSES.find(c => c.degreeType === d && c.level === firstLevel);
      if (first) handleCourseChange(first);
    },
    [handleCourseChange]
  );

  const setScore = (id: string, v: number | undefined) =>
    setScores(prev => ({ ...prev, [id]: v }));
  const reset = () => initScores(selectedCourse);

  const hasEndTerm = scores['endTerm'] !== undefined;
  const resolvedForGrade = useMemo(() => {
    const r: Record<string, number | undefined> = {};
    selectedCourse.components.forEach(cid => {
      r[cid] = scores[cid] ?? 0;
    });
    return r;
  }, [selectedCourse, scores]);

  const resolvedCalc = useMemo(
    () => selectedCourse.calculateScore(resolvedForGrade),
    [selectedCourse, resolvedForGrade]
  );
  const activeGrade = hasEndTerm ? gradeFromScore(resolvedCalc.total) : '';
  const enteredCount = selectedCourse.components.filter(cid => scores[cid] !== undefined).length;
  const anyNonEndTermEntered = selectedCourse.components
    .filter(c => c !== 'endTerm')
    .some(c => scores[c] !== undefined);

  const mobilePrediction = useMemo(() => {
    const predScores: Record<string, number | undefined> = {};
    selectedCourse.components.forEach(cid => {
      predScores[cid] = cid === 'endTerm' ? undefined : scores[cid] ?? 0;
    });
    return predictRequiredEndTerm(selectedCourse, predScores, targetGrade);
  }, [selectedCourse, scores, targetGrade]);

  const resultsRef = useRef<HTMLDivElement>(null);
  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip">
      {/* ── TOP HEADER ── */}
      <header className="sticky top-0 z-40 h-14 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-full flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-black text-xs shrink-0">
              BS
            </div>
            <span className="font-bold text-sm sm:text-base tracking-tight truncate">
              GradeMaster
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href="https://docs.google.com/document/u/2/d/e/2PACX-1vT_FeqnTq0Br4sUaN7OYAmj1B9MwjchyTEed1Bh5FkZvi5NyIMeAvvkuttostVsJBPjZcs3SjjEfiho/pub"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: 'secondary',
                size: 'sm',
                className: 'gap-1.5 text-xs h-8 px-2.5 sm:px-3',
              })}
            >
              <span className="sm:hidden">Doc</span>
              <span className="hidden sm:inline">Grading Doc</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={() => setIsDark(d => !d)}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-7 space-y-4 sm:space-y-5">
        {/* ── COMPACT COURSE SELECTOR BAR ── */}
        <Card className="overflow-visible relative z-30">
          <CardContent className="p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-center gap-2.5 sm:gap-3">
              {/* Degree Tabs */}
              <Tabs
                value={degreeType}
                onValueChange={v => handleDegreeChange(v as DegreeType)}
                className="w-full sm:w-auto shrink-0"
              >
                <TabsList className="grid w-full grid-cols-2 sm:inline-flex sm:w-auto">
                  <TabsTrigger value="BS_DS" className="text-xs gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Data Science</span>
                  </TabsTrigger>
                  <TabsTrigger value="BS_ES" className="text-xs gap-1.5">
                    <Cpu className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Electronic Systems</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              {/* Level Pills */}
              <div
                className={`grid ${
                  levelOptions.length === 4 ? 'grid-cols-2' : 'grid-cols-3'
                } sm:flex sm:flex-wrap gap-1.5 w-full sm:w-auto shrink-0`}
              >
                {levelOptions.map(lvl => (
                  <Button
                    key={lvl.key}
                    type="button"
                    size="sm"
                    variant={lvl.key === levelKey ? 'default' : 'outline'}
                    onClick={() => handleLevelChange(lvl.key)}
                    className="h-8 px-2.5 text-xs truncate"
                  >
                    {lvl.short}
                  </Button>
                ))}
              </div>

              {/* Subject Combobox */}
              <SubjectCombobox
                courses={coursesForLevel}
                selected={selectedCourse}
                onSelect={handleCourseChange}
              />
            </div>

            {/* Formula Strip */}
            <div className="rounded-md bg-muted/50 border px-3 py-2 flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-muted-foreground shrink-0 mt-0.5" />
              <code className="font-mono text-[11px] text-muted-foreground break-words leading-relaxed">
                {selectedCourse.officialFormulaText}
              </code>
            </div>
          </CardContent>
        </Card>

        {/* ── SIDE-BY-SIDE WORKSPACE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT: 2-Column Score Cards */}
          <div className="lg:col-span-7 space-y-4">
            <Card>
              <CardHeader className="pb-3 flex flex-row items-start justify-between gap-2 space-y-0">
                <div className="min-w-0">
                  <CardTitle className="text-base">Enter Your Scores</CardTitle>
                  <CardDescription className="text-xs truncate">
                    {selectedCourse.name} · {selectedCourse.credits} Credits
                  </CardDescription>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Badge variant="outline" className="font-mono text-[11px]">
                    {enteredCount}/{selectedCourse.components.length}
                  </Badge>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={reset}
                    disabled={enteredCount === 0}
                    className="h-7 px-2 text-xs gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedCourse.components.map(cid => {
                    const comp: AssessmentComponent = COMPONENTS[cid] ?? {
                      id: cid,
                      label: cid,
                      maxScore: 100,
                      category: 'assignment',
                    };
                    return (
                      <ScoreCard
                        key={cid}
                        comp={comp}
                        value={scores[cid]}
                        onChange={v => setScore(cid, v)}
                        isEndTerm={cid === 'endTerm'}
                      />
                    );
                  })}
                </div>

                {!hasEndTerm && (
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription className="text-xs">
                      <strong>Predict Mode:</strong> Leave End Term blank and pick a target grade on the right to see the minimum End Term score you need.
                    </AlertDescription>
                  </Alert>
                )}

                {selectedCourse.eligibility && (
                  <Alert>
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    <AlertDescription className="text-xs">
                      <strong>Eligibility Rule:</strong> {selectedCourse.eligibility.description}
                    </AlertDescription>
                  </Alert>
                )}

                {selectedCourse.notes && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4 text-amber-500" />
                    <AlertDescription className="text-xs">{selectedCourse.notes}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>

          {/* RIGHT: Sticky Live Results / Predictor */}
          <div ref={resultsRef} className="lg:col-span-5 lg:sticky lg:top-20 space-y-4 scroll-mt-16">
            <Card>
              <CardHeader className="pb-3 flex flex-row items-center justify-between gap-2 space-y-0">
                <CardTitle className="text-base">
                  {hasEndTerm ? 'Final Grade' : 'Target Predictor'}
                </CardTitle>
                <Badge variant={hasEndTerm ? 'default' : 'secondary'} className="text-[10px] shrink-0">
                  {hasEndTerm ? 'Result Mode' : 'Predict Mode'}
                </Badge>
              </CardHeader>
              <CardContent>
                <ResultsPanel
                  course={selectedCourse}
                  scores={scores}
                  hasEndTerm={hasEndTerm}
                  targetGrade={targetGrade}
                  setTargetGrade={setTargetGrade}
                />
              </CardContent>
            </Card>

            {/* Compact Grade Scale */}
            <Card>
              <CardContent className="p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  Grade Scale
                </p>
                <div className="grid grid-cols-7 gap-1.5">
                  {Object.entries(GRADE_STYLE).map(([g, st]) => {
                    const isHighlighted =
                      activeGrade === g || (!hasEndTerm && targetGrade === g);
                    return (
                      <div
                        key={g}
                        className={`rounded-md border py-1.5 text-center transition-colors ${
                          isHighlighted
                            ? 'border-primary bg-primary/10'
                            : 'bg-muted/30'
                        }`}
                      >
                        <div className={`text-xs font-black ${st.textClass}`}>{g}</div>
                        <div className="text-[9px] font-mono text-muted-foreground">
                          ≥{st.min}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        {/* Footer */}
        <footer className="pt-4 pb-16 lg:pb-6 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            Built by <span className="font-semibold text-foreground">Ayush Chowdhury</span> · Based on official IITM BS Grading Document
          </p>
          <a
            href="https://docs.google.com/document/u/2/d/e/2PACX-1vT_FeqnTq0Br4sUaN7OYAmj1B9MwjchyTEed1Bh5FkZvi5NyIMeAvvkuttostVsJBPjZcs3SjjEfiho/pub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            Verify Official Rules <ExternalLink className="w-3 h-3" />
          </a>
        </footer>
      </main>

      {/* Sticky Mobile Live Summary Bar */}
      {(hasEndTerm || anyNonEndTermEntered) && (
        <div className="lg:hidden fixed bottom-3 inset-x-3 z-40">
          <div className="rounded-xl border bg-background/95 backdrop-blur-md shadow-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
            {hasEndTerm ? (
              <div className="flex items-center gap-2.5 min-w-0">
                <Badge
                  variant="outline"
                  className={`font-black text-sm px-2 py-0.5 ${GRADE_STYLE[activeGrade]?.badgeClass ?? ''}`}
                >
                  {activeGrade}
                </Badge>
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">
                    Total: <span className="font-mono">{resolvedCalc.total.toFixed(1)}/100</span>
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate">
                    {GRADE_STYLE[activeGrade]?.label}
                  </p>
                </div>
              </div>
            ) : (
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  For Grade {targetGrade}
                </p>
                <p className="text-xs font-bold truncate">
                  {mobilePrediction.requiredEndTerm === null ? (
                    <span className="text-rose-500">Unreachable</span>
                  ) : mobilePrediction.requiredEndTerm === 0 ? (
                    <span className="text-emerald-500">Already Secured!</span>
                  ) : (
                    <span>
                      Need{' '}
                      <span className="font-mono text-primary">
                        {mobilePrediction.requiredEndTerm}/100
                      </span>{' '}
                      in End Term
                    </span>
                  )}
                </p>
              </div>
            )}

            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={scrollToResults}
              className="h-8 px-2.5 text-xs gap-1 shrink-0"
            >
              Details <ArrowDown className="w-3 h-3" />
            </Button>
          </div>
        </div>
      )}

    </div>
  );
}
