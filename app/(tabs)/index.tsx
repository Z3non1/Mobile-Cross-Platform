import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <Image
          source={require('../../assets/images/icon.png')}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Reynard Geovanni</Text>
        <Text style={styles.subtitle}>
          Informatics Student - Universitas Multimedia Nusantara
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data Diri</Text>
        <Text>NIM: 00000090179</Text>
        <Text>Email: reynard@student.umn.ac.id</Text>
        <Text>Hobi: Main Game</Text>
        <Text>Domisili: Jakarta</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Teman Terdekat</Text>

        <View style={styles.friendCard}>
          <Image
            source={require('../../assets/images/stich.jpg')}
            style={styles.friendImage}
          />
          <Text>Nico</Text>
        </View>

        <View style={styles.friendCard}>
          <Image
            source={require('../../assets/images/favicon.png')}
            style={styles.friendImage}
          />
          <Text>Clemen</Text>
        </View>

        <View style={styles.friendCard}>
          <Image
            source={require('../../assets/images/react-logo.png')}
            style={styles.friendImage}
          />
          <Text>CIL</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kirim Pesan</Text>
        <TextInput
          placeholder="Tulis pesan di sini..."
          style={styles.input}
        />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
  },

  profileSection: {
    alignItems: 'center',
    marginBottom: 20,
  },

  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 14,
    color: 'gray',
    textAlign: 'center',
  },

  section: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  friendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  friendImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
  },
});
