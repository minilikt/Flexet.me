import * as React from 'react';
import { useState, useEffect, useMemo } from 'react';
import { View, Text, ActivityIndicator, FlatList, Dimensions } from 'react-native';
import { getThemeStyles, useTheme } from '@/lib/ThemeContext';
import SearchBar from '@/components/ui/SearchBar';

// Placeholder types and functions
interface Workout {
  id: string;
  name: string;
  description: string;
  category: string;
  duration: number; // in minutes
}

interface FetchWorkoutsParams {
  query: string;
}

// Simple fuzzy search implementation
function fuzzySearch(query: string, items: Workout[]): Workout[] {
  if (!query.trim()) return [];
  
  const normalizedQuery = query.toLowerCase().trim();
  const threshold = 0.4; // Minimum similarity score to include a result

  const calculateSimilarity = (query: string, target: string): number => {
    const q = query.toLowerCase();
    const t = target.toLowerCase();
    let score = 0;
    let matches = 0;

    // Character-by-character comparison
    for (let i = 0; i < q.length && i < t.length; i++) {
      if (q[i] === t[i]) {
        matches++;
        score += 1;
      } else if (t.includes(q[i])) {
        score += 0.5; // Partial credit for character presence
      }
    }

    // Bonus for partial word matches
    if (t.includes(q)) {
      score += q.length * 0.3;
    }

    // Normalize score by query length
    return score / Math.max(q.length, t.length);
  };

  return items
    .map((item) => ({
      item,
      score: calculateSimilarity(normalizedQuery, item.name),
    }))
    .filter(({ score }) => score >= threshold)
    .sort((a, b) => b.score - a.score) // Sort by score descending
    .map(({ item }) => item);
}

const fetchWorkouts = async ({ query }: FetchWorkoutsParams): Promise<Workout[]> => {
  // Mock implementation; replace with actual API call
 const mockData = [
  { id: '1', name: 'Push-Up', description: 'Chest and arm exercise', category: 'Strength', duration: 10 },
  { id: '2', name: 'Squat', description: 'Leg and glute exercise', category: 'Strength', duration: 15 },
  { id: '3', name: 'Plank', description: 'Core stability exercise', category: 'Core', duration: 5 },
  { id: '4', name: 'Lunges', description: 'Leg strength and balance', category: 'Strength', duration: 12 },
  { id: '5', name: 'Burpee', description: 'Full-body cardio', category: 'Cardio', duration: 8 },
  { id: '6', name: 'Mountain Climbers', description: 'Cardio and core activation', category: 'Cardio', duration: 6 },
  { id: '7', name: 'Renegade Rows', description: 'Back and core stability', category: 'Strength', duration: 10 },
  { id: '8', name: 'Kettlebell Swing', description: 'Full-body power and cardio', category: 'Hybrid', duration: 12 },
  { id: '9', name: 'Jumping Lunges', description: 'Leg strength and explosive cardio', category: 'Cardio', duration: 8 },
  { id: '10', name: 'Bear Crawl', description: 'Full-body mobility and core', category: 'Core', duration: 7 }
];

  return fuzzySearch(query, mockData);
};

// Placeholder updateSearchCount
const updateSearchCount = async (query: string, workout: Workout) => {
  // Mock implementation; replace with actual analytics or API call
  console.log(`Search count updated for query: "${query}", first result: ${workout.name}`);
};

// Improved useFetch hook with caching and retry logic
function useFetch<T>(fetchFn: () => Promise<T>, initialFetch: boolean) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(initialFetch);
  const [error, setError] = useState<Error | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const cache = useMemo(() => new Map<string, T>(), []);

  const refetch = async (query: string = '') => {
    if (cache.has(query)) {
      setData(cache.get(query)!);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const result = await fetchFn();
      cache.set(query, result);
      setData(result);
      setError(null);
      setRetryCount(0);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('An error occurred');
      if (retryCount < 3) {
        setTimeout(() => {
          setRetryCount(retryCount + 1);
          refetch(query);
        }, 1000 * Math.pow(2, retryCount)); // Exponential backoff
      } else {
        setError(error);
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
    setRetryCount(0);
  };

  useEffect(() => {
    if (initialFetch) refetch();
  }, []);

  return { data, loading, error, refetch, reset };
}

// WorkoutDisplayCard component
interface WorkoutDisplayCardProps extends Workout {}
function WorkoutDisplayCard({ name, description, category, duration }: WorkoutDisplayCardProps) {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);
  const cardWidth = Math.min(Dimensions.get('window').width / 3 - 24, 120); // Responsive card width

  return (
    <View
      style={{
        width: cardWidth,
        backgroundColor: theme.card,
        borderRadius: 8,
        padding: 12,
        borderWidth: 1,
        borderColor: theme.primary + '8C',
        alignItems: 'center',
        marginBottom: 16,
      }}
    >
      <Text style={{ color: theme.primary, fontSize: 14, fontWeight: '600', textAlign: 'center' }}>
        {name}
      </Text>
      <Text style={{ color: theme.textSecondary, fontSize: 10, textAlign: 'center' }}>
        {category} • {duration} min
      </Text>
    </View>
  );
}

export const Search = () => {
  const { isDarkMode } = useTheme();
  const theme = getThemeStyles(isDarkMode);
  const [searchQuery, setSearchQuery] = useState('');
  const screenWidth = Dimensions.get('window').width;

  const {
    data: workouts = [],
    loading,
    error,
    refetch: loadWorkouts,
    reset,
  } = useFetch(() => fetchWorkouts({ query: searchQuery }), false);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim().length >= 2) { // Minimum query length
        await loadWorkouts(searchQuery);
        if (workouts?.length! > 0 && workouts?.[0]) {
          await updateSearchCount(searchQuery, workouts[0]);
        }
      } else {
        reset();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, loadWorkouts, reset, workouts]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.card }}>
      <FlatList
        style={{ paddingHorizontal: screenWidth < 360 ? 12 : 16 }}
        data={workouts as Workout[]}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WorkoutDisplayCard {...item} />}
        numColumns={screenWidth < 360 ? 2 : 3} // 2 columns on small screens
        columnWrapperStyle={{
          gap: screenWidth < 360 ? 12 : 16,
          marginVertical: screenWidth < 360 ? 12 : 16,
        }}
        ListHeaderComponent={
          <>

            <View style={{ marginVertical: screenWidth < 360 ? 12 : 16 }}>
              <SearchBar
                placeholder="Search for a workout"
                value={searchQuery}
                onChangeText={handleSearch}
              />
            </View>

            {loading && (
              <ActivityIndicator
                size="large"
                color={theme.primary}
                style={{ marginVertical: 12 }}
              />
            )}

            {error && (
              <Text style={{ color: theme.accent, paddingHorizontal: 16, marginVertical: 12, fontSize: 14 }}>
                Error: {error.message}
              </Text>
            )}

            {!loading && !error && searchQuery.trim() && workouts?.length! > 0 && (
              <Text style={{ fontSize: 18 * (screenWidth < 360 ? 0.9 : 1), color: theme.text, fontWeight: '700', paddingHorizontal: 16 }}>
                Search Results for <Text style={{ color: theme.accent }}>{searchQuery}</Text>
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          !loading && !error ? (
            <View style={{ marginTop: 40, paddingHorizontal: 16 }}>
              <Text style={{ textAlign: 'center', color: theme.textSecondary, fontSize: 14 }}>
                {searchQuery.trim().length >= 2 ? 'No workouts found' : 'Enter at least 2 characters to search'}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

