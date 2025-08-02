// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Alert,
// } from 'react-native';
// import axios from 'axios';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const S_14 = () => {
//   const [villageName, setVillageName] = useState('');
//   const [entries, setEntries] = useState([
//     {
//       id: 0,
//       name: '',
//       community: '',
//       party: '',
//       gender: '',
//       age: '',
//       mobile: '',
//       whatsapp: '',
//     },
//   ]);

//   const navigation = useNavigation();
//   const route = useRoute();
//   const { village: locId, location: locationName } = route.params || {};

//   useEffect(() => {
//     if (locId) {
//       axios
//         .get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
//         .then((res) => setVillageName(res.data))
//         .catch((err) => console.error('Village name fetch error', err));
//     }
//   }, [locId]);

//   useEffect(() => {
//     if (locId) {
//       axios
//         .get(`http://apilmapping.pollfirst.in/api/TblS16/GetByLocId?locId=${locId}`)
//         .then((res) => {
//           const mapped = res.data.map((item) => ({
//             id: item.id || 0,
//             name: item.worker_Name || '',
//             community: item.community || '',
//             party: item.party || '',
//             gender: item.gender || '',
//             age: item.age || '',
//             mobile: item.mobile || '',
//             whatsapp: item.whatsapp || '',
//           }));
//           setEntries(mapped.length > 0 ? mapped : entries);
//         })
//         .catch((err) => console.error('Failed to fetch data', err));
//     }
//   }, [locId]);

//   const handleChange = (index, field, value) => {
//     const updated = [...entries];
//     updated[index][field] = value;
//     setEntries(updated);
//   };

//   const addMore = () => {
//     setEntries([
//       ...entries,
//       {
//         id: 0,
//         name: '',
//         community: '',
//         party: '',
//         gender: '',
//         age: '',
//         mobile: '',
//         whatsapp: '',
//       },
//     ]);
//   };

//   const handleUpdate = async (showAlert = true) => {
//     const payload = entries.map((entry) => ({
//       id: entry.id || 0,
//       Loc_ID: locId,
//       AC_Name: locationName || '',
//       Village_Name: villageName || '',
//       worker_Name: entry.name,
//       community: entry.community,
//       party: entry.party,
//       gender: entry.gender,
//       age: entry.age,
//       mobile: entry.mobile,
//       whatsapp: entry.whatsapp,
//     }));

//     try {
//       await axios.post('http://apilmapping.pollfirst.in/api/TblS16/InsertOrUpdate', payload);
//       if (showAlert) Alert.alert('Success', 'Data saved successfully!');
//       return true;
//     } catch (err) {
//       console.error('Save failed', err);
//       if (showAlert) Alert.alert('Error', 'Failed to save data.');
//       return false;
//     }
//   };

//   const handleNext = async () => {
//     const success = await handleUpdate(true);
//     if (success) {
//       navigation.navigate('S_15', { location: locationName, village: locId });
//     }
//   };

//   return (
//     <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
//       <Text style={styles.title}>Community Member Information</Text>
//       <Text style={styles.label}>AC Name: {locationName}</Text>
//       <Text style={styles.label}>Village: {villageName}</Text>

//       {entries.map((entry, index) => (
//         <View key={index} style={styles.card}>
//           <Text style={styles.cardTitle}>Form {index + 1}</Text>

//           <Text style={styles.label}>1. Name</Text>
//           <TextInput
//             style={styles.input}
//             value={entry.name}
//             onChangeText={(val) => handleChange(index, 'name', val)}
//           />

//           <Text style={styles.label}>2. Community</Text>
//           <TextInput
//             style={styles.input}
//             value={entry.community}
//             onChangeText={(val) => handleChange(index, 'community', val)}
//           />

//           <Text style={styles.label}>3. Party</Text>
//           <View style={styles.dropdownContainer}>
//             {['BJD', 'BJP', 'INC', 'others'].map((option) => (
//               <TouchableOpacity
//                 key={option}
//                 style={entry.party === option ? styles.selectedOption : styles.option}
//                 onPress={() => handleChange(index, 'party', option)}
//               >
//                 <Text>{option}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <Text style={styles.label}>4. Gender</Text>
//           <View style={styles.dropdownContainer}>
//             {['Male', 'Female'].map((option) => (
//               <TouchableOpacity
//                 key={option}
//                 style={entry.gender === option ? styles.selectedOption : styles.option}
//                 onPress={() => handleChange(index, 'gender', option)}
//               >
//                 <Text>{option}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <Text style={styles.label}>5. Age</Text>
//           <TextInput
//             style={styles.input}
//             keyboardType="numeric"
//             value={entry.age}
//             onChangeText={(val) => handleChange(index, 'age', val)}
//           />

