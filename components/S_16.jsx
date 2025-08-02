// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   ActivityIndicator,
//   StyleSheet,
//   Alert,
// } from 'react-native';
// import axios from 'axios';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const S_16 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const locId = route.params?.village;
//   const locationName = route.params?.location;

//   const [officials, setOfficials] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [villageName, setVillageName] = useState('');

//   useEffect(() => {
//     if (locId) {
//       axios.get(`http://apilmapping.pollfirst.in/api/TblS18/GetByLocId?locId=${locId}`)
//         .then(res => {
//           const data = res.data.map(item => ({
//             id: item.id,
//             post: item.designation === '0' ? '' : item.designation || '',
//             name: item.worker_Name === '0' ? '' : item.worker_Name || '',
//             community: item.community === '0' ? '' : item.community || '',
//             gender: item.gender || '',
//             age: item.age === '0' ? '' : item.age || '',
//             mobile: item.mobile === '0' ? '' : item.mobile || '',
//           }));

//           setOfficials(data.length > 0 ? data : [{
//             id: 0, post: '', name: '', community: '', gender: '', age: '', mobile: ''
//           }]);
//         });

//       axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
//         .then(res => setVillageName(res.data))
//         .catch(err => console.error('Village fetch error:', err));
//     }
//   }, [locId]);

//   const handleChange = (index, field, value) => {
//     const updated = [...officials];
//     updated[index][field] = value;
//     setOfficials(updated);
//   };

//   const addMore = () => {
//     setOfficials([...officials, {
//       id: 0, post: '', name: '', community: '', gender: '', age: '', mobile: ''
//     }]);
//   };

//   const saveData = async () => {
//     const filtered = officials.filter(off =>
//       off.post.trim() !== '' ||
//       off.name.trim() !== '' ||
//       off.community.trim() !== '' ||
//       off.gender.trim() !== '' ||
//       off.age.trim() !== '' ||
//       off.mobile.trim() !== ''
//     );

//     if (filtered.length === 0) {
//       Alert.alert('Nothing to Save', 'Please fill in at least one record before saving.');
//       return false;
//     }

//     const payload = filtered.map(official => ({
//       Id: official.id,
//       AC_Name: locationName || '',
//       Village_Name: villageName || '',
//       Loc_ID: locId || '',
//       Designation: official.post,
//       Worker_Name: official.name,
//       Gender: official.gender,
//       Age: official.age?.toString() || '',
//       Community: official.community,
//       Mobile: official.mobile,
//       Date_of_Update: new Date().toISOString(),
//     }));

//     try {
//       setLoading(true);
//       const response = await axios.post('http://apilmapping.pollfirst.in/api/TblS18/InsertOrUpdate', payload);

//       if (response.data.success) {
//         Alert.alert('Saved', 'Data saved successfully.');
//       } else {
//         Alert.alert('Save Failed', response.data.message || 'Failed to save data.');
//       }

//       return response.data.success;
//     } catch (error) {
//       console.error(error);
//       Alert.alert('Save Failed', 'There was an error saving the data.');
//       return false;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleBack = () => navigation.goBack();
//   const handleUpdate = async () => await saveData();
//   const handleNext = async () => {
//     const saved = await saveData();
//     if (saved) {
//       navigation.navigate('S_17', { village: locId, location: locationName });
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>Govt Officials Working in the Locality</Text>

//       {officials.map((official, index) => (
//         <View key={index} style={styles.card}>
//           <Text style={styles.label}>1. Post (ପୋଷ୍ଟ)</Text>
//           <TextInput
//             style={styles.input}
//             value={official.post}
//             onChangeText={(text) => handleChange(index, 'post', text)}
//             editable={!loading}
//           />

//           <Text style={styles.label}>2. Name of the Govt Employee (ସରକାରୀ କର୍ମଚାରୀଙ୍କ ନାମ)</Text>
//           <TextInput
//             style={styles.input}
//             value={official.name}
//             onChangeText={(text) => handleChange(index, 'name', text)}
//             editable={!loading}
//           />

