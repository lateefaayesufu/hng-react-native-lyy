import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";

type Filter = "all" | "active" | "completed";

interface FilterBarProps {
  activeCount: number;
  currentFilter: Filter;
  onFilterChange: (filter: Filter) => void;
  onClearCompleted: () => void;
}

/**
 * Filter bar component with filter buttons, item counter, and clear completed action
 */
export const FilterBar: React.FC<FilterBarProps> = ({
  activeCount,
  currentFilter,
  onFilterChange,
  onClearCompleted,
}) => {
  const { colors } = useTheme();

  return (
    <View
      className="flex-row items-center justify-between px-4 py-4 rounded-lg mt-4 shadow-lg"
      style={{ backgroundColor: colors.card }}
    >
      <Text
        className="text-sm"
        style={{ color: colors.textSecondary }}
      >
        {activeCount} {activeCount === 1 ? "item" : "items"} left
      </Text>
      <View className="flex-row">
        <TouchableOpacity
          onPress={() => onFilterChange("all")}
          className="px-3 py-1"
        >
          <Text
            className="text-sm font-semibold"
            style={{
              color:
                currentFilter === "all"
                  ? colors.gradientStart
                  : colors.textSecondary,
            }}
          >
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onFilterChange("active")}
          className="px-3 py-1 ml-2"
        >
          <Text
            className="text-sm font-semibold"
            style={{
              color:
                currentFilter === "active"
                  ? colors.gradientStart
                  : colors.textSecondary,
            }}
          >
            Active
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onFilterChange("completed")}
          className="px-3 py-1 ml-2"
        >
          <Text
            className="text-sm font-semibold"
            style={{
              color:
                currentFilter === "completed"
                  ? colors.gradientStart
                  : colors.textSecondary,
            }}
          >
            Completed
          </Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={onClearCompleted}>
        <Text
          className="text-sm"
          style={{ color: colors.textSecondary }}
        >
          Clear Completed
        </Text>
      </TouchableOpacity>
    </View>
  );
};

