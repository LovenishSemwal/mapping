// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, StyleSheet, ScrollView,
//   TouchableOpacity, Modal, FlatList, Alert, Button
// } from 'react-native';
// import axios from 'axios';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const S_5 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const locationName = route.params?.location;
//   const locId = route.params?.village;

//   const [formData, setFormData] = useState({
//     id: 0,
//     bjd: '',
//     bjp: '',
//     inc: '',
//     others: '',
//   });

//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const options = ['Good', 'Average', 'Poor'];

//   useEffect(() => {
//     if (locId) {
//       axios
//         .post(
//           'http://apilmapping.pollfirst.in/api/TblS4/GetByLocId',
//           `"${locId}"`,
//           { headers: { 'Content-Type': 'application/json' } }
//         )
//         .then((res) => {
//           const data = res.data;
//           if (data) {
//             setFormData({
//               id: data.id || 0,
//               bjd: data.bjd?.split(' ')[0] || '',
//               bjp: data.bjp?.split(' ')[0] || '',
//               inc: data.inc?.split(' ')[0] || '',
//               others: data.others?.split(' ')[0] || '',
//             });
//           }
//         })
//         .catch(() => Alert.alert('Error', 'Failed to load data'));
//     }
//   }, [locId]);

//   const handleChange = (party, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [party]: value,
//     }));
//     setActiveDropdown(null);
//   };

//   const getOdiaLabel = (value) => {
//     switch (value) {
//       case 'Good': return 'ଭଲ';
//       case 'Average': return 'ସେମିତି';
//       case 'Poor': return 'ଖରାପ';
//       default: return '';
//     }
//   };

//   const saveData = async () => {
//     const payload = {
//       id: formData.id || 0,
//       aC_Name: locationName || '',
//       village_Name: '',
//       loc_ID: locId,
//       bjd: `${formData.bjd} (${getOdiaLabel(formData.bjd)})`,
//       bjp: `${formData.bjp} (${getOdiaLabel(formData.bjp)})`,
//       inc: `${formData.inc} (${getOdiaLabel(formData.inc)})`,
//       others: `${formData.others} (${getOdiaLabel(formData.others)})`,
//       date_of_Update: new Date().toISOString(),
//     };

//     try {
//       const res = await axios.post(
//         'http://apilmapping.pollfirst.in/api/TblS4/InsertOrUpdate',
//         payload,
//         { headers: { 'Content-Type': 'application/json' } }
//       );

//       if (res.data.success) {
//         Alert.alert('Success', 'Data updated successfully');
//         return true;
//       } else {
//         throw new Error(res.data.message || 'Save failed');
//       }
//     } catch (err) {
//       Alert.alert('Error', 'Failed to save data');
//       return false;
//     }
//   };

//   const handleUpdate = async () => {
//     await saveData();
//   };

//   const handleNext = async () => {
//     const saved = await saveData();
//     if (saved) {
//       navigation.navigate('S_6', {
//         location: locationName,
//         village: locId,
//       });
//     }
//   };

//   const dropdownOptions = [
//     { key: 'bjd', name: 'Biju Janata Dal (ବିଜୁ ଜନତା ଦଳ)' },
//     { key: 'bjp', name: 'Bhartiya Janata Party (ଭାରତୀୟ ଜନତା ପାର୍ଟି)' },
//     { key: 'inc', name: 'Indian National Congress (ଭାରତୀୟ ଜାତୀୟ କଂଗ୍ରେସ)' },
//     { key: 'others', name: 'Other Party (ଅନ୍ୟାନ୍ୟ ଦଳ)' },
//   ];

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>
//         Condition of Political Party Organization in the Area
//       </Text>
//       <Text style={styles.subHeader}>
//         ଅଞ୍ଚଳରେ ରାଜନୈତିକ ଦଳ ସଂଗଠନର ସ୍ଥିତି
//       </Text>

//       {dropdownOptions.map((party) => (
//         <View key={party.key} style={styles.inputGroup}>
//           <Text style={styles.label}>{party.name}</Text>
//           <TouchableOpacity
//             onPress={() => setActiveDropdown(party.key)}
//             style={styles.dropdown}
//           >
//             <Text style={styles.dropdownText}>
//               {formData[party.key] || 'Select'}
//             </Text>
//           </TouchableOpacity>
//         </View>
//       ))}

