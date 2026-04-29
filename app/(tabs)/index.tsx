import { View, Text, TouchableOpacity } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { useState } from "react";
import styles from "../../AppStyles";

export default function HomeScreen() {
  const [location, setLocation] = useState<any>(null);
  const [marker, setMarker] = useState<any>(null);

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);

    setMarker({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={
          marker && {
            latitude: marker.latitude,
            longitude: marker.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }
        }

        onPress={(e) => {
          setMarker(e.nativeEvent.coordinate);
        }}
      >
        {marker && (
          <Marker
            coordinate={marker}
            draggable
            // 👉 DRAG MARKER (TUGAS)
            onDragEnd={(e) =>
              setMarker(e.nativeEvent.coordinate)
            }
          />
        )}

      </MapView>

      <View style={styles.infoBox}>

        <TouchableOpacity style={styles.button} onPress={getLocation}>
          <Text style={styles.buttonText}>Get Geo Location 📍</Text>
        </TouchableOpacity>

        {marker && (
          <>
            <Text>Latitude: {marker.latitude}</Text>
            <Text>Longitude: {marker.longitude}</Text>
          </>
        )}

      </View>

    </View>
  );
}