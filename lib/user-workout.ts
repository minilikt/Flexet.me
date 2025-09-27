import { supabase } from './supabase';

export async function saveUserWorkoutStatus({ userId, date, status, time }: {
  userId: string;
  date: string; // YYYY-MM-DD
  status: Record<string, 'finished' | 'unfinished'>;
  time?: number;
}) {
  const { error } = await supabase
    .from('user_workouts')
    .upsert([
      {
        user_id: userId,
        workout_date: date,
        status,
        time,
      },
  ], { onConflict: 'user_id,workout_date' });
  return { error };
}

export async function getUserWorkoutStatus({ userId, date }: {
  userId: string;
  date: string;
}) {
  const { data, error } = await supabase
    .from('user_workouts')
    .select('status')
    .eq('user_id', userId)
    .eq('workout_date', date)
    .single();
  return { status: data?.status ?? null, error };
}
