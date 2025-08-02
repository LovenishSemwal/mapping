// App.jsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './components/Login';
import Dashboard from "./components/Dashboard"
import S_0 from './components/S_0';
import S_1 from './components/S_1';
import S_2 from './components/S_2';
import S_3 from './components/S_3';
import S_4 from './components/S_4';
import S_5 from './components/S_5';
import S_6 from './components/S_6';
import S_7 from './components/S_7';
import S_8 from './components/S_8';
import S_9 from './components/S_9';
import S_10 from './components/S_10';
import S_11 from './components/S_11';
import S_12 from './components/S_12';
import S_13 from './components/S_13';
import S_14 from './components/S_14';
import S_15 from './components/S_15';
import S_16 from './components/S_16';
import S_17 from './components/S_17';
import S_18 from './components/S_18';
import S_19 from './components/S_19';
import S_20 from './components/S_20';
import S_21 from './components/S_21';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name='S_0' component={S_0} />
        <Stack.Screen name='S_1' component={S_1} />
        <Stack.Screen name='S_2' component={S_2} />
        <Stack.Screen name='S_3' component={S_3} />
        <Stack.Screen name='S_4' component={S_4} />
        <Stack.Screen name='S_5' component={S_5} />
        <Stack.Screen name='S_6' component={S_6} />
        <Stack.Screen name='S_7' component={S_7} />
        <Stack.Screen name='S_8' component={S_8} />
        <Stack.Screen name='S_9' component={S_9} />
        <Stack.Screen name='S_10' component={S_10} />
        <Stack.Screen name='S_11' component={S_11} />
        <Stack.Screen name='S_12' component={S_12} />
        <Stack.Screen name='S_13' component={S_13} />
        <Stack.Screen name='S_14' component={S_14} />
        <Stack.Screen name='S_15' component={S_15} />
        <Stack.Screen name='S_16' component={S_16} />
        <Stack.Screen name='S_17' component={S_17} />
        <Stack.Screen name='S_18' component={S_18} />
        <Stack.Screen name='S_19' component={S_19} />
        <Stack.Screen name='S_20' component={S_20} />
        <Stack.Screen name='S_21' component={S_21} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
