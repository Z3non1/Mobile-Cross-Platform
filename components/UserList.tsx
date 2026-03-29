import { FlatList, Text } from "react-native";
import Animated, {
  FadeInDown
} from "react-native-reanimated";
import styles from "../AppStyles";

const users = [
  { id: "1", name: "Michael" },
  { id: "2", name: "Kevin" },
  { id: "3", name: "Jessica" },
  { id: "4", name: "Anderson" }
];

export default function UserList() {

  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (

        <Animated.View
          entering={FadeInDown.delay(index * 300)}
          style={styles.card}
        >
          <Text>{item.name}</Text>
        </Animated.View>

      )}
    />
  );
}