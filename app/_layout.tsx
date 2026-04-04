import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '../context/AppContext';
import CustomSidebar from '../components/Sidebar';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          <Drawer
            drawerContent={(props) => <CustomSidebar {...props} />}
            screenOptions={{
              headerShown: false,
              drawerType: 'slide',
              overlayColor: 'rgba(0,0,0,0.5)',
              drawerStyle: { width: '72%' },
              swipeEdgeWidth: 60,
            }}
          >
            <Drawer.Screen name="index"          options={{ title: 'Home' }} />
            <Drawer.Screen name="wishlist"       options={{ title: 'Wishlist' }} />
            <Drawer.Screen name="history"        options={{ title: 'History' }} />
            <Drawer.Screen name="profile"        options={{ title: 'Profile' }} />
            <Drawer.Screen name="plant-chat" options={{ title: 'Plant AI Chat' }} />
            <Drawer.Screen name="cart"           options={{ drawerItemStyle: { display: 'none' } }} />
            <Drawer.Screen name="history-detail" options={{ drawerItemStyle: { display: 'none' } }} /
            >
          </Drawer>
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}