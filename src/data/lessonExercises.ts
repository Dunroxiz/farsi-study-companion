import type { LessonExerciseGroup } from '../types'
import { CC_EXERCISES } from './exercisesCC'
import { F6_EXERCISES } from './exercisesF6'

export const ALL_LESSON_EXERCISES: Record<string, LessonExerciseGroup[]> = {
  ...CC_EXERCISES,
  ...F6_EXERCISES,
}
