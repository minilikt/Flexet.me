
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, ScrollView } from 'react-native';
import { supabase } from '../../lib/supabase';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type OnboardingScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const [gender, setGender] = useState('male');
  const [maingoal, setMaingoal] = useState('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [sleeptime, setSleeptime] = useState('');
  const [waterintake, setWaterintake] = useState('');
  const [traininglevel, setTraininglevel] = useState('');
  const [preferance, setPreferance] = useState('');
  const [workoutdays, setWorkoutdays] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const workoutOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleToggleWorkoutDay = (day: string) => {
    setWorkoutdays((prev: string[]) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      setError('User not found.');
      setLoading(false);
      return;
    }
    // Save to onboarding_answers table
    const { error: insertError } = await supabase.from('onboarding_answers').insert([
      {
        user_id: user.id,
        gender,
        maingoal,
        age: Number(age),
        height: Number(height),
        weight: Number(weight),
        sleeptime: Number(sleeptime),
        waterintake: Number(waterintake),
        traininglevel,
        preferance,
        workoutdays,
      },
    ]);
    try {
      await supabase.functions.invoke('create-plan', {
        body: {
          user_id: user.id,
          gender,
          maingoal,
          age: Number(age),
          height: Number(height),
          weight: Number(weight),
          sleeptime: Number(sleeptime),
          waterintake: Number(waterintake),
          traininglevel,
          preferance,
          workoutdays,
        },
      });
    } catch (e) {
      setError('An unexpected error occurred.');
      setLoading(false);
      return;
    }
    if (insertError) setError(insertError.message);
    else {
      // Calculate BMI: weight (kg) / (height (m))^2
      const h = Number(height) / 100;
      const w = Number(weight);
      let bmi = 0;
      if (h > 0) {
        bmi = w / (h * h);
      }
      const bmiStr = bmi > 0 ? `Your BMI is ${bmi.toFixed(1)}` : 'Could not calculate BMI.';
      Alert.alert('Success', `Your answers have been saved!\n${bmiStr}`);
      navigation?.replace?.('/(tabs)/index');
    }
    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ marginBottom: 10 }}>Gender</Text>
      <View style={{ flexDirection: 'row', marginBottom: 20 }}>
        <Button title="Male" onPress={() => setGender('male')} color={gender === 'male' ? 'blue' : undefined} />
        <View style={{ width: 10 }} />
        <Button title="Female" onPress={() => setGender('female')} color={gender === 'female' ? 'blue' : undefined} />
      </View>

      <Text style={{ marginBottom: 10 }}>Main Goal</Text>
      <TextInput value={maingoal} onChangeText={setMaingoal} style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Your main goal" />

      <Text style={{ marginBottom: 10 }}>Age</Text>
      <TextInput value={age} onChangeText={setAge} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Age" />

      <Text style={{ marginBottom: 10 }}>Height (cm)</Text>
      <TextInput value={height} onChangeText={setHeight} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Height in cm" />

      <Text style={{ marginBottom: 10 }}>Weight (kg)</Text>
      <TextInput value={weight} onChangeText={setWeight} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Weight in kg" />

      <Text style={{ marginBottom: 10 }}>Sleep Time (hours)</Text>
      <TextInput value={sleeptime} onChangeText={setSleeptime} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Sleep time in hours" />

      <Text style={{ marginBottom: 10 }}>Water Intake (liters)</Text>
      <TextInput value={waterintake} onChangeText={setWaterintake} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Water intake in liters" />

      <Text style={{ marginBottom: 10 }}>Training Level</Text>
      <TextInput value={traininglevel} onChangeText={setTraininglevel} style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Beginner, Intermediate, Advanced" />

      <Text style={{ marginBottom: 10 }}>Preference</Text>
      <TextInput value={preferance} onChangeText={setPreferance} style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="e.g. Cardio, Strength, Flexibility" />

      <Text style={{ marginBottom: 10 }}>Workout Days</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 }}>
        {workoutOptions.map((day) => (
          <Button
            key={day}
            title={day}
            onPress={() => handleToggleWorkoutDay(day)}
            color={workoutdays.includes(day) ? 'blue' : undefined}
          />
        ))}
      </View>

      {error ? <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text> : null}
      <Button
        title={loading ? 'Saving...' : 'Save & Continue'}
        onPress={handleSave}
        disabled={
          loading ||
          !gender ||
          !maingoal ||
          !age ||
          !height ||
          !weight ||
          !sleeptime ||
          !waterintake ||
          !traininglevel ||
          !preferance ||
          workoutdays.length === 0
        }
      />
    </ScrollView>
  );
}
