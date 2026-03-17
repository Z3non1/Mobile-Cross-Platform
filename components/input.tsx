import React from 'react';
import { TextInput } from 'react-native-paper';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
};

export function CustomTextInput({ label, value, onChangeText }: Props) {
  return (
    <TextInput
      label={label}
      value={value}
      mode="outlined"
      onChangeText={onChangeText}
      style={{ marginBottom: 15 }}
    />
  );
}

export function NIMInput({ value, onChangeText }: Omit<Props, 'label'>) {
  return (
    <TextInput
      label="NIM"
      value={value}
      mode="outlined"
      keyboardType="numeric"
      onChangeText={onChangeText}
      style={{ marginBottom: 15 }}
    />
  );
}