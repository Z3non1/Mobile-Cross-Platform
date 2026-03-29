import { View } from "react-native";
import { Button, Text } from "react-native-paper";
import { useRouter } from "expo-router";
import styles from "../AppStyles";

export default function Home() {

  const router = useRouter();

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Week 7 Animation Demo
      </Text>

      <Button
        mode="contained"
        onPress={() => router.push("../UserList")}
      >
        Go to User List Page
      </Button>

    </View>
  );
}