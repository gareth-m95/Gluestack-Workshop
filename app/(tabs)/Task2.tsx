import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/*
Task 2:
On tablets (breakpoint sm), set bg to a yellow

On android only, the warning color should be pink
  - need to make a change in tailwind config file.
*/
export default function Task2() {
  return (
    <SafeAreaView>
      <View
        className={`
        self-center
        p-6 rounded-lg
        bg-warning-0
      `}
      >
        <Text className="text-white text-center text-lg font-semibold ">
          Platform & Screen Responsive Box
        </Text>
        <Text className="text-white text-center mt-2">
          {`Platform-specific bg on phones + Yellow bg on tablets (≥768px)`}
        </Text>
      </View>
    </SafeAreaView>
  );
}