//           <Text style={styles.label}>6. Mobile</Text>
//           <TextInput
//             style={styles.input}
//             keyboardType="phone-pad"
//             value={entry.mobile}
//             onChangeText={(val) => handleChange(index, 'mobile', val)}
//           />

//           <Text style={styles.label}>7. Whatsapp</Text>
//           <TextInput
//             style={styles.input}
//             keyboardType="phone-pad"
//             value={entry.whatsapp}
//             onChangeText={(val) => handleChange(index, 'whatsapp', val)}
//           />
//         </View>
//       ))}

//       <View style={styles.buttonGroup}>
//         <TouchableOpacity style={styles.btnGreen} onPress={addMore}>
//           <Text style={styles.btnText}>Add More</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.btnGray} onPress={() => navigation.goBack()}>
//           <Text style={styles.btnText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.btnYellow} onPress={() => handleUpdate(true)}>
//           <Text style={styles.btnText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.btnBlue} onPress={handleNext}>
//           <Text style={styles.btnText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
//   label: { marginTop: 10, fontWeight: '600' },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     padding: 8,
//     marginTop: 4,
//   },
//   card: {
//     borderWidth: 1,
//     borderColor: '#e5e7eb',
//     borderRadius: 10,
//     backgroundColor: '#f9fafb',
//     padding: 10,
//     marginBottom: 16,
//   },
//   cardTitle: {
//     fontWeight: 'bold',
//     color: '#2563eb',
//     fontSize: 16,
//     marginBottom: 6,
//   },
//   dropdownContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 10,
//     marginTop: 8,
//   },
//   option: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 6,
//     borderRadius: 5,
//     marginRight: 10,
//     marginBottom: 8,
//   },
//   selectedOption: {
//     borderWidth: 1,
//     borderColor: '#10b981',
//     backgroundColor: '#d1fae5',
//     padding: 6,
//     borderRadius: 5,
//     marginRight: 10,
//     marginBottom: 8,
//   },
//   buttonGroup: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     flexWrap: 'wrap',
//     marginTop: 20,
//   },
//   btnGreen: {
//     backgroundColor: '#16a34a',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 8,
//     flex: 1,
//     marginRight: 4,
//   },
//   btnGray: {
//     backgroundColor: '#6b7280',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 8,
//     flex: 1,
//     marginHorizontal: 4,
//   },
//   btnYellow: {
//     backgroundColor: '#facc15',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 8,
//     flex: 1,
//     marginHorizontal: 4,
//   },
//   btnBlue: {
//     backgroundColor: '#2563eb',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 8,
//     flex: 1,
//     marginLeft: 4,
//   },
//   btnText: {
//     textAlign: 'center',
//     fontWeight: 'bold',
//     color: 'white',
//   },
// });

// export default S_14;



import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import axios from 'axios';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  getDB,
  createS14Table,
  saveS14Local,
  getS14ByLocId,
  getUnsyncedS14Data,
  markS14AsSynced,
} from '../utils/Sqlite';

