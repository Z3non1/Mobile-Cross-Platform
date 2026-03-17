import { useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import styles from '../../AppStyles';
import { CustomTextInput, NIMInput } from '../../components/input';

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [nim, setNim] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState(false);

  const handleSubmit = () => {
    if (!name || !nim) {
      setError('Semua field harus diisi!');
      setResult(false);
      return;
    }

    if (nim.length < 5) {
      setError('NIM tidak valid!');
      setResult(false);
      return;
    }

    setError('');
    setResult(true);
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>User Input Form ✨</Text>

          <CustomTextInput
            label="Nama"
            value={name}
            onChangeText={setName}
          />

          <NIMInput
            value={nim}
            onChangeText={setNim}
          />

          <Button
            mode="contained"
            onPress={handleSubmit}
            style={{ marginTop: 10 }}
          >
            Submit 🚀
          </Button>

          {/* ERROR */}
          {error !== '' && (
            <Text style={{ color: 'red', marginTop: 10 }}>
              {error}
            </Text>
          )}

          {/* RESULT */}
          {result && (
            <View style={styles.resultBox}>
              <Text>👤 Nama: {name}</Text>
              <Text>🎓 NIM: {nim}</Text>
            </View>
          )}
        </Card.Content>
      </Card>
    </View>
  );
}