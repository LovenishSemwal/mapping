// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   Modal,
// } from 'react-native';
// import axios from 'axios';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const S_19 = () => {
//   const [contacts, setContacts] = useState([
//     { id: 0, person_Name: '', community: '', mobile: '' }
//   ]);
//   const [villageName, setVillageName] = useState('');
//   const [successModal, setSuccessModal] = useState(false);

//   const navigation = useNavigation();
//   const route = useRoute();

//   const locId = route.params?.village || '';
//   const locationName = route.params?.location || '';

//   useEffect(() => {
//     if (locId) {
//       // 1. Fetch contacts
//       axios
//         .get(`http://apilmapping.pollfirst.in/api/TblS21/GetDistinctByLocId/${locId}`)
//         .then((res) => {
//           if (res.data?.length > 0) {
//             const formatted = res.data.map(item => ({
//               id: item.id,
//               person_Name: item.person_Name,
//               community: item.community,
//               mobile: item.mobile,
//             }));
//             setContacts(formatted);
//           }
//         })
//         .catch(console.error);

//       // 2. Fetch village name
//       axios
//         .get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
//         .then((res) => {
//           if (typeof res.data === 'string') {
//             setVillageName(res.data);
//           }
//         })
//         .catch(console.error);
//     }
//   }, [locId]);

//   const handleChange = (index, field, value) => {
//     const updated = [...contacts];
//     updated[index][field] = value;
//     setContacts(updated);
//   };

//   const handleAddMore = () => {
//     setContacts([...contacts, { id: 0, person_Name: '', community: '', mobile: '' }]);
//   };

//   const handleUpdate = async () => {
//     const invalid = contacts.find(c => !c.person_Name.trim() || !c.community.trim() || !c.mobile.trim());

//     if (invalid) {
//       Alert.alert("Validation Error", "Please fill all fields for every contact.");
//       return false;
//     }

//     try {
//       for (const contact of contacts) {
//         const payload = {
//           id: contact.id || 0,
//           aC_Name: locationName || '',
//           village_Name: villageName || '',
//           loc_ID: locId,
//           person_Name: contact.person_Name,
//           community: contact.community,
//           mobile: contact.mobile,
//           date_of_Update: new Date().toISOString()
//         };
//         await axios.post('http://apilmapping.pollfirst.in/api/TblS21/InsertOrUpdate', payload);
//       }

//       setSuccessModal(true);
//       return true;
//     } catch (err) {
//       console.error("Update failed:", err);
//       Alert.alert("Error", "Failed to save contacts.");
//       return false;
//     }
//   };

//   const handleNext = async () => {
//     const success = await handleUpdate();
//     if (success) {
//       navigation.navigate("S_20", {
//         village: locId,
//         location: locationName
//       });
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>
//         Contact Person for Additional Information {"\n"}
//         (ଅତିରିକ୍ତ ଜଣା ପାଇଁ ବ୍ୟକ୍ତିଙ୍କ ସହ ଯୋଗାଯୋଗ)
//       </Text>

//       {contacts.map((contact, index) => (
//         <View key={index} style={styles.card}>
//           <Text style={styles.label}>Contact {index + 1}</Text>

//           <Text style={styles.inputLabel}>1. Name (ନାମ)</Text>
//           <TextInput
//             value={contact.person_Name}
//             style={styles.input}
//             onChangeText={(text) => handleChange(index, 'person_Name', text)}
//           />

//           <Text style={styles.inputLabel}>2. Community (ସମ୍ପ୍ରଦାୟ)</Text>
//           <TextInput
//             value={contact.community}
//             style={styles.input}
//             onChangeText={(text) => handleChange(index, 'community', text)}
//           />

//           <Text style={styles.inputLabel}>3. Mobile (ମୋବାଇଲ୍)</Text>
//           <TextInput
//             value={contact.mobile}
//             keyboardType="phone-pad"
//             style={styles.input}
//             onChangeText={(text) => handleChange(index, 'mobile', text)}
//           />
//         </View>
//       ))}