//           <Text style={styles.label}>3. Community (ସମ୍ପ୍ରଦାୟ)</Text>
//           <TextInput
//             style={styles.input}
//             value={official.community}
//             onChangeText={(text) => handleChange(index, 'community', text)}
//             editable={!loading}
//           />

//           <Text style={styles.label}>4. Gender (ଲିଙ୍ଗ)</Text>
//           <View style={styles.dropdownOptions}>
//             {['Male', 'Female'].map((option) => (
//               <TouchableOpacity
//                 key={option}
//                 style={[styles.optionBtn, official.gender === option && styles.optionSelected]}
//                 onPress={() => handleChange(index, 'gender', option)}
//                 disabled={loading}
//               >
//                 <Text style={[styles.optionText, official.gender === option && styles.optionTextSelected]}>{option}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <Text style={styles.label}>5. Age (ବୟସ)</Text>
//           <TextInput
//             style={styles.input}
//             keyboardType="numeric"
//             value={official.age?.toString()}
//             onChangeText={(text) => handleChange(index, 'age', text)}
//             editable={!loading}
//           />

//           <Text style={styles.label}>6. Mobile (ମୋବାଇଲ୍)</Text>
//           <TextInput
//             style={styles.input}
//             keyboardType="numeric"
//             value={official.mobile}
//             onChangeText={(text) => handleChange(index, 'mobile', text)}
//             editable={!loading}
//           />
//         </View>
//       ))}

//       <TouchableOpacity style={styles.btnGreen} onPress={addMore} disabled={loading}>
//         <Text style={styles.btnText}>Add More</Text>
//       </TouchableOpacity>

//       <View style={styles.btnRow}>
//         <TouchableOpacity style={styles.btnGrey} onPress={handleBack} disabled={loading}>
//           <Text style={styles.btnText}>Back</Text>
//         </TouchableOpacity>

//         <View style={{ flexDirection: 'row' }}>
//           <TouchableOpacity style={styles.btnYellow} onPress={handleUpdate} disabled={loading}>
//             <Text style={styles.btnText}>Update</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.btnBlue} onPress={handleNext} disabled={loading}>
//             <Text style={styles.btnText}>Next</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       {loading && <ActivityIndicator size="large" color="blue" style={{ marginTop: 20 }} />}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     paddingBottom: 40,
//     backgroundColor: '#f5f5f5',
//   },
//   header: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     color: '#1f2937',
//   },
//   label: {
//     marginBottom: 4,
//     fontSize: 14,
//     color: '#374151',
//   },
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 16,
//     marginBottom: 16,
//     elevation: 2,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 12,
//     backgroundColor: '#fff',
//   },
//   dropdownOptions: {
//     flexDirection: 'row',
//     marginBottom: 12,
//     gap: 10,
//   },
//   optionBtn: {
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 6,
//     backgroundColor: '#e5e7eb',
//     marginRight: 10,
//   },
//   optionSelected: {
//     backgroundColor: '#2563eb',
//     borderColor: '#2563eb',
//   },
//   optionText: {
//     color: '#1f2937',
//   },
//   optionTextSelected: {
//     color: 'white',
//     fontWeight: 'bold',
//   },
//   btnRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//   },
//   btnText: {
//     color: 'white',
//     fontWeight: 'bold',
//   },
//   btnGreen: {
//     backgroundColor: '#16a34a',
//     padding: 12,
//     borderRadius: 6,
//     alignItems: 'center',
//     marginBottom: 10,
//   },
//   btnGrey: {
//     backgroundColor: '#9ca3af',
//     padding: 12,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
//   btnYellow: {
//     backgroundColor: '#f59e0b',
//     padding: 12,
//     borderRadius: 6,
//     marginRight: 10,
//     alignItems: 'center',
//   },
//   btnBlue: {
//     backgroundColor: '#2563eb',
//     padding: 12,
//     borderRadius: 6,
//     alignItems: 'center',
//   },
// });

