import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f6fa',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    borderRadius: 16,
    elevation: 4,
    marginBottom: 16,
  },
  profileCard: {
    padding: 25,
    borderRadius: 20,
    elevation: 6,
    alignItems: 'center',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 15,
  },
  button: {
    marginTop: 20,
    borderRadius: 30,
  },
});

export default styles;