//       <View style={styles.buttonRow}>
//         <TouchableOpacity onPress={handleAddMore} style={[styles.button, { backgroundColor: 'green' }]}>
//           <Text style={styles.buttonText}>Add More</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.button, { backgroundColor: 'gray' }]}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={handleUpdate} style={[styles.button, { backgroundColor: '#f59e0b' }]}>
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={handleNext} style={[styles.button, { backgroundColor: 'blue' }]}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Modal for success message */}
//       <Modal visible={successModal} transparent animationType="fade">
//         <View style={styles.modalOverlay}>
//           <View style={styles.modal}>
//             <Text style={styles.modalText}>Contacts saved successfully!</Text>
//             <TouchableOpacity onPress={() => setSuccessModal(false)}>
//               <Text style={styles.modalClose}>OK</Text>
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
//     backgroundColor: "#f9fafb"
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 16
//   },
//   card: {
//     backgroundColor: "#fff",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 1 },
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: "bold",
//     marginBottom: 8
//   },
//   inputLabel: {
//     marginTop: 8,
//     fontSize: 14,
//     color: "#374151"
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 6,
//     padding: 10,
//     marginTop: 4
//   },
//   buttonRow: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 8,
//     justifyContent: "space-between",
//     marginTop: 16
//   },
//   button: {
//     padding: 10,
//     borderRadius: 6,
//     marginVertical: 4,
//     flex: 1,
//     marginHorizontal: 4,
//     alignItems: "center"
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "bold"
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: "#00000088",
//     justifyContent: "center",
//     alignItems: "center"
//   },
//   modal: {
//     backgroundColor: "white",
//     padding: 24,
//     borderRadius: 10,
//     width: "80%",
//     alignItems: "center"
//   },
//   modalText: {
//     fontSize: 16,
//     marginBottom: 12,
//     textAlign: "center"
//   },
//   modalClose: {
//     fontSize: 16,
//     color: "blue"
//   }
// });

// export default S_19;


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
} from 'react-native';
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  getDB,
  createS19Table,
  saveS19Local,
  getS19ByLocId,
  getUnsyncedS19Data,
  markS19AsSynced
} from "../utils/Sqlite";

