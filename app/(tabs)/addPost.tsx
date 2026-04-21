import { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import { postData } from "../../services/api";
import { useRouter } from "expo-router";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const router = useRouter();

  const handleSubmit = async () => {
    await postData({
      title,
      body,
      userId: 1,
    });

    alert("Post Added!");
    router.push("/");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Body</Text>
      <TextInput
        value={body}
        onChangeText={setBody}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}