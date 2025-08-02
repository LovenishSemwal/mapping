// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   StyleSheet,
// } from 'react-native';
// import axios from 'axios';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const S_11 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { location, village } = route.params;

//   const [villageName, setVillageName] = useState('');
//   const [workers, setWorkers] = useState([]);

//   useEffect(() => {
//     if (village) {
//       axios.get(`http://apilmapping.pollfirst.in/api/TblS13/GetByLocId?locId=${village}`)
//         .then(res => {
//           const formatted = res.data.map(item => ({
//             id: item.id,
//             party: item.party,
//             name: item.worker_Name,
//             community: item.community,
//             gender: item.gender,
//             age: item.age,
//             mobile: item.mobile,
//             impact: item.effect,
//           }));
//           setWorkers(formatted);
//         })
//         .catch(() => Alert.alert('Error', 'Failed to load workers'));

//       axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${village}`)
//         .then(res => setVillageName(res.data))
//         .catch(() => Alert.alert('Error', 'Failed to load village name'));
//     }
//   }, [village]);

//   const handleChange = (index, field, value) => {
//     const updated = [...workers];
//     updated[index][field] = value;
//     setWorkers(updated);
//   };

//   const addMore = () => {
//     setWorkers([...workers, {
//       id: null,
//       party: '',
//       name: '',
//       community: '',
//       gender: '',
//       age: '',
//       mobile: '',
//       impact: ''
//     }]);
//   };

//   const handleUpdate = async () => {
//     const payload = workers.map(worker => ({
//       id: worker.id || 0,
//       loc_ID: village,
//       party: worker.party,
//       worker_Name: worker.name,
//       community: worker.community,
//       gender: worker.gender,
//       age: worker.age,
//       mobile: worker.mobile,
//       effect: worker.impact,
//       date_of_Update: new Date().toISOString(),
//       ac_Name: location,
//       village_Name: villageName,
//     }));

//     try {
//       await axios.post('http://apilmapping.pollfirst.in/api/TblS13/InsertOrUpdate', payload);
//       Alert.alert('Success', 'Data updated successfully');
//       return true;
//     } catch (err) {
//       console.error(err);
//       Alert.alert('Error', 'Failed to save data');
//       return false;
//     }
//   };

//   const handleNext = async () => {
//     const success = await handleUpdate();
//     if (success) {
//       navigation.navigate('S_12', { location, village });
//     }
//   };

//   const renderSelect = (label, value, options, onChange) => (
//     <View style={{ marginBottom: 10 }}>
//       <Text>{label}</Text>
//       <View style={styles.manualDropdownContainer}>
//         {options.map((opt) => (
//           <TouchableOpacity
//             key={opt}
//             style={[styles.optionBtn, value === opt && styles.selectedOption]}
//             onPress={() => onChange(opt)}>
//             <Text style={{ color: value === opt ? 'white' : 'black' }}>{opt}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//     </View>
//   );

//   return (
//     <ScrollView style={styles.container}>
//       <Text style={styles.header}>Workers Annoyed with their Parties</Text>

//       {workers.map((worker, index) => (
//         <View key={index} style={styles.card}>
//           <Text style={styles.cardHeader}>Form {index + 1}</Text>

//           {renderSelect("1. Party", worker.party, ["BJD", "BJP", "INC", "Others"],
//             (val) => handleChange(index, 'party', val))}

//           <TextInput
//             style={styles.input}
//             placeholder="2. Worker Name"
//             value={worker.name}
//             onChangeText={val => handleChange(index, 'name', val)}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="3. Community"
//             value={worker.community}
//             onChangeText={val => handleChange(index, 'community', val)}
//           />

//           {renderSelect("4. Gender", worker.gender, ["Male", "Female"],
//             (val) => handleChange(index, 'gender', val))}

//           <TextInput
//             style={styles.input}
//             placeholder="5. Age"
//             keyboardType="numeric"
//             value={worker.age?.toString()}
//             onChangeText={val => handleChange(index, 'age', val)}
//           />

