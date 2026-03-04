import { useRouter } from 'expo-router';
import { FlatList, View } from 'react-native';
import { Card, Text, Avatar } from 'react-native-paper';
import styles from '../AppStyles';

const users = [
  { id: '1', name: 'Michael', email: 'michael@email.com', age: 20 },
  { id: '2', name: 'Kevin', email: 'kevin@email.com', age: 21 },
  { id: '3', name: 'Jessica', email: 'jess@email.com', age: 22 },
];

export default function UserList() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: '/profile/[id]',
                params: { id: item.id },
              })
            }
          >
            <Card.Title
              title={item.name}
              subtitle={item.email}
              left={(props) => (
                <Avatar.Text
                  {...props}
                  label={item.name.charAt(0)}
                />
              )}
            />
          </Card>
        )}
      />
    </View>
  );
}