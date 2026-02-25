import { View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import styles from '../../AppStyles';
import data from '../../data.json';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {data.map((item) => (
        <Card key={item.id} style={{ marginBottom: 15 }}>
          <Card.Content>
            <Text variant="titleLarge">{item.title}</Text>
            <Text variant="bodyMedium">
              {item.description}
            </Text>

            <Button 
              mode="contained" 
              style={{ marginTop: 10 }}
              onPress={() => console.log(item.title)}
            >
              Learn More
            </Button>

          </Card.Content>
        </Card>
      ))}
    </View>
  );
}