//           <TextInput
//             style={styles.input}
//             placeholder="6. Mobile"
//             keyboardType="phone-pad"
//             value={worker.mobile}
//             onChangeText={val => handleChange(index, 'mobile', val)}
//           />

//           {renderSelect("7. Impact", worker.impact, ["High", "Mid", "Low"],
//             (val) => handleChange(index, 'impact', val))}
//         </View>
//       ))}

//       <View style={styles.btnRow}>
//         <TouchableOpacity style={styles.btn} onPress={addMore}>
//           <Text style={styles.btnText}>Add More</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.btn, { backgroundColor: 'gray' }]} onPress={() => navigation.goBack()}>
//           <Text style={styles.btnText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.btn, { backgroundColor: 'orange' }]} onPress={handleUpdate}>
//           <Text style={styles.btnText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.btn, { backgroundColor: 'blue' }]} onPress={handleNext}>
//           <Text style={styles.btnText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#1d4ed8',
//     marginBottom: 12,
//     textAlign: "center"
//   },
//   card: {
//     padding: 12,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     marginBottom: 16,
//     backgroundColor: '#f9f9f9'
//   },
//   cardHeader: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 8
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 6,
//     padding: 8,
//     marginBottom: 10
//   },
//   manualDropdownContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     marginVertical: 6,
//     gap: 6,
//   },
//   optionBtn: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     paddingHorizontal: 10,
//     paddingVertical: 6,
//     borderRadius: 6,
//     marginRight: 6,
//     marginBottom: 6,
//   },
//   selectedOption: {
//     backgroundColor: '#1d4ed8',
//     borderColor: '#1d4ed8',
//   },
//   btnRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     marginTop: 16,
//     gap: 8,
//     marginBottom:26
//   },
//   btn: {
//     padding: 10,
//     borderRadius: 6,
//     backgroundColor: 'green',
//     flex: 1,
//     alignItems: 'center',
//     marginHorizontal: 4
//   },
//   btnText: {
//     color: 'white',
//     fontWeight: 'bold'
//   }
// });

// export default S_11;


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import {
  getDB,
  createS11Table,
  saveS11Local,
  getS11ByLocId,
  getUnsyncedS11Data,
  markS11AsSynced,
} from '../utils/Sqlite'; 

