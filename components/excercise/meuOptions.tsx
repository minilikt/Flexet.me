import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text } from '@/components/ui/text';

interface ExerciseOptionsMenuProps {
  isVisible: boolean;
  onClose: () => void;
  onRemove: () => void;
  onRename: () => void;
  isTablet?: boolean;
}

const ExerciseOptionsMenu: React.FC<ExerciseOptionsMenuProps> = React.memo(
  ({ isVisible, onClose, onRemove, onRename, isTablet = false }) => {
    if (!isVisible) return null;

    return (
      <>
        {/* Background overlay */}
        <TouchableOpacity
          className="absolute inset-0 z-10"
          onPress={onClose}
          activeOpacity={1}
        />

        {/* Dropdown menu */}
        <View
          className="absolute right-0 top-8 z-20 bg-gray-900 rounded-lg border border-gray-600 py-2 min-w-32"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 8, // Android shadow
          }}
        >
          {/* Rename option */}
          <TouchableOpacity
            onPress={() => {
              onRename();
              onClose();
            }}
            className="px-4 py-3 border-b border-gray-700"
            activeOpacity={0.7}
          >
            <Text
              className="text-white font-medium"
              style={{ fontSize: isTablet ? 16 : 14 }}
            >
              Rename
            </Text>
          </TouchableOpacity>

          {/* Remove option */}
          <TouchableOpacity
            onPress={() => {
              onRemove();
              onClose();
            }}
            className="px-4 py-3"
            activeOpacity={0.7}
          >
            <Text
              className="text-red-400 font-medium"
              style={{ fontSize: isTablet ? 16 : 14 }}
            >
              Remove
            </Text>
          </TouchableOpacity>
        </View>
      </>
    );
  }
);

export default ExerciseOptionsMenu;
