import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';

import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Alt sekmeler
function Sekmeler() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Liste" component={ListeEkrani} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
    </Tab.Navigator>
  );
}

// Hamburger menü
function MenuIcerigi(props) {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItem
        label="Liste"
        onPress={() => {
          props.navigation.closeDrawer();
          props.navigation.navigate('Gündem', { screen: 'Liste' });
        }}
      />
      <DrawerItem
        label="Kaydedilenler"
        onPress={() => {
          props.navigation.closeDrawer();
          props.navigation.navigate('Gündem', { screen: 'Kaydedilenler' });
        }}
      />
    </DrawerContentScrollView>
  );
}

function YanMenu() {
  return (
    <Drawer.Navigator drawerContent={(props) => <MenuIcerigi {...props} />}>
      <Drawer.Screen name="Gündem" component={Sekmeler} options={{ title: 'Vikipedi Gündemi' }} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Ana" component={YanMenu} options={{ headerShown: false }} />
        <Stack.Screen
          name="Detay"
          component={DetayEkrani}
          options={({ route }) => ({ title: route.params.kayit.titles.normalized })}
        />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