const S_19 = () => {
  const [contacts, setContacts] = useState([
    { id: 0, person_Name: '', community: '', mobile: '' }
  ]);
  const [villageName, setVillageName] = useState('');
  const [successModal, setSuccessModal] = useState(false);

  const navigation = useNavigation();
  const route = useRoute();

  const locId = route.params?.village || '';
  const locationName = route.params?.location || '';

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS19Table(db);

      const net = await NetInfo.fetch();

      if (net.isConnected) {
        try {
          const contactRes = await fetch(`http://apilmapping.pollfirst.in/api/TblS21/GetDistinctByLocId/${locId}`);
          const contactsData = await contactRes.json();
          if (contactsData?.length > 0) {
            const formatted = contactsData.map(item => ({
              id: item.id,
              person_Name: item.person_Name,
              community: item.community,
              mobile: item.mobile,
            }));
            setContacts(formatted);
          }

          const villageRes = await fetch(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
          const villageData = await villageRes.text();
          if (typeof villageData === 'string') setVillageName(villageData);
        } catch (err) {
          Alert.alert("Error", "Failed to fetch data from server.");
        }
      } else {
        const local = await getS19ByLocId(db, locId);
        if (local?.length > 0) {
          setContacts(local);
          setVillageName(local[0]?.village_Name || '');
        }
      }
    };

    loadData();
  }, [locId]);

  const handleChange = (index, field, value) => {
    const updated = [...contacts];
    updated[index][field] = value;
    setContacts(updated);
  };

  const handleAddMore = () => {
    setContacts([...contacts, { id: 0, person_Name: '', community: '', mobile: '' }]);
  };

  const handleUpdate = async () => {
    const invalid = contacts.find(c => !c.person_Name.trim() || !c.community.trim() || !c.mobile.trim());
    if (invalid) {
      Alert.alert("Validation Error", "Please fill all fields for every contact.");
      return false;
    }

    const db = await getDB();
    const net = await NetInfo.fetch();

    try {
      for (const contact of contacts) {
        const payload = {
          id: contact.id || 0,
          aC_Name: locationName || '',
          village_Name: villageName || '',
          loc_ID: locId,
          person_Name: contact.person_Name,
          community: contact.community,
          mobile: contact.mobile,
          date_of_Update: new Date().toISOString()
        };

        if (net.isConnected) {
          const res = await fetch('http://apilmapping.pollfirst.in/api/TblS21/InsertOrUpdate', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });

          if (res.ok) {
            await saveS19Local(db, payload);
            await markS19AsSynced(db, payload);
          } else {
            await saveS19Local(db, payload);
          }
        } else {
          await saveS19Local(db, payload);
        }
      }

      setSuccessModal(true);
      return true;
    } catch (err) {
      Alert.alert("Error", "Failed to save data.");
      return false;
    }
  };

  const handleNext = async () => {
    const success = await handleUpdate();
    if (success) {
      navigation.navigate("S_20", { village: locId, location: locationName });
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS19Data(db);
    for (let item of unsynced) {
      try {
        const payload = {
          id: item.id || 0,
          aC_Name: item.aC_Name,
          village_Name: item.village_Name,
          loc_ID: item.loc_ID,
          person_Name: item.person_Name,
          community: item.community,
          mobile: item.mobile,
          date_of_Update: new Date().toISOString()
        };

        const res = await fetch('http://apilmapping.pollfirst.in/api/TblS21/InsertOrUpdate', {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          await markS19AsSynced(db, payload);
        }
      } catch (e) {
        console.log("Sync failed for:", item);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });
    return unsubscribe;
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Contact Person for Additional Information {"\n"}
        (ଅତିରିକ୍ତ ଜଣା ପାଇଁ ବ୍ୟକ୍ତିଙ୍କ ସହ ଯୋଗାଯୋଗ)
      </Text>

      {contacts.map((contact, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.label}>Contact {index + 1}</Text>

          <Text style={styles.inputLabel}>1. Name (ନାମ)</Text>
          <TextInput
            value={contact.person_Name}
            style={styles.input}
            onChangeText={(text) => handleChange(index, 'person_Name', text)}
          />

          <Text style={styles.inputLabel}>2. Community (ସମ୍ପ୍ରଦାୟ)</Text>
          <TextInput
            value={contact.community}
            style={styles.input}
            onChangeText={(text) => handleChange(index, 'community', text)}
          />

          <Text style={styles.inputLabel}>3. Mobile (ମୋବାଇଲ୍)</Text>
          <TextInput
            value={contact.mobile}
            keyboardType="phone-pad"
            style={styles.input}
            onChangeText={(text) => handleChange(index, 'mobile', text)}
          />
        </View>
      ))}

      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={handleAddMore} style={[styles.button, { backgroundColor: 'green' }]}>
          <Text style={styles.buttonText}>Add More</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.button, { backgroundColor: 'gray' }]}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleUpdate} style={[styles.button, { backgroundColor: '#f59e0b' }]}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleNext} style={[styles.button, { backgroundColor: 'blue' }]}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={successModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalText}>Contacts saved successfully!</Text>
            <TouchableOpacity onPress={() => setSuccessModal(false)}>
              <Text style={styles.modalClose}>OK</Text>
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
    backgroundColor: "#f9fafb"
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16
  },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8
  },
  inputLabel: {
    marginTop: 8,
    fontSize: 14,
    color: "#374151"
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 6,
    padding: 10,
    marginTop: 4
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "space-between",
    marginTop: 16
  },
  button: {
    padding: 10,
    borderRadius: 6,
    marginVertical: 4,
    flex: 1,
    marginHorizontal: 4,
    alignItems: "center"
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold"
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "#00000088",
    justifyContent: "center",
    alignItems: "center"
  },
  modal: {
    backgroundColor: "white",
    padding: 24,
    borderRadius: 10,
    width: "80%",
    alignItems: "center"
  },
  modalText: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: "center"
  },
  modalClose: {
    fontSize: 16,
    color: "blue"
  }
});

export default S_19;

