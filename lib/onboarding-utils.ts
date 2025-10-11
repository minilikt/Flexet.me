import { BMIResult } from '@/types/onboarding';

export function calculateBMI(weightKg: number, heightCm: number): BMIResult {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  
  let category: BMIResult['category'] = 'normal';
  let description = '';
  
  if (bmi < 18.5) {
    category = 'underweight';
    description = 'Below normal weight';
  } else if (bmi >= 18.5 && bmi < 25) {
    category = 'normal';
    description = 'Normal weight';
  } else if (bmi >= 25 && bmi < 30) {
    category = 'overweight';
    description = 'Above normal weight';
  } else {
    category = 'obese';
    description = 'Significantly above normal weight';
  }
  
  return {
    value: parseFloat(bmi.toFixed(1)),
    category,
    description
  };
}

export function convertHeightToFeet(cm: number): string {
  const inches = cm / 2.54;
  const feet = Math.floor(inches / 12);
  const remainingInches = Math.round(inches % 12);
  return `${feet}'${remainingInches}"`;
}

export function convertFeetToCm(feet: number, inches: number = 0): number {
  return Math.round((feet * 12 + inches) * 2.54);
}

export function convertKgToLbs(kg: number): number {
  return parseFloat((kg * 2.20462).toFixed(1));
}

export function convertLbsToKg(lbs: number): number {
  return parseFloat((lbs / 2.20462).toFixed(1));
}

export function getMetabolismSpeed(weight: number, height: number, age: number, gender: string): number {
  // Mifflin-St Jeor Equation
  let bmr: number;
  
  if (gender === 'man') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }
  
  // Multiply by activity factor (sedentary = 1.2)
  return Math.round(bmr * 1.2);
}

export function parseFeetInches(input: string): { feet: number; inches: number } | null {
  const match = input.match(/^(\d+)['′]?\s*(\d+)?["″]?$/);
  if (match) {
    const feet = parseInt(match[1], 10);
    const inches = match[2] ? parseInt(match[2], 10) : 0;
    return { feet, inches };
  }
  return null;
}