// export default S_16;



import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  getDB,
  createS16Table,
  saveS16Local,
  getS16ByLocId,
  getUnsyncedS16Data,
  markS16AsSynced
} from '../utils/Sqlite';

const S_16 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const locId = route.params?.village;
  const locationName = route.params?.location;

  const [officials, setOfficials] = useState([]);
  const [loading, setLoading] = useState(false);
  const [villageName, setVillageName] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const db = await getDB();
      await createS16Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblS18/GetByLocId?locId=${locId}`);
          const data = res.data.map(item => ({
            id: item.id,
            post: item.designation === '0' ? '' : item.designation || '',
            name: item.worker_Name === '0' ? '' : item.worker_Name || '',
            community: item.community === '0' ? '' : item.community || '',
            gender: item.gender || '',
            age: item.age === '0' ? '' : item.age || '',
            mobile: item.mobile === '0' ? '' : item.mobile || '',
          }));
          const finalData = data.length > 0 ? data : [{
            id: 0, post: '', name: '', community: '', gender: '', age: '', mobile: ''
          }];
          setOfficials(finalData);
          await saveS16Local(db, locId, locationName, villageName, finalData); // store latest online copy
        } catch (err) {
          Alert.alert('Error', 'Failed to fetch data from server.');
          const localData = await getS16ByLocId(db, locId);
          if (localData.length > 0) setOfficials(localData);
        }

        try {
          const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
          setVillageName(res.data);
        } catch (err) {
          console.error('Village fetch error:', err);
        }
      } else {
        const localData = await getS16ByLocId(db, locId);
        if (localData.length > 0) setOfficials(localData);
        const res = await db.executeSql(`SELECT DISTINCT village_Name FROM tbl_S_16 WHERE loc_ID = ?`, [locId]);
        if (res[0].rows.length > 0) setVillageName(res[0].rows.item(0).village_Name);
      }
    };

    fetchData();
  }, [locId]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });
    return unsubscribe;
  }, []);

  const handleChange = (index, field, value) => {
    const updated = [...officials];
    updated[index][field] = value;
    setOfficials(updated);
  };

  const addMore = () => {
    setOfficials([...officials, {
      id: 0, post: '', name: '', community: '', gender: '', age: '', mobile: ''
    }]);
  };

  const saveData = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();

    const filtered = officials.filter(off =>
      off.post.trim() !== '' ||
      off.name.trim() !== '' ||
      off.community.trim() !== '' ||
      off.gender.trim() !== '' ||
      off.age.trim() !== '' ||
      off.mobile.trim() !== ''
    );

    if (filtered.length === 0) {
      Alert.alert('Nothing to Save', 'Please fill in at least one record before saving.');
      return false;
    }

    const payload = filtered.map(official => ({
      Id: official.id,
      AC_Name: locationName || '',
      Village_Name: villageName || '',
      Loc_ID: locId || '',
      Designation: official.post,
      Worker_Name: official.name,
      Gender: official.gender,
      Age: official.age?.toString() || '',
      Community: official.community,
      Mobile: official.mobile,
      Date_of_Update: new Date().toISOString(),
    }));

    try {
      setLoading(true);
      if (net.isConnected) {
        const response = await axios.post('http://apilmapping.pollfirst.in/api/TblS18/InsertOrUpdate', payload);
        if (response.data.success) {
          await saveS16Local(db, locId, locationName, villageName, filtered);
          await markS16AsSynced(db, locId);
          Alert.alert('Saved', 'Data saved successfully.');
        } else {
          Alert.alert('Save Failed', response.data.message || 'Failed to save data.');
        }
        return response.data.success;
      } else {
        await saveS16Local(db, locId, locationName, villageName, filtered);
        Alert.alert('Offline', 'Saved locally. Will sync when online.');
        return true;
      }
    } catch (error) {
      await saveS16Local(db, locId, locationName, villageName, filtered);
      Alert.alert('Offline', 'Saved locally. Will sync when online.');
      return true;
    } finally {
      setLoading(false);
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS16Data(db);
    for (let row of unsynced) {
      const payload = JSON.parse(row.data_json);
      try {
        const response = await axios.post('http://apilmapping.pollfirst.in/api/TblS18/InsertOrUpdate', payload);
        if (response.data.success) await markS16AsSynced(db, row.loc_ID);
      } catch (err) {
        console.log('Sync failed for', row.loc_ID);
      }
    }
  };

  const handleBack = () => navigation.goBack();
  const handleUpdate = async () => await saveData();
  const handleNext = async () => {
    const saved = await saveData();
    if (saved) {
      navigation.navigate('S_17', { village: locId, location: locationName });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Govt Officials Working in the Locality</Text>

      {officials.map((official, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.label}>1. Post (ପୋଷ୍ଟ)</Text>
          <TextInput
            style={styles.input}
            value={official.post}
            onChangeText={(text) => handleChange(index, 'post', text)}
            editable={!loading}
          />

          <Text style={styles.label}>2. Name of the Govt Employee (ସରକାରୀ କର୍ମଚାରୀଙ୍କ ନାମ)</Text>
          <TextInput
            style={styles.input}
            value={official.name}
            onChangeText={(text) => handleChange(index, 'name', text)}
            editable={!loading}
          />

          <Text style={styles.label}>3. Community (ସମ୍ପ୍ରଦାୟ)</Text>
          <TextInput
            style={styles.input}
            value={official.community}
            onChangeText={(text) => handleChange(index, 'community', text)}
            editable={!loading}
          />

          <Text style={styles.label}>4. Gender (ଲିଙ୍ଗ)</Text>
          <View style={styles.dropdownOptions}>
            {['Male', 'Female'].map((option) => (
              <TouchableOpacity
                key={option}
                style={[styles.optionBtn, official.gender === option && styles.optionSelected]}
                onPress={() => handleChange(index, 'gender', option)}
                disabled={loading}
              >
                <Text style={[styles.optionText, official.gender === option && styles.optionTextSelected]}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>5. Age (ବୟସ)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={official.age?.toString()}
            onChangeText={(text) => handleChange(index, 'age', text)}
            editable={!loading}
          />

          <Text style={styles.label}>6. Mobile (ମୋବାଇଲ୍)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={official.mobile}
            onChangeText={(text) => handleChange(index, 'mobile', text)}
            editable={!loading}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.btnGreen} onPress={addMore} disabled={loading}>
        <Text style={styles.btnText}>Add More</Text>
      </TouchableOpacity>

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.btnGrey} onPress={handleBack} disabled={loading}>
          <Text style={styles.btnText}>Back</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity style={styles.btnYellow} onPress={handleUpdate} disabled={loading}>
            <Text style={styles.btnText}>Update</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnBlue} onPress={handleNext} disabled={loading}>
            <Text style={styles.btnText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>

      {loading && <ActivityIndicator size="large" color="blue" style={{ marginTop: 20 }} />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1f2937',
  },
  label: {
    marginBottom: 4,
    fontSize: 14,
    color: '#374151',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  dropdownOptions: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 10,
  },
  optionBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#e5e7eb',
    marginRight: 10,
  },
  optionSelected: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  optionText: {
    color: '#1f2937',
  },
  optionTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
  },
  btnGreen: {
    backgroundColor: '#16a34a',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  btnGrey: {
    backgroundColor: '#9ca3af',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnYellow: {
    backgroundColor: '#f59e0b',
    padding: 12,
    borderRadius: 6,
    marginRight: 10,
    alignItems: 'center',
  },
  btnBlue: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
});

export default S_16;