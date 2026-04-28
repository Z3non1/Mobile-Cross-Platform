import { View, Image, Button, Alert } from "react-native";
import { useState, useEffect } from "react";
import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import * as FileSystem from "expo-file-system";
import styles from "../../AppStyles";

export default function HomeScreen() {
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    await ImagePicker.requestCameraPermissionsAsync();
    await MediaLibrary.requestPermissionsAsync();
  };

  // 📷 Ambil dari kamera
  const openCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // 🖼 Ambil dari gallery
  const openGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const saveImage = async () => {
    if (!image) {
      Alert.alert("No image selected!");
      return;
    }

    try {
      // simpan ke gallery
      await MediaLibrary.saveToLibraryAsync(image);

      Alert.alert("Image saved to gallery!");
    } catch (error) {
      console.log(error);
      Alert.alert("Error saving image");
    }
  };

  return (
    <View style={styles.container}>

      {image && (
        <Image source={{ uri: image }} style={styles.image} />
      )}

      <Button title="Open Camera" onPress={openCamera} />
      <Button title="Open Gallery" onPress={openGallery} />
      <Button title="SAVE IMAGE 💾" onPress={saveImage} />

    </View>
  );
}