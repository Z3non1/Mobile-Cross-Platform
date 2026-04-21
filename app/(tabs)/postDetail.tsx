import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { getPostDetail, getUser, getComments } from "../../services/api";
import styles from "../../AppStyles";

export default function PostDetail() {
  const { id } = useLocalSearchParams();

  const [post, setPost] = useState<any>();
  const [user, setUser] = useState<any>();
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const postData = await getPostDetail(id as string);
    setPost(postData);

    const userData = await getUser(postData.userId);
    setUser(userData);

    const commentData = await getComments(id as string);
    setComments(commentData);
  };

  if (!post) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text>{post.body}</Text>

      {user && <Text>Author: {user.name}</Text>}

      <Text style={{ marginTop: 20 }}>Comments:</Text>

      <FlatList
        data={comments}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: any) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Text>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}