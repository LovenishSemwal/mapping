// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Image,
//   Alert,
//   ImageBackground,
// } from 'react-native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// const Login = ({ navigation }) => {
//   const [mobile, setMobile] = useState('');
//   const [error, setError] = useState('');

//   const handleLogin = async () => {
//     if (mobile.length !== 10) {
//       setError('Please enter a valid 10-digit mobile number.');
//       return;
//     }

//     try {
//       const response = await axios.post(
//         'http://apilmapping.pollfirst.in/api/AppLogin/login',
//         { mobileNo: mobile }
//       );

//       const data = response.data;

//       // debugger;
//       await AsyncStorage.setItem('isLoggedIn', 'true');
//       await AsyncStorage.setItem('userName', data.userName);
//       await AsyncStorage.setItem('userId', data.id.toString());
//       await AsyncStorage.setItem('mobileNo', data.mobileNo.toString());


//       Alert.alert('Login successful!', '', [
//         { text: 'OK', onPress: () => navigation.navigate('Dashboard') },
//       ]);
//     } catch (err) {
//       Alert.alert('Login failed', err.response?.data?.message || 'Please try again.');
//     }
//   };

//   return (
//     <ImageBackground
//       source={require('../assets/bacground-map.jpg')}
//       style={styles.container}
//       resizeMode="cover"
//     >
//       <View style={styles.overlay}>
//         <View style={styles.form}>
//           <Image
//             source={require('../assets/locality-mapping-logo.png')}
//             style={styles.logo}
//             resizeMode="contain"
//           />
//           <Text style={styles.label}>Mobile Number</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter 10-digit mobile number"
//             value={mobile}
//             onChangeText={setMobile}
//             keyboardType="numeric"
//             maxLength={10}
//           />
//           {error ? <Text style={styles.error}>{error}</Text> : null}
//           <TouchableOpacity style={styles.button} onPress={handleLogin}>
//             <Text style={styles.buttonText}>Login</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </ImageBackground>
//   );
// };

// export default Login;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     width: '100%',
//     height: '100%',
//   },
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent overlay
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 20,
//   },
//   form: {
//     width: '100%',
//     backgroundColor: '#fff',
//     borderRadius: 20,
//     padding: 20,
//     elevation: 5,
//   },
//   logo: {
//     width: '80%',
//     height: 100,
//     marginBottom: 20,
//     alignSelf: 'center',
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 8,
//     color: '#333',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 10,
//   },
//   button: {
//     backgroundColor: '#2563eb',
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontWeight: '600',
//     fontSize: 16,
//   },
//   error: {
//     color: 'red',
//     marginBottom: 10,
//   },
// });


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ImageBackground,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

import {
  getDB,
  createLoginTable,
  insertLogin,
  getUnsyncedLogins,
  markLoginAsSynced,
} from '../utils/Sqlite'; 

const Login = ({ navigation }) => {
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const setup = async () => {
      const db = await getDB();
      await createLoginTable(db);
      startNetworkListener(db);
    };
    setup();
  }, []);

  const startNetworkListener = (db) => {
    NetInfo.addEventListener(async (state) => {
      if (state.isConnected) {
        const unsynced = await getUnsyncedLogins(db);
        for (const row of unsynced) {
          try {
            const response = await axios.post(
              'http://apilmapping.pollfirst.in/api/AppLogin/login',
              { mobileNo: row.mobile }
            );

            const data = response.data;

            await AsyncStorage.setItem('isLoggedIn', 'true');
            await AsyncStorage.setItem('userName', data.userName);
            await AsyncStorage.setItem('userId', data.id.toString());
            await AsyncStorage.setItem('mobileNo', data.mobileNo.toString());

            await markLoginAsSynced(db, row.id);
            navigation.navigate('Dashboard');
          } catch (e) {
            console.log('Auto-sync failed for login:', e.message);
          }
        }
      }
    });
  };

  const handleLogin = async () => {
    if (mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const net = await NetInfo.fetch();
    const db = await getDB();

    if (net.isConnected) {
      try {
        const response = await axios.post(
          'http://apilmapping.pollfirst.in/api/AppLogin/login',
          { mobileNo: mobile }
        );

        const data = response.data;

        await AsyncStorage.setItem('isLoggedIn', 'true');
        await AsyncStorage.setItem('userName', data.userName);
        await AsyncStorage.setItem('userId', data.id.toString());
        await AsyncStorage.setItem('mobileNo', data.mobileNo.toString());

        Alert.alert('Login successful!', '', [
          { text: 'OK', onPress: () => navigation.navigate('Dashboard') },
        ]);
      } catch (err) {
        Alert.alert('Login failed', err.response?.data?.message || 'Please try again.');
      }
    } else {
      // Offline – Save login request locally
      await insertLogin(db, mobile);
      Alert.alert(
        'Offline Mode',
        'You are offline. Login will be processed once internet is back.'
      );
    }
  };

  return (
    <ImageBackground
      source={require('../assets/bacground-map.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.form}>
          <Image
            source={require('../assets/locality-mapping-logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.label}>Mobile Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter 10-digit mobile number"
            value={mobile}
            onChangeText={setMobile}
            keyboardType="numeric"
            maxLength={10}
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent overlay
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  form: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },
  logo: {
    width: '80%',
    height: 100,
    marginBottom: 20,
    alignSelf: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
});
