import './global.css';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaView, Text, TextInput, View } from 'react-native';

export default function App() {
  const [a, setA] = useState('Hello');
  const [b, setB] = useState('Hello');

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="p-6 gap-6">
        <Text className="text-base font-semibold">Uniwind TextInput vertical-align bug</Text>

        <View className="gap-2">
          <Text>Uniwind text-sm — type first char: text jumps vertically (misaligned), settles after second char</Text>
          <TextInput
            value={a}
            onChangeText={setA}
            className="text-sm border border-gray-300 rounded-md px-3 py-2"
          />
        </View>

        <View className="gap-2">
          <Text>Inline fontSize 14 (correct)</Text>
          <TextInput
            value={b}
            onChangeText={setB}
            style={{
              fontSize: 14,
              borderWidth: 1,
              borderColor: '#d1d5db',
              borderRadius: 6,
              paddingHorizontal: 12,
              paddingVertical: 8,
            }}
          />
        </View>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
