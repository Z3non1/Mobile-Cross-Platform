import { View } from 'react-native';
import { Text, Card } from 'react-native-paper';
import styles from '../AppStyles';

export default function Email() {
  return (
    <View style={styles.container}>
      <Card style={styles.profileCard}>
        <Text variant="headlineMedium">
          📧 Email Page
        </Text>

        <Text style={{ marginTop: 10 }}>
          This is where email interaction would happen.
        </Text>
      </Card>
    </View>
  );
}