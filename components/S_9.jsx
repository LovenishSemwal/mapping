// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ActivityIndicator,
//   Modal,
// } from 'react-native';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const groupOptions = ['Gen', 'OBC', 'SC', 'ST', 'Others'];
// const partyOptions = ['BJD', 'BJP', 'INC', 'Others'];

// const S_9 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const locationName = route.params?.location;
//   const locId = route.params?.village;

//   const [entries, setEntries] = useState([]);
//   const [villageName, setVillageName] = useState('');
//   const [loading, setLoading] = useState(false);
// //   const [groupDropdownIndex, setGroupDropdownIndex] = useState(null);
// //   const [partyDropdownIndex, setPartyDropdownIndex] = useState({});
//   const [dropdownVisible, setDropdownVisible] = useState(false);
//   const [dropdownType, setDropdownType] = useState('');
//   const [dropdownOptions, setDropdownOptions] = useState([]);
//   const [selectedEntryIndex, setSelectedEntryIndex] = useState(null);
//   const [selectedPartyField, setSelectedPartyField] = useState('');

//   useEffect(() => {
//     const fetchVillageName = async () => {
//       try {
//         const res = await fetch(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
//         const text = await res.text();
//         setVillageName(text);
//       } catch (err) {
//         console.error('Failed to fetch village name:', err);
//       }
//     };
//     if (locId) fetchVillageName();
//   }, [locId]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch(`http://apilmapping.pollfirst.in/api/TblS10?locId=${locId}`);
//         const data = await res.json();
//         if (data.success) {
//           const formattedData = data.data.map((item) => ({
//             id: item.id || 0,
//             group: item.category || '',
//             community: item.community || '',
//             totalFamilies: item.vote || '',
//             person1: item.imp_Name_1 !== '0' ? item.imp_Name_1 : '',
//             mobile1: item.imp_Mobile_1 !== '0' ? item.imp_Mobile_1 : '',
//             leaning1: item.party || '',
//             person2: item.imp_Name_2 !== '0' ? item.imp_Name_2 : '',
//             mobile2: item.imp_Mobile_2 !== '0' ? item.imp_Mobile_2 : '',
//             leaning2: item.party_2 || '',
//             person3: item.imp_Name_3 !== '0' ? item.imp_Name_3 : '',
//             mobile3: item.imp_Mobile_3 !== '0' ? item.imp_Mobile_3 : '',
//             leaning3: item.party_3 || '',
//           }));
//           setEntries(formattedData);
//         }
//       } catch (error) {
//         console.error('Error fetching data:', error);
//       }
//     };
//     if (locId) fetchData();
//   }, [locId]);

//   const handleChange = (index, field, value) => {
//     const updatedEntries = [...entries];
//     updatedEntries[index][field] = value;
//     setEntries(updatedEntries);
//   };

//   const openDropdown = (index, field, type) => {
//     setDropdownOptions(type === 'group' ? groupOptions : partyOptions);
//     setDropdownType(type);
//     setSelectedEntryIndex(index);
//     setSelectedPartyField(field);
//     setDropdownVisible(true);
//   };

//   const selectDropdownOption = (option) => {
//     if (dropdownType === 'group') {
//       handleChange(selectedEntryIndex, 'group', option);
//     } else {
//       handleChange(selectedEntryIndex, selectedPartyField, option);
//     }
//     setDropdownVisible(false);
//   };

//   const addMore = () => {
//     setEntries([
//       ...entries,
//       {
//         id: 0,
//         group: '',
//         community: '',
//         totalFamilies: '',
//         person1: '',
//         mobile1: '',
//         leaning1: '',
//         person2: '',
//         mobile2: '',
//         leaning2: '',
//         person3: '',
//         mobile3: '',
//         leaning3: '',
//       },
//     ]);
//   };

//   const handleSubmit = async () => {
//     const payload = entries.map((entry) => ({
//       id: entry.id || 0,
//       loc_ID: locId,
//       ac_Name: locationName,
//       village_Name: villageName,
//       category: entry.group.trim(),
//       community: entry.community.trim(),
//       vote: entry.totalFamilies.trim(),
//       imp_Name_1: entry.person1.trim(),
//       imp_Mobile_1: entry.mobile1.trim(),
//       party: entry.leaning1,
//       imp_Name_2: entry.person2.trim(),
//       imp_Mobile_2: entry.mobile2.trim(),
//       party_2: entry.leaning2,
//       imp_Name_3: entry.person3.trim(),
//       imp_Mobile_3: entry.mobile3.trim(),
//       party_3: entry.leaning3,
//     }));

