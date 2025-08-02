// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   TouchableOpacity,
//   Alert,
//   StyleSheet,
//   ActivityIndicator,
//   Modal,
//   FlatList,
// } from 'react-native';
// import axios from 'axios';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const S_10 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const locationName = route.params?.location;
//   const locId = route.params?.village;

//   const [villageName, setVillageName] = useState('');
//   const [workers, setWorkers] = useState([
//     { id: 0, party: '', name: '', community: '', gender: '', age: '', mobile: '', impact: '' },
//   ]);
//   const [loading, setLoading] = useState(false);

//   const [dropdownModal, setDropdownModal] = useState({ index: null, field: '', visible: false });
//   const [dropdownOptions, setDropdownOptions] = useState([]);

//   const partyOptions = ['BJD', 'BJP', 'INC', 'others'];
//   const genderOptions = ['Male', 'Female'];
//   const impactOptions = ['High', 'Mid', 'Low'];

//   useEffect(() => {
//     if (!locId) return;

//     axios.get(`http://apilmapping.pollfirst.in/api/TblS12/GetByLocId?locId=${locId}`)
//       .then(res => {
//         const mapped = res.data.map(worker => ({
//           id: worker.id || 0,
//           party: worker.party || '',
//           name: worker.worker_Name || '',
//           community: worker.community || '',
//           gender: worker.gender || '',
//           age: worker.age || '',
//           mobile: worker.mobile || '',
//           impact: worker.effect || '',
//         }));
//         setWorkers(mapped.length ? mapped : workers);
//       })
//       .catch(console.error);

//     axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
//       .then(res => setVillageName(res.data))
//       .catch(console.error);
//   }, [locId]);

//   const handleChange = (index, field, value) => {
//     const updated = [...workers];
//     updated[index][field] = value;
//     setWorkers(updated);
//   };

//   const addMore = () => {
//     setWorkers([...workers, { id: 0, party: '', name: '', community: '', gender: '', age: '', mobile: '', impact: '' }]);
//   };

//   const handleUpdate = async () => {
//     const filtered = workers.filter(w => Object.values(w).some(val => val));
//     if (filtered.length === 0) return Alert.alert('No Data', 'Please enter at least one worker detail before saving.');

//     const payload = filtered.map(w => ({
//       id: w.id || 0,
//       aC_Name: locationName,
//       village_Name: villageName,
//       loc_ID: locId,
//       party: w.party,
//       worker_Name: w.name,
//       community: w.community,
//       gender: w.gender,
//       age: w.age,
//       mobile: w.mobile,
//       effect: w.impact,
//     }));

//     try {
//       setLoading(true);
//       await axios.post('http://apilmapping.pollfirst.in/api/TblS12/InsertOrUpdate', payload);
//       Alert.alert('Success', 'Data saved successfully.');
//     } catch (err) {
//       console.error(err);
//       Alert.alert('Error', 'Failed to save data.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNext = async () => {
//     await handleUpdate();
//     navigation.navigate('S_11', { location: locationName, village: locId });
//   };

//   const openDropdown = (index, field, options) => {
//     setDropdownOptions(options);
//     setDropdownModal({ index, field, visible: true });
//   };

//   const handleSelectOption = (option) => {
//     handleChange(dropdownModal.index, dropdownModal.field, option);
//     setDropdownModal({ ...dropdownModal, visible: false });
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>Main workers of all political parties</Text>

//       {workers.map((worker, i) => (
//         <View key={i} style={styles.card}>
//           <Text style={styles.subHeader}>Form {i + 1}</Text>

//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => openDropdown(i, 'party', partyOptions)}>
//             <Text style={styles.dropdownText}>{worker.party || 'Select Party'}</Text>
//           </TouchableOpacity>

//           <TextInput
//             placeholder="Name"
//             style={styles.input}
//             value={worker.name}
//             onChangeText={(val) => handleChange(i, 'name', val)}
//           />

//           <TextInput
//             placeholder="Community"
//             style={styles.input}
//             value={worker.community}
//             onChangeText={(val) => handleChange(i, 'community', val)}
//           />

//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => openDropdown(i, 'gender', genderOptions)}>
//             <Text style={styles.dropdownText}>{worker.gender || 'Select Gender'}</Text>
//           </TouchableOpacity>

//           <TextInput
//             placeholder="Age"
//             style={styles.input}
//             value={worker.age}
//             keyboardType="numeric"
//             onChangeText={(val) => handleChange(i, 'age', val)}
//           />

//           <TextInput
//             placeholder="Mobile"
//             style={styles.input}
//             value={worker.mobile}
//             keyboardType="numeric"
//             onChangeText={(val) => handleChange(i, 'mobile', val)}
//           />

