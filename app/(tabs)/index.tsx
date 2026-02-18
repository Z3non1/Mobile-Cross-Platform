import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Counter from '../../components/Counter';
import Profile from '../../components/Profile';

export default function App() {
  const [count, setCount] = useState<number>(0);
  const [nameInput, setNameInput] = useState<string>('');
  const [finalName, setFinalName] = useState<string>('Anonymous');
  const [finalAge, setFinalAge] = useState<number>(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handlePassValue = () => {
    setFinalName(nameInput || 'Anonymous');
    setFinalAge(count);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modul 3 - Passing Props</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Nama"
        value={nameInput}
        onChangeText={setNameInput}
      />

      <Counter
        value={count}
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handlePassValue={handlePassValue}
      />

      <Profile name={finalName} age={finalAge} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
    marginTop: 50,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
});
