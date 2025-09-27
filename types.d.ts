// Exercise Set Data Interface
export interface ExerciseSet {
  id: number;
  weight: number;
  reps: number;
  isCompleted: boolean;
}

// Exercise Data Interface  
export interface ExerciseData {
  id: string;
  name: string;
  image: string;
  sets: ExerciseSet[];
  totalSets: number;
  completedSets: number;
}

// Upcoming Exercise Interface
export interface UpcomingExercise {
  id: string;
  name: string;
  image: string;
  totalSets: number;
  completedSets: number;
}

// Workout Session Interface
export interface WorkoutSession {
  id: string;
  title: string;
  currentTime: string;
  currentExercise: ExerciseData;
  upcomingExercises: UpcomingExercise[];
  restTimer: {
    currentTime: string;
    isActive: boolean;
}
}

// Component Props Interface
export interface ExerciseScreenProps {
  className?: string;
  session: WorkoutSession;
  onBack?: () => void;
}

export interface WorkoutSet {
  id: number;
  weight: number;
  reps: number;
  isCompleted: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  image: string;
  totalSets: number;
  completedSets: number;
  sets?: Set[]; // optional for upcoming exercises
}

export interface RestTimer {
  currentTime: string;
  isActive: boolean;
}