//     try {
//       const res = await fetch('http://apilmapping.pollfirst.in/api/TblS10/InsertOrUpdate', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });
//       const result = await res.json();
//       if (result.success) {
//         Alert.alert('Success', 'Data saved successfully!');
//         return true;
//       } else {
//         Alert.alert('Error', 'Error saving data!');
//         return false;
//       }
//     } catch (error) {
//       console.error('Submission error:', error);
//       Alert.alert('Failed', 'Failed to save data. Please try again.');
//       return false;
//     }
//   };

//   const handleNext = async () => {
//     const success = await handleSubmit();
//     if (success) {
//       navigation.navigate('S_10', {
//         location: locationName,
//         village: locId,
//       });
//     }
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.header}>Communities and Important People</Text>
//       {loading && <ActivityIndicator size="large" color="blue" />}

//       {entries.map((entry, idx) => (
//         <View key={idx} style={styles.card}>
//           <Text style={styles.label}>1. Group</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => openDropdown(idx, 'group', 'group')}
//           >
//             <Text style={styles.dropdownText}>{entry.group || 'Select Group'}</Text>
//           </TouchableOpacity>

//           <Text style={styles.label}>2. Community</Text>
//           <TextInput
//             style={styles.input}
//             value={entry.community}
//             onChangeText={(value) => handleChange(idx, 'community', value)}
//           />

//           <Text style={styles.label}>3. Total Families & Votes</Text>
//           <TextInput
//             style={styles.input}
//             value={entry.totalFamilies}
//             onChangeText={(value) => handleChange(idx, 'totalFamilies', value)}
//           />

//           {[1, 2, 3].map((num) => (
//             <View key={num}>
//               <Text style={styles.label}>{`Important Person ${num}`}</Text>
//               <TextInput
//                 style={styles.input}
//                 value={entry[`person${num}`]}
//                 onChangeText={(value) => handleChange(idx, `person${num}`, value)}
//               />

//               <Text style={styles.label}>Mobile</Text>
//               <TextInput
//                 style={styles.input}
//                 keyboardType="number-pad"
//                 value={entry[`mobile${num}`]}
//                 onChangeText={(value) => handleChange(idx, `mobile${num}`, value)}
//               />

//               <Text style={styles.label}>Political Leaning</Text>
//               <TouchableOpacity
//                 style={styles.dropdown}
//                 onPress={() => openDropdown(idx, `leaning${num}`, 'party')}
//               >
//                 <Text style={styles.dropdownText}>{entry[`leaning${num}`] || 'Select Party'}</Text>
//               </TouchableOpacity>
//             </View>
//           ))}
//         </View>
//       ))}

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.buttonAdd} onPress={addMore}>
//           <Text style={styles.buttonText}>Add More</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.buttonUpdate} onPress={handleSubmit}>
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.buttonBack} onPress={() => navigation.goBack()}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.buttonNext} onPress={handleNext}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>

//       <Modal visible={dropdownVisible} transparent animationType="fade">
//         <TouchableOpacity style={styles.modalOverlay} onPress={() => setDropdownVisible(false)}>
//           <View style={styles.modalBox}>
//             {dropdownOptions.map((option, index) => (
//               <TouchableOpacity key={index} onPress={() => selectDropdownOption(option)}>
//                 <Text style={styles.modalItem}>{option}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </TouchableOpacity>
//       </Modal>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: '#fff',
//     flex: 1,
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#1d4ed8',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   card: {
//     backgroundColor: '#f3f4f6',
//     padding: 12,
//     borderRadius: 10,
//     marginBottom: 16,
//   },
//   label: {
//     fontWeight: '600',
//     marginTop: 8,
//     marginBottom: 4,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     paddingHorizontal: 10,
//     paddingVertical: 8,
//     backgroundColor: '#fff',
//   },
//   dropdown: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     padding: 10,
//     backgroundColor: '#fff',
//   },
//   dropdownText: {
//     fontSize: 16,
//     color: '#111827',
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: 16,
//     marginBottom: 26,
//   },
//   buttonAdd: {
//     backgroundColor: '#16a34a',
//     padding: 10,
//     borderRadius: 6,
//     marginBottom: 8,
//     flexGrow: 1,
//     marginHorizontal: 4,
//   },
//   buttonUpdate: {
//     backgroundColor: '#eab308',
//     padding: 10,
//     borderRadius: 6,
//     marginBottom: 8,
//     flexGrow: 1,
//     marginHorizontal: 4,
//   },
//   buttonBack: {
//     backgroundColor: '#6b7280',
//     padding: 10,
//     borderRadius: 6,
//     marginBottom: 8,
//     flexGrow: 1,
//     marginHorizontal: 4,
//   },
//   buttonNext: {
//     backgroundColor: '#2563eb',
//     padding: 10,
//     borderRadius: 6,
//     marginBottom: 8,
//     flexGrow: 1,
//     marginHorizontal: 4,
//   },
//   buttonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontWeight: '600',
//   },
//   modalOverlay: {
//     flex: 1,
//     justifyContent: 'center',
//     backgroundColor: 'rgba(0,0,0,0.4)',
//   },
//   modalBox: {
//     backgroundColor: '#fff',
//     marginHorizontal: 30,
//     borderRadius: 8,
//     padding: 10,
//     elevation: 5,
//   },
//   modalItem: {
//     fontSize: 16,
//     padding: 10,
//     borderBottomColor: '#ccc',
//     borderBottomWidth: 1,
//   },
// });

