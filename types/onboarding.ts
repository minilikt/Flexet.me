export interface OnboardingData {
  preferredName: string;
  gender: 'man' | 'woman';
  goal: 'lose_weight' | 'keep_fit' | 'get_stronger' | 'gain_muscle_mass';
  age: number;
  heightValue: number;
  heightUnit: 'cm' | 'ft';
  weightValue: number;
  weightUnit: 'kg' | 'lb';
  goalWeight: number;
  sleepHours: number;
  waterIntake: 'coffee_tea' | 'less_than_2' | 'glasses_2_6' | 'glasses_7_10' | 'more_than_10';
  trainingLevel: 'introductory' | 'beginner' | 'intermediate' | 'medium' | 'advanced';
  preferences: 'gym_based' | 'home_workouts' | 'outdoor_activities' | 'mixed' | 'undecided';
  workoutDays: string[];
}

export interface OnboardingStep {
  id: number;
  title: string;
  component: string;
}

export interface BMIResult {
  value: number;
  category: 'underweight' | 'normal' | 'overweight' | 'obese';
  description: string;
}

export const ONBOARDING_STEPS: OnboardingStep[] = [
  { id: 1, title: 'Preferred Name', component: 'PreferredName' },
  { id: 2, title: 'Choose gender', component: 'Gender' },
  { id: 3, title: 'Choose main goal', component: 'Goal' },
  { id: 4, title: 'Age', component: 'Age' },
  { id: 5, title: 'Select height', component: 'Height' },
  { id: 6, title: 'Select weight', component: 'Weight' },
  { id: 7, title: 'Select goal weight', component: 'GoalWeight' },
  { id: 8, title: 'How much sleep do you get?', component: 'Sleep' },
  { id: 9, title: 'Water intake', component: 'WaterIntake' },
  { id: 10, title: 'Training level', component: 'TrainingLevel' },
  { id: 11, title: 'Workout days', component: 'WorkoutDays' },
  { id: 12, title: 'Creating plan', component: 'Progress' },
  { id: 13, title: 'Body metrics', component: 'Summary' },
  { id: 14, title: 'Complete', component: 'Complete' },
];
