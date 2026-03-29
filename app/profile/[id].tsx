import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { users } from "../../data/user";
import styles from "../../AppStyles";

export default function Profile() {

  const { id } = useLocalSearchParams();

  const user = users.find((u) => u.id === id);

  if (!user) return <Text>User not found</Text>;

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {user.name}
      </Text>

      <Text>Email: {user.email}</Text>
      <Text>Age: {user.age}</Text>

    </View>
  );
}