import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

/*
1. Add layout and spacing - Center content, add padding/margin, use flexbox utilities.
  - layout look at Flexbox & Grid docs https://www.nativewind.dev/docs/tailwind/flexbox/flex
  - padding https://www.nativewind.dev/docs/tailwind/spacing/padding
  - margin https://www.nativewind.dev/docs/tailwind/spacing/margin
  - gap https://www.nativewind.dev/docs/tailwind/flexbox/gap

2. Improve input and button UI - Add rounded corners, background colors, text sizing, etc.
  - border radius https://www.nativewind.dev/docs/tailwind/borders/border-radius
  - background https://www.nativewind.dev/docs/tailwind/backgrounds/background-color
  - section on typography https://www.nativewind.dev/docs/tailwind/typography/font-size
*/

export default function HomeScreen() {
  return (
    <View className="flex-1 p-6 bg-gray-100">
      <Text>Welcome Back!</Text>

      <View>
        <Text>Email</Text>
        <TextInput className="bg-slate-200" placeholder="Enter your email" />
      </View>

      <View>
        <Text>Password</Text>
        <TextInput
          className="bg-slate-200"
          placeholder="Enter your password"
          secureTextEntry
        />
      </View>

      <TouchableOpacity>
        <Text>Login</Text>
      </TouchableOpacity>

      <Text>Forgot your password?</Text>

      <View>
        <Text>Or sign in with</Text>
        <View>
          <TouchableOpacity>
            <Text>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>Apple</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
