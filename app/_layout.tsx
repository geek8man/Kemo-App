
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import * as NavigationBar from 'expo-navigation-bar';
import { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import Lectures from './Lectures.jsx';
const Tab = createMaterialTopTabNavigator();
export default function RootLayout() {

  useEffect(() => {
    NavigationBar.setButtonStyleAsync("dark");
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }} >
      <StatusBar
        barStyle="dark-content"
      />
      <Tab.Navigator
        screenOptions={

          {
            swipeEnabled: false,
            tabBarIndicatorStyle: {
              backgroundColor: '#000000',
            },
            tabBarStyle: {
              backgroundColor: "#ffffff",
              marginTop: 20,
              elevation: 0,      // Android
              shadowOpacity: 0,  // iOS
              flexDirection: 'row-reverse'
            }
          }
        }>
        <Tab.Screen name="المحاضرات" component={Lectures} />
        {/* <Tab.Screen name="الأحداث" component={Events} /> */}
      </Tab.Navigator>
    </SafeAreaView>
  )
}

