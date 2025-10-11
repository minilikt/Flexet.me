import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Animated,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

interface WheelPickerProps<T> {
  items: T[]; // list of any type
  getLabel?: (item: T) => string; // how to display each item
  selectedItem?: T;
  onValueChange?: (item: T) => void;
  title?: string;
  activeColor?: string;
  inactiveColor?: string;
  itemHeight?: number;
  visibleItems?: number;
}

export function WheelPicker<T>({
  items,
  getLabel = (item: T) => String(item),
  selectedItem,
  onValueChange,
  title = 'Select',
  activeColor = '#60a5fa',
  inactiveColor = '#fff',
  itemHeight = 50,
  visibleItems = 7,
}: WheelPickerProps<T>) {
  const initialSelected = selectedItem || items[0];
  const [selected, setSelected] = useState<T>(initialSelected);
  const [currentValue, setCurrentValue] = useState<T>(initialSelected);

  const scrollViewRef = useRef<ScrollView>(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  // Scroll to initial selected item
  useEffect(() => {
    const initialIndex = items.indexOf(initialSelected);
    scrollViewRef.current?.scrollTo({ y: initialIndex * itemHeight, animated: false });
  }, []);

  // Snap to nearest item
  const onScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = event.nativeEvent.contentOffset.y;
    let index = Math.round(y / itemHeight);
    index = Math.max(0, Math.min(index, items.length - 1));
    const newValue = items[index];

    scrollViewRef.current?.scrollTo({ y: index * itemHeight, animated: true });

    if (newValue !== selected) {
      setSelected(newValue);
      onValueChange?.(newValue);
    }
  };

  // Update live value while scrolling
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = event.nativeEvent.contentOffset.y;
    let index = Math.round(y / itemHeight);
    index = Math.max(0, Math.min(index, items.length - 1));
    setCurrentValue(items[index]);
  };

  const renderItem = (item: T, index: number) => {
    const inputRange = [
      (index - 2) * itemHeight,
      (index - 1) * itemHeight,
      index * itemHeight,
      (index + 1) * itemHeight,
      (index + 2) * itemHeight,
    ];

    const scale = scrollY.interpolate({
      inputRange,
      outputRange: [0.8, 0.9, 1, 0.9, 0.8],
      extrapolate: 'clamp',
    });

    const opacity = scrollY.interpolate({
      inputRange,
      outputRange: [0.2, 0.5, 1, 0.5, 0.2],
      extrapolate: 'clamp',
    });

    const color = scrollY.interpolate({
      inputRange,
      outputRange: [inactiveColor, inactiveColor, activeColor, inactiveColor, inactiveColor],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        key={index}
        style={{
          height: itemHeight,
          justifyContent: 'center',
          alignItems: 'center',
          transform: [{ scale }],
        }}
      >
        <Animated.Text style={{ color, opacity, fontSize: 32, fontWeight: '700' }}>
          {getLabel(item)}
        </Animated.Text>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={{ height: visibleItems * itemHeight, justifyContent: 'center', alignItems: 'center' }}>
        {/* Overlay lines */}
        <View style={[styles.overlay, { height: itemHeight }]}>
          <View style={styles.line} />
          <View style={styles.line} />
        </View>

        <Animated.ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={itemHeight}
          decelerationRate="fast"
          onMomentumScrollEnd={onScrollEnd}
          onScrollEndDrag={onScrollEnd}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false, listener: onScroll }
          )}
          contentContainerStyle={{
            paddingTop: ((visibleItems - 1) / 2) * itemHeight,
            paddingBottom: ((visibleItems - 1) / 2) * itemHeight,
          }}
        >
          {items.map(renderItem)}
        </Animated.ScrollView>
      </View>

      {/* Show live selected value */}
      <Text style={styles.selectedText}>Selected: {getLabel(currentValue)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, backgroundColor: '#111', justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: 24 },
  overlay: { position: 'absolute', top: '50%', left: 0, right: 0, justifyContent: 'center', transform: [{ translateY: -25 }] },
  line: { height: 2, backgroundColor: '#60a5fa', marginVertical: 25 / 2 },
  selectedText: { color: '#fff', textAlign: 'center', fontSize: 18, marginVertical: 16 },
});