const S_14 = () => {
  const [villageName, setVillageName] = useState('');
  const [entries, setEntries] = useState([
    { id: 0, name: '', community: '', party: '', gender: '', age: '', mobile: '', whatsapp: '' },
  ]);
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();
  const route = useRoute();
  const { village: locId, location: locationName } = route.params || {};

  useEffect(() => {
    const load = async () => {
      const db = await getDB();
      await createS14Table(db);

      const net = await NetInfo.fetch();
      try {
        const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
        setVillageName(res.data);
      } catch {}

      if (net.isConnected) {
        try {
          const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblS16/GetByLocId?locId=${locId}`);
          const mapped = res.data.map((item) => ({
            id: item.id || 0,
            name: item.worker_Name || '',
            community: item.community || '',
            party: item.party || '',
            gender: item.gender || '',
            age: item.age || '',
            mobile: item.mobile || '',
            whatsapp: item.whatsapp || '',
          }));
          setEntries(mapped.length > 0 ? mapped : entries);
        } catch {
          Alert.alert('Error', 'Failed to fetch data from server.');
        }
      } else {
        const local = await getS14ByLocId(db, locId);
        if (local?.length > 0) setEntries(local);
      }

      setLoading(false);
    };

    load();
  }, [locId]);

  const handleChange = (index, field, value) => {
    const updated = [...entries];
    updated[index][field] = value;
    setEntries(updated);
  };

  const addMore = () => {
    setEntries([
      ...entries,
      { id: 0, name: '', community: '', party: '', gender: '', age: '', mobile: '', whatsapp: '' },
    ]);
  };

  const handleUpdate = async (showAlert = true) => {
    const db = await getDB();
    const net = await NetInfo.fetch();

    const payload = entries.map((entry) => ({
      id: entry.id || 0,
      Loc_ID: locId,
      AC_Name: locationName || '',
      Village_Name: villageName || '',
      worker_Name: entry.name,
      community: entry.community,
      party: entry.party,
      gender: entry.gender,
      age: entry.age,
      mobile: entry.mobile,
      whatsapp: entry.whatsapp,
    }));

    if (net.isConnected) {
      try {
        await axios.post('http://apilmapping.pollfirst.in/api/TblS16/InsertOrUpdate', payload);
        await saveS14Local(db, payload);
        await markS14AsSynced(db, locId);
        if (showAlert) Alert.alert('Success', 'Data synced with server.');
        return true;
      } catch {
        await saveS14Local(db, payload);
        if (showAlert) Alert.alert('Offline', 'Saved locally. Sync later.');
        return false;
      }
    } else {
      await saveS14Local(db, payload);
      if (showAlert) Alert.alert('Offline', 'Saved locally. Sync later.');
      return false;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS14Data(db);
    for (let item of unsynced) {
      try {
        await axios.post('http://apilmapping.pollfirst.in/api/TblS16/InsertOrUpdate', JSON.parse(item.json_data));
        await markS14AsSynced(db, item.loc_ID);
      } catch {
        console.log('Sync failed for:', item.loc_ID);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });
    return unsubscribe;
  }, []);

  const handleNext = async () => {
    const success = await handleUpdate(true);
    if (success) {
      navigation.navigate('S_15', { location: locationName, village: locId });
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      {/* your original unchanged UI code below */}
      <Text style={styles.title}>Community Member Information</Text>
      <Text style={styles.label}>AC Name: {locationName}</Text>
      <Text style={styles.label}>Village: {villageName}</Text>

      {entries.map((entry, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.cardTitle}>Form {index + 1}</Text>
          <Text style={styles.label}>1. Name</Text>
          <TextInput style={styles.input} value={entry.name} onChangeText={(val) => handleChange(index, 'name', val)} />
          <Text style={styles.label}>2. Community</Text>
          <TextInput style={styles.input} value={entry.community} onChangeText={(val) => handleChange(index, 'community', val)} />
          <Text style={styles.label}>3. Party</Text>
          <View style={styles.dropdownContainer}>
            {['BJD', 'BJP', 'INC', 'others'].map((option) => (
              <TouchableOpacity
                key={option}
                style={entry.party === option ? styles.selectedOption : styles.option}
                onPress={() => handleChange(index, 'party', option)}
              >
                <Text>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.label}>4. Gender</Text>
          <View style={styles.dropdownContainer}>
            {['Male', 'Female'].map((option) => (
              <TouchableOpacity
                key={option}
                style={entry.gender === option ? styles.selectedOption : styles.option}
                onPress={() => handleChange(index, 'gender', option)}
              >
                <Text>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.label}>5. Age</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={entry.age} onChangeText={(val) => handleChange(index, 'age', val)} />
          <Text style={styles.label}>6. Mobile</Text>
          <TextInput style={styles.input} keyboardType="phone-pad" value={entry.mobile} onChangeText={(val) => handleChange(index, 'mobile', val)} />
          <Text style={styles.label}>7. Whatsapp</Text>
          <TextInput style={styles.input} keyboardType="phone-pad" value={entry.whatsapp} onChangeText={(val) => handleChange(index, 'whatsapp', val)} />
        </View>
      ))}

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.btnGreen} onPress={addMore}>
          <Text style={styles.btnText}>Add More</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnGray} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnYellow} onPress={() => handleUpdate(true)}>
          <Text style={styles.btnText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnBlue} onPress={handleNext}>
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default S_14;

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  label: { marginTop: 10, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginTop: 4,
  },
  card: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    backgroundColor: '#f9fafb',
    padding: 10,
    marginBottom: 16,
  },
  cardTitle: {
    fontWeight: 'bold',
    color: '#2563eb',
    fontSize: 16,
    marginBottom: 6,
  },
  dropdownContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 8,
  },
  option: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 6,
    borderRadius: 5,
    marginRight: 10,
    marginBottom: 8,
  },
  selectedOption: {
    borderWidth: 1,
    borderColor: '#10b981',
    backgroundColor: '#d1fae5',
    padding: 6,
    borderRadius: 5,
    marginRight: 10,
    marginBottom: 8,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginTop: 20,
  },
  btnGreen: {
    backgroundColor: '#16a34a',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    flex: 1,
    marginRight: 4,
  },
  btnGray: {
    backgroundColor: '#6b7280',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  btnYellow: {
    backgroundColor: '#facc15',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  btnBlue: {
    backgroundColor: '#2563eb',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    flex: 1,
    marginLeft: 4,
  },
  btnText: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: 'white',
  },
});
