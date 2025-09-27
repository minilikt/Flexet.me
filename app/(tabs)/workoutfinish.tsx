
import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { supabase } from '../../lib/supabase';
import { saveUserWorkoutStatus, getUserWorkoutStatus } from '../../lib/user-workout';

const DUMMY_WORKOUT = [
  {
    id: '1',
    name: 'Push Ups',
    alternatives: ['Knee Push Ups', 'Incline Push Ups'],
  },
  {
    id: '2',
    name: 'Squats',
    alternatives: ['Lunges', 'Wall Sit'],
  },
  {
    id: '3',
    name: 'Plank',
    alternatives: ['Knee Plank', 'Side Plank'],
  },
];

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

export default function WorkoutScreen() {
  const [workout, setWorkout] = useState(DUMMY_WORKOUT);
  const [status, setStatus] = useState<Record<string, 'finished' | 'unfinished'>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setUserId(user.id);
      const today = getToday();
      const { status: savedStatus } = await getUserWorkoutStatus({ userId: user.id, date: today });
      if (savedStatus) setStatus(savedStatus);
      else {
        // Default: all unfinished
        const defaultStatus: Record<string, 'finished' | 'unfinished'> = {};
        DUMMY_WORKOUT.forEach(w => { defaultStatus[w.name] = 'unfinished'; });
        setStatus(defaultStatus);
      }
      setLoading(false);
    })();
  }, []);

  const handleChangeExercise = (index: number, alt: string) => {
    setWorkout((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        name: alt,
        alternatives: [updated[index].name, ...updated[index].alternatives.filter(a => a !== alt)],
      };
      return updated;
    });
    setStatus((prev) => {
      const newStatus: Record<string, 'finished' | 'unfinished'> = { ...prev };
      // Carry over status for new exercise, default to unfinished
      newStatus[alt] = prev[alt] === 'finished' ? 'finished' : 'unfinished';
      return newStatus;
    });
  };

  const handleToggleFinished = async (name: string) => {
    if (!userId) return;
    const newStatus: Record<string, 'finished' | 'unfinished'> = {
      ...status,
      [name]: status[name] === 'finished' ? 'unfinished' : 'finished',
    };
    setStatus(newStatus);
    setSaving(true);
    await saveUserWorkoutStatus({ userId, date: getToday(), status: newStatus });
    setSaving(false);
  };

  if (loading) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" /></View>;
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>Today's Workout</Text>
      <FlatList
        data={workout}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <View style={{ marginBottom: 24, padding: 16, backgroundColor: '#f3f3f3', borderRadius: 8 }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.name}</Text>
            <TouchableOpacity
              style={{ marginTop: 8, padding: 8, backgroundColor: status[item.name] === 'finished' ? '#b2f2bb' : '#e0e0e0', borderRadius: 6 }}
              onPress={() => handleToggleFinished(item.name)}
              disabled={saving}
            >
              <Text>{status[item.name] === 'finished' ? 'Finished' : 'Mark as Finished'}</Text>
            </TouchableOpacity>
            <Text style={{ marginTop: 8, fontWeight: '600' }}>Alternatives:</Text>
            {item.alternatives.map((alt) => (
              <TouchableOpacity
                key={alt}
                style={{ marginTop: 4, padding: 8, backgroundColor: '#e0e0e0', borderRadius: 6 }}
                onPress={() => handleChangeExercise(index, alt)}
                disabled={saving}
              >
                <Text>{alt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      />
    </View>
  );
}
