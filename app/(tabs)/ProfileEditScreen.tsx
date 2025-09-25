import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, Alert } from 'react-native';
import { supabase } from '../../lib/supabase';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type ProfileEditScreenProps = {
  navigation: NativeStackNavigationProp<any>;
};

export default function ProfileEditScreen({ navigation }: ProfileEditScreenProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  type Fields = {
    gender: string;
    maingoal: string;
    age: string;
    height: string;
    weight: string;
    sleeptime: string;
    waterintake: string;
    traininglevel: string;
    preferance: string;
    workoutdays: string[];
  };

  const [fields, setFields] = useState<Fields>({
    gender: '',
    maingoal: '',
    age: '',
    height: '',
    weight: '',
    sleeptime: '',
    waterintake: '',
    traininglevel: '',
    preferance: '',
    workoutdays: [],
  });

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError('');
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setError('User not found.');
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from('onboarding_answers')
        .select('*')
        .eq('user_id', user.id)
        .single();
      if (error) {
        setError(error.message);
      } else if (data) {
        setFields({
          gender: data.gender || '',
          maingoal: data.maingoal || '',
          age: data.age?.toString() || '',
          height: data.height?.toString() || '',
          weight: data.weight?.toString() || '',
          sleeptime: data.sleeptime?.toString() || '',
          waterintake: data.waterintake?.toString() || '',
          traininglevel: data.traininglevel || '',
          preferance: data.preferance || '',
          workoutdays: data.workoutdays || [],
        });
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleToggleWorkoutDay = (day: string) => {
    setFields((prev) => ({
      ...prev,
      workoutdays: prev.workoutdays.includes(day)
        ? prev.workoutdays.filter((d) => d !== day)
        : [...prev.workoutdays, day],
    }));
  };
  

  const handleSave = async () => {
    setLoading(true);
    setError('');
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError('User not found.');
      setLoading(false);
      return;
    }
    const { error: updateError } = await supabase
      .from('onboarding_answers')
      .update({
        gender: fields.gender,
        maingoal: fields.maingoal,
        age: Number(fields.age),
        height: Number(fields.height),
        weight: Number(fields.weight),
        sleeptime: Number(fields.sleeptime),
        waterintake: Number(fields.waterintake),
        traininglevel: fields.traininglevel,
        preferance: fields.preferance,
        workoutdays: fields.workoutdays,
      })
      .eq('user_id', user.id);
    if (updateError) setError(updateError.message);
    else {
      Alert.alert('Success', 'Profile updated!');
      navigation?.goBack?.();
    }
    setLoading(false);
  };

  const workoutOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ marginBottom: 10 }}>Gender</Text>
      <View style={{ flexDirection: 'row', marginBottom: 20 }}>
        <Button title="Male" onPress={() => setFields(f => ({ ...f, gender: 'male' }))} color={fields.gender === 'male' ? 'blue' : undefined} />
        <View style={{ width: 10 }} />
        <Button title="Female" onPress={() => setFields(f => ({ ...f, gender: 'female' }))} color={fields.gender === 'female' ? 'blue' : undefined} />
      </View>

      <Text style={{ marginBottom: 10 }}>Main Goal</Text>
      <TextInput value={fields.maingoal} onChangeText={v => setFields(f => ({ ...f, maingoal: v }))} style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Your main goal" />

      <Text style={{ marginBottom: 10 }}>Age</Text>
      <TextInput value={fields.age} onChangeText={v => setFields(f => ({ ...f, age: v }))} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Age" />

      <Text style={{ marginBottom: 10 }}>Height (cm)</Text>
      <TextInput value={fields.height} onChangeText={v => setFields(f => ({ ...f, height: v }))} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Height in cm" />

      <Text style={{ marginBottom: 10 }}>Weight (kg)</Text>
      <TextInput value={fields.weight} onChangeText={v => setFields(f => ({ ...f, weight: v }))} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Weight in kg" />

      <Text style={{ marginBottom: 10 }}>Sleep Time (hours)</Text>
      <TextInput value={fields.sleeptime} onChangeText={v => setFields(f => ({ ...f, sleeptime: v }))} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Sleep time in hours" />

      <Text style={{ marginBottom: 10 }}>Water Intake (liters)</Text>
      <TextInput value={fields.waterintake} onChangeText={v => setFields(f => ({ ...f, waterintake: v }))} keyboardType="number-pad" style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Water intake in liters" />

      <Text style={{ marginBottom: 10 }}>Training Level</Text>
      <TextInput value={fields.traininglevel} onChangeText={v => setFields(f => ({ ...f, traininglevel: v }))} style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="Beginner, Intermediate, Advanced" />

      <Text style={{ marginBottom: 10 }}>Preference</Text>
      <TextInput value={fields.preferance} onChangeText={v => setFields(f => ({ ...f, preferance: v }))} style={{ borderWidth: 1, marginBottom: 20, padding: 8 }} placeholder="e.g. Cardio, Strength, Flexibility" />

      <Text style={{ marginBottom: 10 }}>Workout Days</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 20 }}>
        {workoutOptions.map((day) => (
          <Button
            key={day}
            title={day}
            onPress={() => handleToggleWorkoutDay(day)}
            color={fields.workoutdays.includes(day) ? 'blue' : undefined}
          />
        ))}
      </View>

      {error ? <Text style={{ color: 'red', marginBottom: 10 }}>{error}</Text> : null}
      <Button
        title={loading ? 'Saving...' : 'Save Changes'}
        onPress={handleSave}
        disabled={
          loading ||
          !fields.gender ||
          !fields.maingoal ||
          !fields.age ||
          !fields.height ||
          !fields.weight ||
          !fields.sleeptime ||
          !fields.waterintake ||
          !fields.traininglevel ||
          !fields.preferance ||
          fields.workoutdays.length === 0
        }
      />
    </ScrollView>
  );
}
