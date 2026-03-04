import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { Button, Text, Card } from 'react-native-paper';
import styles from '../AppStyles';

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={{ marginBottom: 10 }}>
            Welcome Reynard 🚀
          </Text>
          <Text variant="bodyMedium">
            Explore user profiles with dynamic routing in Week 5.
          </Text>

          <Button
            mode="contained"
            style={styles.button}
            onPress={() => router.push('/userList')}
          >
            View Users
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}