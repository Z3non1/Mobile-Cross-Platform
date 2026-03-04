import { useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';
import { Button, Text, Card, Avatar } from 'react-native-paper';
import styles from '../../AppStyles';

const users = [
  { id: '1', name: 'Michael', email: 'michael@email.com', age: 20 },
  { id: '2', name: 'Kevin', email: 'kevin@email.com', age: 21 },
  { id: '3', name: 'Jessica', email: 'jess@email.com', age: 22 },
];

export default function Profile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const user = users.find((u) => u.id === id);

  if (!user) return <Text>User not found</Text>;

  return (
    <View style={styles.container}>
      <Card style={styles.profileCard}>
        <Avatar.Text
          size={90}
          label={user.name.charAt(0)}
          style={{ marginBottom: 15 }}
        />

        <Text variant="headlineMedium">{user.name}</Text>
        <Text variant="bodyMedium" style={{ marginTop: 5 }}>
          📧 {user.email}
        </Text>
        <Text variant="bodyMedium">
          🎂 Age: {user.age}
        </Text>

        <Button
          mode="contained"
          style={styles.button}
          onPress={() => router.push('/email')}
        >
          Contact User
        </Button>
      </Card>
    </View>
  );
}