//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => openDropdown(i, 'impact', impactOptions)}>
//             <Text style={styles.dropdownText}>{worker.impact || 'Select Impact'}</Text>
//           </TouchableOpacity>
//         </View>
//       ))}

//       {loading && <ActivityIndicator size="large" color="#1e40af" />}

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.button} onPress={addMore}>
//           <Text style={styles.buttonText}>Add More</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.button} onPress={handleUpdate}>
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.button, { backgroundColor: '#1e40af' }]} onPress={handleNext}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Dropdown Modal */}
//       <Modal visible={dropdownModal.visible} transparent animationType="slide">
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalBox}>
//             <FlatList
//               data={dropdownOptions}
//               keyExtractor={(item, index) => index.toString()}
//               renderItem={({ item }) => (
//                 <TouchableOpacity onPress={() => handleSelectOption(item)}>
//                   <Text style={styles.option}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//             />
//             <TouchableOpacity onPress={() => setDropdownModal({ ...dropdownModal, visible: false })}>
//               <Text style={styles.closeText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: '#f9fafb',
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     color: '#1e40af',
//     textAlign: "center"
//   },
//   subHeader: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 8,
//   },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 12,
//     marginBottom: 16,
//     elevation: 3,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#cbd5e1',
//     borderRadius: 6,
//     padding: 10,
//     marginBottom: 10,
//     fontSize: 14,
//   },
//   dropdown: {
//     borderWidth: 1,
//     borderColor: '#cbd5e1',
//     borderRadius: 6,
//     padding: 10,
//     marginBottom: 10,
//     backgroundColor: '#f3f4f6',
//   },
//   dropdownText: {
//     fontSize: 14,
//     color: '#1f2937',
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     gap: 10,
//   },
//   button: {
//     flexGrow: 1,
//     backgroundColor: '#f59e0b',
//     padding: 12,
//     margin: 4,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: 'white',
//     fontWeight: 'bold',
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   modalBox: {
//     backgroundColor: 'white',
//     borderRadius: 10,
//     padding: 20,
//     width: '100%',
//     maxHeight: '70%',
//   },
//   option: {
//     padding: 12,
//     fontSize: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e5e7eb',
//   },
//   closeText: {
//     marginTop: 12,
//     color: 'red',
//     textAlign: 'center',
//     fontWeight: '600',
//   },
// });

// export default S_10;



import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
  Modal,
  FlatList,
} from 'react-native';
import axios from 'axios';
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from '@react-navigation/native';

import {
  getDB,
  createS10Table,
  saveS10Local,
  getUnsyncedS10Data,
  markS10AsSynced
} from '../utils/Sqlite'; 