// export default S_9;



import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import {
  getDB,
  createS9Table,
  saveS9Local,
  getUnsyncedS9Data,
  markS9AsSynced,
} from '../utils/Sqlite'; // adjust this import path as needed

const groupOptions = ['Gen', 'OBC', 'SC', 'ST', 'Others'];
const partyOptions = ['BJD', 'BJP', 'INC', 'Others'];

const S_9 = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const locationName = route.params?.location;
  const locId = route.params?.village;

  const [entries, setEntries] = useState([]);
  const [villageName, setVillageName] = useState('');
  const [loading, setLoading] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownType, setDropdownType] = useState('');
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [selectedEntryIndex, setSelectedEntryIndex] = useState(null);
  const [selectedPartyField, setSelectedPartyField] = useState('');

  useEffect(() => {
    const fetchVillageName = async () => {
      const net = await NetInfo.fetch();
      if (!net.isConnected) {
        console.log('Offline: Skipping village name fetch');
        return;
      }

      try {
        const res = await fetch(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
        const text = await res.text();
        setVillageName(text);
      } catch (err) {
        console.error('Failed to fetch village name:', err);
      }
    };

    const init = async () => {
      const db = await getDB();
      await createS9Table(db);
    };

    if (locId) {
      fetchVillageName();
      init();
    }
  }, [locId]);


  useEffect(() => {
    const fetchData = async () => {
      const net = await NetInfo.fetch();
      if (!net.isConnected) {
        console.log('Offline: Skipping S_9 fetch');
        return;
      }

      try {
        const res = await fetch(`http://apilmapping.pollfirst.in/api/TblS10?locId=${locId}`);
        const data = await res.json();
        if (data.success) {
          const formattedData = data.data.map((item) => ({
            id: item.id || 0,
            group: item.category || '',
            community: item.community || '',
            totalFamilies: item.vote || '',
            person1: item.imp_Name_1 !== '0' ? item.imp_Name_1 : '',
            mobile1: item.imp_Mobile_1 !== '0' ? item.imp_Mobile_1 : '',
            leaning1: item.party || '',
            person2: item.imp_Name_2 !== '0' ? item.imp_Name_2 : '',
            mobile2: item.imp_Mobile_2 !== '0' ? item.imp_Mobile_2 : '',
            leaning2: item.party_2 || '',
            person3: item.imp_Name_3 !== '0' ? item.imp_Name_3 : '',
            mobile3: item.imp_Mobile_3 !== '0' ? item.imp_Mobile_3 : '',
            leaning3: item.party_3 || '',
          }));
          setEntries(formattedData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    if (locId) fetchData();
  }, [locId]);


  const handleChange = (index, field, value) => {
    const updatedEntries = [...entries];
    updatedEntries[index][field] = value;
    setEntries(updatedEntries);
  };

  const openDropdown = (index, field, type) => {
    setDropdownOptions(type === 'group' ? groupOptions : partyOptions);
    setDropdownType(type);
    setSelectedEntryIndex(index);
    setSelectedPartyField(field);
    setDropdownVisible(true);
  };

  const selectDropdownOption = (option) => {
    if (dropdownType === 'group') {
      handleChange(selectedEntryIndex, 'group', option);
    } else {
      handleChange(selectedEntryIndex, selectedPartyField, option);
    }
    setDropdownVisible(false);
  };

  const addMore = () => {
    setEntries([
      ...entries,
      {
        id: 0,
        group: '',
        community: '',
        totalFamilies: '',
        person1: '',
        mobile1: '',
        leaning1: '',
        person2: '',
        mobile2: '',
        leaning2: '',
        person3: '',
        mobile3: '',
        leaning3: '',
      },
    ]);
  };

  const handleSubmit = async () => {
    const db = await getDB();

    const payload = entries.map((entry) => ({
      id: entry.id || 0,
      loc_ID: locId,
      ac_Name: locationName,
      village_Name: villageName,
      category: entry.group.trim(),
      community: entry.community.trim(),
      vote: entry.totalFamilies.trim(),
      imp_Name_1: entry.person1.trim(),
      imp_Mobile_1: entry.mobile1.trim(),
      party: entry.leaning1,
      imp_Name_2: entry.person2.trim(),
      imp_Mobile_2: entry.mobile2.trim(),
      party_2: entry.leaning2,
      imp_Name_3: entry.person3.trim(),
      imp_Mobile_3: entry.mobile3.trim(),
      party_3: entry.leaning3,
    }));

    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        const res = await fetch('http://apilmapping.pollfirst.in/api/TblS10/InsertOrUpdate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const result = await res.json();
        if (result.success) {
          Alert.alert('Success', 'Data synced with server.');
          await saveS9Local(db, payload);
          await markS9AsSynced(db, locId);
          return true;
        } else {
          throw new Error('API error');
        }
      } catch (error) {
        await saveS9Local(db, payload);
        Alert.alert('Saved Locally', 'Could not sync. Data saved offline.');
        return true;
      }
    } else {
      await saveS9Local(db, payload);
      Alert.alert('Offline', 'Data saved locally and will sync when online.');
      return true;
    }
  };

  const handleNext = async () => {
    const success = await handleSubmit();
    if (success) {
      navigation.navigate('S_10', {
        location: locationName,
        village: locId,
      });
    }
  };

  useEffect(() => {
    const syncUnsynced = async () => {
      const net = await NetInfo.fetch();
      if (!net.isConnected) return;

      const db = await getDB();
      const unsynced = await getUnsyncedS9Data(db);

      if (unsynced.length === 0) return;

      const groupedByLoc = {};
      unsynced.forEach((item) => {
        if (!groupedByLoc[item.loc_ID]) groupedByLoc[item.loc_ID] = [];
        groupedByLoc[item.loc_ID].push(item);
      });

      for (const locId in groupedByLoc) {
        try {
          const res = await fetch('http://apilmapping.pollfirst.in/api/TblS10/InsertOrUpdate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(groupedByLoc[locId]),
          });
          const result = await res.json();
          if (result.success) await markS9AsSynced(db, locId);
        } catch (err) {
          console.log(`Failed to sync S_9 data for loc ${locId}`);
        }
      }
    };

    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });

    return unsubscribe;
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Communities and Important People</Text>
      {loading && <ActivityIndicator size="large" color="blue" />}

      {entries.map((entry, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.label}>1. Group</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => openDropdown(idx, 'group', 'group')}
          >
            <Text style={styles.dropdownText}>{entry.group || 'Select Group'}</Text>
          </TouchableOpacity>

          <Text style={styles.label}>2. Community</Text>
          <TextInput
            style={styles.input}
            value={entry.community}
            onChangeText={(value) => handleChange(idx, 'community', value)}
          />

          <Text style={styles.label}>3. Total Families & Votes</Text>
          <TextInput
            style={styles.input}
            value={entry.totalFamilies}
            onChangeText={(value) => handleChange(idx, 'totalFamilies', value)}
          />

          {[1, 2, 3].map((num) => (
            <View key={num}>
              <Text style={styles.label}>{`Important Person ${num}`}</Text>
              <TextInput
                style={styles.input}
                value={entry[`person${num}`]}
                onChangeText={(value) => handleChange(idx, `person${num}`, value)}
              />

              <Text style={styles.label}>Mobile</Text>
              <TextInput
                style={styles.input}
                keyboardType="number-pad"
                value={entry[`mobile${num}`]}
                onChangeText={(value) => handleChange(idx, `mobile${num}`, value)}
              />

              <Text style={styles.label}>Political Leaning</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => openDropdown(idx, `leaning${num}`, 'party')}
              >
                <Text style={styles.dropdownText}>{entry[`leaning${num}`] || 'Select Party'}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ))}

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.buttonAdd} onPress={addMore}>
          <Text style={styles.buttonText}>Add More</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonUpdate} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonBack} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonNext} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={dropdownVisible} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setDropdownVisible(false)}>
          <View style={styles.modalBox}>
            {dropdownOptions.map((option, index) => (
              <TouchableOpacity key={index} onPress={() => selectDropdownOption(option)}>
                <Text style={styles.modalItem}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
    flex: 1,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1d4ed8',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
  },
  label: {
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 16,
    color: '#111827',
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
    marginBottom: 26,
  },
  buttonAdd: {
    backgroundColor: '#16a34a',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8,
    flexGrow: 1,
    marginHorizontal: 4,
  },
  buttonUpdate: {
    backgroundColor: '#eab308',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8,
    flexGrow: 1,
    marginHorizontal: 4,
  },
  buttonBack: {
    backgroundColor: '#6b7280',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8,
    flexGrow: 1,
    marginHorizontal: 4,
  },
  buttonNext: {
    backgroundColor: '#2563eb',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8,
    flexGrow: 1,
    marginHorizontal: 4,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalBox: {
    backgroundColor: '#fff',
    marginHorizontal: 30,
    borderRadius: 8,
    padding: 10,
    elevation: 5,
  },
  modalItem: {
    fontSize: 16,
    padding: 10,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
});

export default S_9;