//       {/* Shared Modal Dropdown */}
//       <Modal visible={!!activeDropdown} animationType="fade" transparent>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modal}>
//             <FlatList
//               data={options}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   onPress={() => handleChange(activeDropdown, item)}
//                 >
//                   <Text style={styles.modalItem}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//             />
//             <TouchableOpacity onPress={() => setActiveDropdown(null)}>
//               <Text style={styles.closeText}>Close</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>

//       <View style={styles.buttonRow}>
//         <Button title="Back" color="#999" onPress={() => navigation.goBack()} />
//         <Button title="Update" color="#facc15" onPress={handleUpdate} />
//         <Button title="Next" color="#2563eb" onPress={handleNext} />
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: '#fff',
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#1d4ed8',
//     marginBottom: 8,
//     textAlign:"center"
//   },
//   subHeader: {
//     fontSize: 16,
//     color: '#4b5563',
//     marginBottom: 16,
//     textAlign:"center"
//   },
//   inputGroup: {
//     marginBottom: 16,
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: '500',
//     marginBottom: 6,
//   },
//   dropdown: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     paddingVertical: 10,
//     paddingHorizontal: 14,
//   },
//   dropdownText: {
//     fontSize: 16,
//     color: '#374151',
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 20,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: '#00000088',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//   },
//   modal: {
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 16,
//     width: '100%',
//     maxHeight: '60%',
//   },
//   modalItem: {
//     padding: 12,
//     fontSize: 16,
//     borderBottomWidth: 1,
//     borderColor: '#ccc',
//   },
//   closeText: {
//     padding: 12,
//     fontSize: 16,
//     color: 'red',
//     textAlign: 'center',
//   },
// });

// export default S_5;


import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Modal, FlatList, Alert, Button
} from 'react-native';
import axios from 'axios';
import { useNavigation, useRoute } from '@react-navigation/native';
import NetInfo from '@react-native-community/netinfo';
import {
  getDB,
  createS5Table,
  saveS5Local,
  getS5ByLocId,
  getUnsyncedS5Data,
  markS5AsSynced,
} from '../utils/Sqlite'; 

