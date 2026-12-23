import type { LessonExerciseGroup } from '../types'
import { CC_EXERCISES } from './exercisesCC'
import { F6_EXERCISES } from './exercisesF6'
import coupletsData from './couplets.json'
import type { CoupletPage } from '../types'

export interface ExtraMockExam {
  id: 'mock2' | 'mock3' | 'mock4'
  badge: string
  titleEn: string
  titleUr: string
  descEn: string
  sections: LessonExerciseGroup[]
}

const COUPLETS = coupletsData as CoupletPage[]

// Build 12 deterministic couplet MCQs across pages 1–8 for Mock Exam 4
const coupletWordsPool = COUPLETS.flatMap((p) =>
  p.couplets.flatMap((c) =>
    c.words.map((w) => ({
      fa: w.fa,
      en: w.en,
      ur: w.ur,
      pageNum: c.origPage || p.pageNum,
      poemLabel: p.shortLabel || `Poem ${p.pageNum}`,
      coupletNum: c.num,
    }))
  )
)

const pickedCoupletWords = [0, 7, 15, 24, 35, 48, 60, 75, 90, 108, 125, 145]
  .filter((i) => i < coupletWordsPool.length)
  .map((i) => coupletWordsPool[i])

const COUPLET_MCQ_GROUP: LessonExerciseGroup = {
  id: 'm4-couplets',
  letter: 'اشعار',
  titleEn: 'Couplets Word-by-Word Meanings (12 MCQs)',
  titleUr: 'نصاب کے اشعار کے لفظی معانی',
  kind: 'mcq',
  mcqItems: pickedCoupletWords.map((w, idx) => {
    const distractors = coupletWordsPool
      .filter((x) => x.fa !== w.fa && x.en !== w.en)
      .slice(idx * 5 + 3, idx * 5 + 6)
    const opts = [w.en, ...distractors.map((d) => d.en)].sort()
    return {
      id: String(idx + 1),
      prompt: `معنی «${w.fa}» چیست؟ (${w.poemLabel}، شعر ${w.coupletNum})`,
      answer: w.en,
      options: opts,
      en: `${w.fa} = ${w.en}`,
      ur: `${w.fa} = ${w.ur}`,
    }
  }),
}

const COUPLET_WRITTEN_GROUP: LessonExerciseGroup = {
  id: 'm4-couplets-tr',
  letter: 'ترجمه اشعار',
  titleEn: 'Translate 4 Key Couplets (EN or UR)',
  titleUr: '۴ اہم اشعار کا مفہوم لکھیں',
  kind: 'written',
  writtenItems: [0, 1, 2, 3]
    .filter((pi) => COUPLETS[pi]?.couplets?.length)
    .map((pi, idx) => {
      const c = COUPLETS[pi].couplets[0]
      return {
        id: String(idx + 1),
        prompt: c.lines.join('  /  '),
        promptSub: COUPLETS[pi].titleEn,
        modelFa: c.idiomaticUr,
        modelEn: c.idiomaticEn,
        placeholder: 'Write the English or Urdu meaning of this couplet...',
        rtl: false,
      }
    }),
}

export const EXTRA_MOCK_EXAMS: ExtraMockExam[] = [
  {
    id: 'mock2',
    badge: 'Mock 2',
    titleEn: 'Chaar Choob Exam (Units 1–2)',
    titleUr: 'ماک امتحان ۲ — چارچوب (فصل ۱ و ۲)',
    descEn: 'Built from Lessons 1–7 exercises: بودن، داشتن، demonstratives, attached pronouns, prepositions, dates/time, and family tree.',
    sections: [
      ...CC_EXERCISES['cc1-l1'].slice(0, 3),
      CC_EXERCISES['cc1-l2'][1],
      CC_EXERCISES['cc1-l3'][0],
      CC_EXERCISES['cc1-l3'][1],
      CC_EXERCISES['cc1-l4'][0],
      CC_EXERCISES['cc1-l4'][1],
      CC_EXERCISES['cc1-l4'][2],
      CC_EXERCISES['cc1-l4'][3],
      CC_EXERCISES['cc1-l5'][0],
      CC_EXERCISES['cc1-l5'][1],
      CC_EXERCISES['cc1-l6'][1],
      CC_EXERCISES['cc2-l7'][0],
      CC_EXERCISES['cc2-l7'][1],
      CC_EXERCISES['cc2-l7'][3],
    ],
  },
  {
    id: 'mock3',
    badge: 'Mock 3',
    titleEn: 'Farsi 6 Exam (Lessons 8–14)',
    titleUr: 'ماک امتحان ۳ — فارسی ۶ (اسباق ۸ تا ۱۴)',
    descEn: 'Built from Farsi 6 تمرین sections: numbers 1–20, ordinals, Gregorian months, ماضی مطلق, singular/plural, and question words.',
    sections: [
      ...F6_EXERCISES['f6-l8'],
      ...F6_EXERCISES['f6-l9'],
      ...F6_EXERCISES['f6-l10'],
      ...F6_EXERCISES['f6-l11'],
      ...F6_EXERCISES['f6-l13'],
      ...F6_EXERCISES['f6-l14'],
    ],
  },
  {
    id: 'mock4',
    badge: 'Mock 4',
    titleEn: 'Full Final Simulation (+ Couplets)',
    titleUr: 'ماک امتحان ۴ — مکمل نصاب + اشعار',
    descEn: 'Comprehensive final test combining Chaar Choob 1–2, Farsi 6 past tense & plurals, plus 12 couplet MCQs & 4 couplet translations.',
    sections: [
      COUPLET_MCQ_GROUP,
      COUPLET_WRITTEN_GROUP,
      CC_EXERCISES['cc1-l1'][1],
      CC_EXERCISES['cc1-l2'][0],
      CC_EXERCISES['cc1-l3'][0],
      CC_EXERCISES['cc1-l4'][0],
      CC_EXERCISES['cc1-l4'][2],
      CC_EXERCISES['cc1-l5'][2],
      CC_EXERCISES['cc1-l6'][0],
      CC_EXERCISES['cc2-l7'][1],
      F6_EXERCISES['f6-l11'][1],
      F6_EXERCISES['f6-l11'][2],
      F6_EXERCISES['f6-l13'][1],
      F6_EXERCISES['f6-l14'][0],
    ],
  },
]