const S_11 = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { location, village } = route.params;

  const [villageName, setVillageName] = useState('');
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS11Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await fetch(`http://apilmapping.pollfirst.in/api/TblS13/GetByLocId?locId=${village}`);
          const data = await res.json();
          const formatted = data.map(item => ({
            id: item.id,
            party: item.party,
            name: item.worker_Name,
            community: item.community,
            gender: item.gender,
            age: item.age,
            mobile: item.mobile,
            impact: item.effect,
          }));
          setWorkers(formatted);
        } catch {
          Alert.alert('Error', 'Failed to load workers');
        }

        try {
          const res2 = await fetch(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${village}`);
          const name = await res2.text();
          setVillageName(name);
        } catch {
          Alert.alert('Error', 'Failed to load village name');
        }
      } else {
        const local = await getS11ByLocId(db, village);
        if (local.length) {
          setWorkers(local);
          if (local[0]?.village_Name) setVillageName(local[0].village_Name);
        }
      }
    };

    loadData();
  }, [village]);

  const handleChange = (index, field, value) => {
    const updated = [...workers];
    updated[index][field] = value;
    setWorkers(updated);
  };

  const addMore = () => {
    setWorkers([...workers, {
      id: null,
      party: '',
      name: '',
      community: '',
      gender: '',
      age: '',
      mobile: '',
      impact: ''
    }]);
  };

  const handleUpdate = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();

    const payload = workers.map(worker => ({
      id: worker.id || 0,
      loc_ID: village,
      party: worker.party,
      worker_Name: worker.name,
      community: worker.community,
      gender: worker.gender,
      age: worker.age,
      mobile: worker.mobile,
      effect: worker.impact,
      date_of_Update: new Date().toISOString(),
      ac_Name: location,
      village_Name: villageName,
    }));

    if (net.isConnected) {
      try {
        const res = await fetch('http://apilmapping.pollfirst.in/api/TblS13/InsertOrUpdate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const result = await res.json();
        Alert.alert('Success', 'Data updated successfully');
        await saveS11Local(db, payload);
        await markS11AsSynced(db, village);
        return true;
      } catch (err) {
        console.log(err);
        Alert.alert('Error', 'Failed to sync. Saved locally.');
        await saveS11Local(db, payload);
        return false;
      }
    } else {
      await saveS11Local(db, payload);
      Alert.alert('Offline', 'Saved locally. Will sync when online.');
      return false;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS11Data(db);
    for (let worker of unsynced) {
      try {
        const payload = {
          id: 0,
          ac_Name: worker.ac_Name,
          village_Name: worker.village_Name,
          loc_ID: worker.loc_ID,
          party: worker.party,
          worker_Name: worker.worker_Name,
          community: worker.community,
          gender: worker.gender,
          age: worker.age,
          mobile: worker.mobile,
          effect: worker.effect,
          date_of_Update: new Date().toISOString(),
        };

        const res = await fetch("http://apilmapping.pollfirst.in/api/TblS13/InsertOrUpdate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify([payload]),
        });

        if (res.ok) {
          await markS11AsSynced(db, worker.loc_ID);
        }
      } catch {
        console.log("Sync failed for:", worker.loc_ID);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) syncUnsynced();
    });
    return unsubscribe;
  }, []);

  const handleNext = async () => {
    const success = await handleUpdate();
    if (success) navigation.navigate('S_12', { location, village });
  };

  const renderSelect = (label, value, options, onChange) => (
    <View style={{ marginBottom: 10 }}>
      <Text>{label}</Text>
      <View style={styles.manualDropdownContainer}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[styles.optionBtn, value === opt && styles.selectedOption]}
            onPress={() => onChange(opt)}>
            <Text style={{ color: value === opt ? 'white' : 'black' }}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Workers Annoyed with their Parties</Text>
      {workers.map((worker, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.cardHeader}>Form {index + 1}</Text>
          {renderSelect("1. Party", worker.party, ["BJD", "BJP", "INC", "Others"], val => handleChange(index, 'party', val))}
          <TextInput style={styles.input} placeholder="2. Worker Name" value={worker.name} onChangeText={val => handleChange(index, 'name', val)} />
          <TextInput style={styles.input} placeholder="3. Community" value={worker.community} onChangeText={val => handleChange(index, 'community', val)} />
          {renderSelect("4. Gender", worker.gender, ["Male", "Female"], val => handleChange(index, 'gender', val))}
          <TextInput style={styles.input} placeholder="5. Age" keyboardType="numeric" value={worker.age?.toString()} onChangeText={val => handleChange(index, 'age', val)} />
          <TextInput style={styles.input} placeholder="6. Mobile" keyboardType="phone-pad" value={worker.mobile} onChangeText={val => handleChange(index, 'mobile', val)} />
          {renderSelect("7. Impact", worker.impact, ["High", "Mid", "Low"], val => handleChange(index, 'impact', val))}
        </View>
      ))}
      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.btn} onPress={addMore}><Text style={styles.btnText}>Add More</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: 'gray' }]} onPress={() => navigation.goBack()}><Text style={styles.btnText}>Back</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: 'orange' }]} onPress={handleUpdate}><Text style={styles.btnText}>Update</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: 'blue' }]} onPress={handleNext}><Text style={styles.btnText}>Next</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1d4ed8',
    marginBottom: 12,
    textAlign: "center"
  },
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#f9f9f9'
  },
  cardHeader: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginBottom: 10
  },
  manualDropdownContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 6,
    gap: 6,
  },
  optionBtn: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  selectedOption: {
    backgroundColor: '#1d4ed8',
    borderColor: '#1d4ed8',
  },
  btnRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 8,
    marginBottom:26
  },
  btn: {
    padding: 10,
    borderRadius: 6,
    backgroundColor: 'green',
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold'
  }
});

export default S_11;