const S_5 = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const locationName = route.params?.location;
  const locId = route.params?.village;

  const [formData, setFormData] = useState({
    id: 0,
    bjd: '',
    bjp: '',
    inc: '',
    others: '',
  });

  const [activeDropdown, setActiveDropdown] = useState(null);
  const options = ['Good', 'Average', 'Poor'];

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS5Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await axios.post(
            'http://apilmapping.pollfirst.in/api/TblS4/GetByLocId',
            `"${locId}"`,
            { headers: { 'Content-Type': 'application/json' } }
          );
          const data = res.data;
          if (data) {
            setFormData({
              id: data.id || 0,
              bjd: data.bjd?.split(' ')[0] || '',
              bjp: data.bjp?.split(' ')[0] || '',
              inc: data.inc?.split(' ')[0] || '',
              others: data.others?.split(' ')[0] || '',
            });
          }
        } catch {
          Alert.alert('Error', 'Failed to load data');
        }
      } else {
        const local = await getS5ByLocId(db, locId);
        if (local) {
          setFormData({
            id: local.id,
            bjd: local.bjd,
            bjp: local.bjp,
            inc: local.inc,
            others: local.others,
          });
        }
      }
    };

    loadData();
  }, [locId]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });
    return unsubscribe;
  }, []);

  const handleChange = (party, value) => {
    setFormData((prev) => ({
      ...prev,
      [party]: value,
    }));
    setActiveDropdown(null);
  };

  const getOdiaLabel = (value) => {
    switch (value) {
      case 'Good': return 'ଭଲ';
      case 'Average': return 'ସେମିତି';
      case 'Poor': return 'ଖରାପ';
      default: return '';
    }
  };

  const saveData = async () => {
    const payload = {
      id: formData.id || 0,
      aC_Name: locationName || '',
      village_Name: '',
      loc_ID: locId,
      bjd: `${formData.bjd} (${getOdiaLabel(formData.bjd)})`,
      bjp: `${formData.bjp} (${getOdiaLabel(formData.bjp)})`,
      inc: `${formData.inc} (${getOdiaLabel(formData.inc)})`,
      others: `${formData.others} (${getOdiaLabel(formData.others)})`,
      date_of_Update: new Date().toISOString(),
    };

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        const res = await axios.post(
          'http://apilmapping.pollfirst.in/api/TblS4/InsertOrUpdate',
          payload,
          { headers: { 'Content-Type': 'application/json' } }
        );
        if (res.data.success) {
          await saveS5Local(db, payload);
          await markS5AsSynced(db, locId);
          Alert.alert('Success', 'Data updated successfully');
          return true;
        } else {
          throw new Error();
        }
      } catch {
        await saveS5Local(db, payload);
        Alert.alert('Offline', 'Saved locally, will sync later');
        return true;
      }
    } else {
      await saveS5Local(db, payload);
      Alert.alert('Offline', 'Saved locally, will sync later');
      return true;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const unsynced = await getUnsyncedS5Data(db);
    for (let item of unsynced) {
      try {
        const res = await axios.post(
          'http://apilmapping.pollfirst.in/api/TblS4/InsertOrUpdate',
          {
            id: 0,
            aC_Name: item.aC_Name,
            village_Name: '',
            loc_ID: item.loc_ID,
            bjd: `${item.bjd} (${getOdiaLabel(item.bjd)})`,
            bjp: `${item.bjp} (${getOdiaLabel(item.bjp)})`,
            inc: `${item.inc} (${getOdiaLabel(item.inc)})`,
            others: `${item.others} (${getOdiaLabel(item.others)})`,
            date_of_Update: new Date().toISOString(),
          }
        );
        if (res.data.success) {
          await markS5AsSynced(db, item.loc_ID);
        }
      } catch (e) {
        console.log('Sync failed for', item.loc_ID);
      }
    }
  };

  const handleNext = async () => {
    const saved = await saveData();
    if (saved) {
      navigation.navigate('S_6', { location: locationName, village: locId });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>
        Condition of Political Party Organization in the Area
      </Text>
      <Text style={styles.subHeader}>
        ଅଞ୍ଚଳରେ ରାଜନୈତିକ ଦଳ ସଂଗଠନର ସ୍ଥିତି
      </Text>

      {dropdownOptions.map((party) => (
        <View key={party.key} style={styles.inputGroup}>
          <Text style={styles.label}>{party.name}</Text>
          <TouchableOpacity
            onPress={() => setActiveDropdown(party.key)}
            style={styles.dropdown}
          >
            <Text style={styles.dropdownText}>
              {formData[party.key] || 'Select'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      <Modal visible={!!activeDropdown} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <FlatList
              data={options}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleChange(activeDropdown, item)}
                >
                  <Text style={styles.modalItem}>{item}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity onPress={() => setActiveDropdown(null)}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={styles.buttonRow}>
        <Button title="Back" color="#999" onPress={() => navigation.goBack()} />
        <Button title="Update" color="#facc15" onPress={saveData} />
        <Button title="Next" color="#2563eb" onPress={handleNext} />
      </View>
    </ScrollView>
  );
};

// Dropdown options for reuse
const dropdownOptions = [
  { key: 'bjd', name: 'Biju Janata Dal (ବିଜୁ ଜନତା ଦଳ)' },
  { key: 'bjp', name: 'Bhartiya Janata Party (ଭାରତୀୟ ଜନତା ପାର୍ଟି)' },
  { key: 'inc', name: 'Indian National Congress (ଭାରତୀୟ ଜାତୀୟ କଂଗ୍ରେସ)' },
  { key: 'others', name: 'Other Party (ଅନ୍ୟାନ୍ୟ ଦଳ)' },
];

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 20, fontWeight: 'bold', color: '#1d4ed8', marginBottom: 8, textAlign: 'center' },
  subHeader: { fontSize: 16, color: '#4b5563', marginBottom: 16, textAlign: 'center' },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 16, fontWeight: '500', marginBottom: 6 },
  dropdown: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 14 },
  dropdownText: { fontSize: 16, color: '#374151' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  modalOverlay: { flex: 1, backgroundColor: '#00000088', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  modal: { backgroundColor: '#fff', borderRadius: 10, padding: 16, width: '100%', maxHeight: '60%' },
  modalItem: { padding: 12, fontSize: 16, borderBottomWidth: 1, borderColor: '#ccc' },
  closeText: { padding: 12, fontSize: 16, color: 'red', textAlign: 'center' },
});

export default S_5;