const S_10 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const locationName = route.params?.location;
  const locId = route.params?.village;

  const [villageName, setVillageName] = useState('');
  const [workers, setWorkers] = useState([
    { id: 0, party: '', name: '', community: '', gender: '', age: '', mobile: '', impact: '' },
  ]);
  const [loading, setLoading] = useState(false);

  const [dropdownModal, setDropdownModal] = useState({ index: null, field: '', visible: false });
  const [dropdownOptions, setDropdownOptions] = useState([]);

  const partyOptions = ['BJD', 'BJP', 'INC', 'others'];
  const genderOptions = ['Male', 'Female'];
  const impactOptions = ['High', 'Mid', 'Low'];

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS10Table(db);

      const net = await NetInfo.fetch();

      if (net.isConnected) {
        try {
          const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblS12/GetByLocId?locId=${locId}`);
          const mapped = res.data.map(worker => ({
            id: worker.id || 0,
            party: worker.party || '',
            name: worker.worker_Name || '',
            community: worker.community || '',
            gender: worker.gender || '',
            age: worker.age || '',
            mobile: worker.mobile || '',
            impact: worker.effect || '',
          }));
          setWorkers(mapped.length ? mapped : workers);
        } catch (err) {
          console.error("API Error:", err);
        }

        try {
          const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
          setVillageName(res.data);
        } catch (err) {
          console.error("Village Error:", err);
        }
      } else {
        // You can load from SQLite if needed here
      }
    };

    loadData();
  }, [locId]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(async (state) => {
      if (state.isConnected) {
        const db = await getDB();
        const unsynced = await getUnsyncedS10Data(db);
        if (unsynced.length) {
          const payload = unsynced.map(u => ({
            id: 0,
            aC_Name: u.aC_Name,
            village_Name: u.village_Name,
            loc_ID: u.loc_ID,
            party: u.party,
            worker_Name: u.worker_Name,
            community: u.community,
            gender: u.gender,
            age: u.age,
            mobile: u.mobile,
            effect: u.effect,
          }));

          try {
            await axios.post('http://apilmapping.pollfirst.in/api/TblS12/InsertOrUpdate', payload);
            for (const u of unsynced) {
              const rowId = `${u.loc_ID}_${u.party}_${u.worker_Name}_${u.mobile}`;
              await markS10AsSynced(db, rowId);
            }
          } catch (e) {
            console.log("Sync failed", e);
          }
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (index, field, value) => {
    const updated = [...workers];
    updated[index][field] = value;
    setWorkers(updated);
  };

  const addMore = () => {
    setWorkers([...workers, { id: 0, party: '', name: '', community: '', gender: '', age: '', mobile: '', impact: '' }]);
  };

  const handleUpdate = async () => {
    const filtered = workers.filter(w => Object.values(w).some(val => val));
    if (filtered.length === 0) return Alert.alert('No Data', 'Please enter at least one worker detail before saving.');

    const payload = filtered.map(w => ({
      id: w.id || 0,
      aC_Name: locationName,
      village_Name: villageName,
      loc_ID: locId,
      party: w.party,
      worker_Name: w.name,
      community: w.community,
      gender: w.gender,
      age: w.age,
      mobile: w.mobile,
      effect: w.impact,
    }));

    const db = await getDB();
    const net = await NetInfo.fetch();

    try {
      setLoading(true);

      if (net.isConnected) {
        await axios.post('http://apilmapping.pollfirst.in/api/TblS12/InsertOrUpdate', payload);
        await saveS10Local(db, payload);
        for (const p of payload) {
          const rowId = `${p.loc_ID}_${p.party}_${p.worker_Name}_${p.mobile}`;
          await markS10AsSynced(db, rowId);
        }
        Alert.alert('Success', 'Data saved successfully.');
      } else {
        await saveS10Local(db, payload);
        Alert.alert('Offline', 'Data saved locally. Will sync when online.');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to save data.');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    await handleUpdate();
    navigation.navigate('S_11', { location: locationName, village: locId });
  };

  const openDropdown = (index, field, options) => {
    setDropdownOptions(options);
    setDropdownModal({ index, field, visible: true });
  };

  const handleSelectOption = (option) => {
    handleChange(dropdownModal.index, dropdownModal.field, option);
    setDropdownModal({ ...dropdownModal, visible: false });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Main workers of all political parties</Text>

      {workers.map((worker, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.subHeader}>Form {i + 1}</Text>

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openDropdown(i, 'party', partyOptions)}>
            <Text style={styles.dropdownText}>{worker.party || 'Select Party'}</Text>
          </TouchableOpacity>

          <TextInput
            placeholder="Name"
            style={styles.input}
            value={worker.name}
            onChangeText={(val) => handleChange(i, 'name', val)}
          />

          <TextInput
            placeholder="Community"
            style={styles.input}
            value={worker.community}
            onChangeText={(val) => handleChange(i, 'community', val)}
          />

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openDropdown(i, 'gender', genderOptions)}>
            <Text style={styles.dropdownText}>{worker.gender || 'Select Gender'}</Text>
          </TouchableOpacity>

          <TextInput
            placeholder="Age"
            style={styles.input}
            value={worker.age}
            keyboardType="numeric"
            onChangeText={(val) => handleChange(i, 'age', val)}
          />

          <TextInput
            placeholder="Mobile"
            style={styles.input}
            value={worker.mobile}
            keyboardType="numeric"
            onChangeText={(val) => handleChange(i, 'mobile', val)}
          />

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openDropdown(i, 'impact', impactOptions)}>
            <Text style={styles.dropdownText}>{worker.impact || 'Select Impact'}</Text>
          </TouchableOpacity>
        </View>
      ))}

      {loading && <ActivityIndicator size="large" color="#1e40af" />}

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={addMore}>
          <Text style={styles.buttonText}>Add More</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#1e40af' }]} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={dropdownModal.visible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <FlatList
              data={dropdownOptions}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity onPress={() => handleSelectOption(item)}>
                  <Text style={styles.option}>{item}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity onPress={() => setDropdownModal({ ...dropdownModal, visible: false })}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f9fafb',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1e40af',
    textAlign: "center"
  },
  subHeader: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    elevation: 3,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    fontSize: 14,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#f3f4f6',
  },
  dropdownText: {
    fontSize: 14,
    color: '#1f2937',
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  button: {
    flexGrow: 1,
    backgroundColor: '#f59e0b',
    padding: 12,
    margin: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalBox: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    width: '100%',
    maxHeight: '70%',
  },
  option: {
    padding: 12,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  closeText: {
    marginTop: 12,
    color: 'red',
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default S_10;
