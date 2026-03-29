import { FlatList, Text } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { users } from "../data/user";
import styles from "../AppStyles";

export default function UserList() {
  const router = useRouter();

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item, index }) => (
        <Animated.View entering={FadeInDown.delay(index * 300)} style={styles.card}>
          <Text
            onPress={() =>
              router.push({
                pathname: "../profile/[id]",
                params: { id: item.id },
              })
            }
          >
            {item.name}
          </Text>
        </Animated.View>
      )}
    />
  );
}