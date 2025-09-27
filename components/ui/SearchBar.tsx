import React, { useState, forwardRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  TextInputProps,
  Keyboard,
  Platform,
} from 'react-native';
import { X, Search } from 'lucide-react-native';
import { cn } from '@/lib/utils';

export interface SearchBarProps extends Omit<TextInputProps, 'onChangeText'> {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  clearButtonClassName?: string;
  iconClassName?: string;
  autoFocus?: boolean;
  onClear?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

const SearchBar = forwardRef<TextInput, SearchBarProps>(
  (
    {
      value,
      onChangeText,
      placeholder = 'Search...',
      className,
      inputClassName,
      clearButtonClassName,
      iconClassName,
      autoFocus = false,
      onClear,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleClear = () => {
      onChangeText('');
      onClear?.();
      Keyboard.dismiss();
    };

    const handleFocus = () => {
      setIsFocused(true);
      onFocus?.();
    };

    const handleBlur = () => {
      setIsFocused(false);
      onBlur?.();
    };

    return (
      <View
        className={cn(
          'flex-row items-center bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 border-2 border-transparent',
          isFocused && 'border-blue-500 bg-white dark:bg-gray-700',
          className
        )}
      >
        <Search
          size={20}
          className={cn(
            'text-gray-400 dark:text-gray-500 mr-2',
            isFocused && 'text-blue-500',
            iconClassName
          )}
        />
        
        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          className={cn(
            'flex-1 text-base text-gray-900 dark:text-white',
            'placeholder:text-gray-400 dark:placeholder:text-gray-500',
            Platform.OS === 'web' ? 'outline-none' : '',
            inputClassName
          )}
          autoFocus={autoFocus}
          onFocus={handleFocus}
          onBlur={handleBlur}
          returnKeyType="search"
          clearButtonMode="never"
          {...props}
        />
        
        {value.length > 0 && (
          <TouchableOpacity
            onPress={handleClear}
            className={cn(
              'p-1 rounded-full bg-gray-200 dark:bg-gray-600',
              clearButtonClassName
            )}
            hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
          >
            <X
              size={16}
              className="text-gray-500 dark:text-gray-400"
            />
          </TouchableOpacity>
        )}
      </View>
    );
  }
);

SearchBar.displayName = 'SearchBar';

export default SearchBar;