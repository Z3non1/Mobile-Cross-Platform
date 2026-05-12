import { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";
import { supabase } from "../../services/supabase";
import styles from "../../AppStyles";

export default function HomeScreen() {

  const [posts, setPosts] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const { data, error } = await supabase.from("posts").select("*");

    if (error) console.log(error);
    else setPosts(data);
  };

  const addPost = async () => {
    const { error } = await supabase.from("posts").insert([
      { title, content }
    ]);

    if (error) {
      console.log(error);
    } else {
      setTitle("");
      setContent("");
      fetchPosts();
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Supabase CRUD 🚀</Text>

      <TextInput
        placeholder="Title"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Content"
        style={styles.input}
        value={content}
        onChangeText={setContent}
      />

      <Button title="Add Post" onPress={addPost} />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.content}</Text>
          </View>
        )}
      />

    </View>
  );
}