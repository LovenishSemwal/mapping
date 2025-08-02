// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   ActivityIndicator,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   Alert,
//   Modal,
//   FlatList,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_7 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const locationName = route.params?.location;
//   const locId = route.params?.village;

//   const [formData, setFormData] = useState({
//     aC_Name: locationName || "",
//     village_Name: locationName || "",
//     loc_ID: locId || "",
//     power_Supply: "",
//     condition_of_roads: "",
//     drinking_Water: "",
//     govt_Hospital: "",
//     govt_School: "",
//     means_of_employment: "",
//     stray_animal: "",
//     availability_of_manure: "",
//     date_of_Update: new Date().toISOString(),
//   });

//   const [loading, setLoading] = useState(true);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const questions = [
//     {
//       key: "power_Supply",
//       label: "1. Electricity Supply",
//       options: [
//         "12 to 22 Hours",
//         "22 Hours +",
//         "Less than 12 Hours",
//       ],
//     },
//     {
//       key: "condition_of_roads",
//       label: "2. Condition of Roads",
//       options: ["Good", "Average", "Poor"],
//     },
//     {
//       key: "drinking_Water",
//       label: "3. Drinking Water",
//       options: ["Good", "Average", "Poor"],
//     },
//     {
//       key: "govt_Hospital",
//       label: "4. Govt hospitals & health services",
//       options: ["Good", "Average", "Poor"],
//     },
//     {
//       key: "govt_School",
//       label: "5. Govt Schools",
//       options: ["Good", "Average", "Poor"],
//     },
//     {
//       key: "means_of_employment",
//       label: "6. Employment Opportunities",
//       options: ["Good", "Average", "Poor"],
//     },
//     {
//       key: "stray_animal",
//       label: "7. Stray cattle",
//       options: ["Is a problem", "Not a problem"],
//     },
//     {
//       key: "availability_of_manure",
//       label: "8. Fertilizer availability",
//       options: ["Is a problem", "Not a problem"],
//     },
//   ];

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get(
//           `http://apilmapping.pollfirst.in/api/TblS8/GetByLocId?locId=${locId}`
//         );
//         setFormData((prev) => ({ ...prev, ...res.data }));
//       } catch (err) {
//         Alert.alert("Error", "Failed to load data");
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (locId) fetchData();
//   }, [locId]);

//   const handleChange = (key, value) => {
//     setFormData({ ...formData, [key]: value });
//     setActiveDropdown(null);
//   };

//   const handleSave = async () => {
//     try {
//       const res = await axios.post(
//         "http://apilmapping.pollfirst.in/api/TblS8/InsertOrUpdate",
//         {
//           ...formData,
//           date_of_Update: new Date().toISOString(),
//         }
//       );
//       if (res.data.success) {
//         Alert.alert("Success", res.data.message);
//         return true;
//       } else {
//         Alert.alert("Error", "Failed to save data");
//         return false;
//       }
//     } catch (err) {
//       Alert.alert("Error", "Failed to save data");
//       return false;
//     }
//   };

//   const handleNext = async () => {
//     const success = await handleSave();
//     if (success) {
//       navigation.navigate("S_8", {
//         location: locationName,
//         village: locId,
//       });
//     }
//   };

//   if (loading) return <ActivityIndicator size="large" color="blue" />;

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>Condition of Facilities</Text>
//       {questions.map((q) => (
//         <View key={q.key} style={styles.questionBlock}>
//           <Text style={styles.label}>{q.label}</Text>

//           <TouchableOpacity
//             style={styles.dropdownButton}
//             onPress={() => setActiveDropdown(q.key)}
//           >
//             <Text style={styles.dropdownButtonText}>
//               {formData[q.key] || "Select"}
//             </Text>
//           </TouchableOpacity>

//           <Modal visible={activeDropdown === q.key} transparent animationType="slide">
//             <View style={styles.modalOverlay}>
//               <View style={styles.modalContent}>
//                 <FlatList
//                   data={q.options}
//                   keyExtractor={(item, index) => index.toString()}
//                   renderItem={({ item }) => (
//                     <TouchableOpacity
//                       style={styles.modalItem}
//                       onPress={() => handleChange(q.key, item)}
//                     >
//                       <Text>{item}</Text>
//                     </TouchableOpacity>
//                   )}
//                 />
//                 <TouchableOpacity onPress={() => setActiveDropdown(null)}>
//                   <Text style={styles.closeText}>Close</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           </Modal>
//         </View>
//       ))}

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.buttonGray} onPress={() => navigation.goBack()}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.buttonYellow} onPress={handleSave}>
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.buttonBlue} onPress={handleNext}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginBottom: 16,
//     color: "#1e3a8a",
//     textAlign: "center"
//   },
//   questionBlock: {
//     marginBottom: 16,
//   },
//   label: {
//     marginBottom: 8,
//     fontWeight: "600",
//     color: "#111827",
//   },
//   dropdownButton: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     padding: 10,
//     backgroundColor: "#f3f4f6",
//   },
//   dropdownButtonText: {
//     fontSize: 16,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.4)",
//     justifyContent: "center",
//     padding: 20,
//   },
//   modalContent: {
//     backgroundColor: "white",
//     borderRadius: 10,
//     padding: 20,
//     maxHeight: "70%",
//   },
//   modalItem: {
//     padding: 12,
//     borderBottomWidth: 1,
//     borderBottomColor: "#ddd",
//   },
//   closeText: {
//     marginTop: 10,
//     textAlign: "center",
//     color: "red",
//     fontWeight: "600",
//   },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 24,
//   },
//   buttonGray: {
//     backgroundColor: "#6b7280",
//     padding: 10,
//     borderRadius: 6,
//   },
//   buttonYellow: {
//     backgroundColor: "#facc15",
//     padding: 10,
//     borderRadius: 6,
//   },
//   buttonBlue: {
//     backgroundColor: "#2563eb",
//     padding: 10,
//     borderRadius: 6,
//   },
//   buttonText: {
//     color: "white",
//     fontWeight: "bold",
//   },
// });

// export default S_7;




import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  FlatList,
} from "react-native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from "@react-navigation/native";

import {
  getDB,
  createS7Table,
  saveS7Local,
  getS7ByLocId,
  getUnsyncedS7Data,
  markS7AsSynced,
} from "../utils/Sqlite"; // adjust the path if needed

const S_7 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const locationName = route.params?.location;
  const locId = route.params?.village;

  const [formData, setFormData] = useState({
    aC_Name: locationName || "",
    village_Name: locationName || "",
    loc_ID: locId || "",
    power_Supply: "",
    condition_of_roads: "",
    drinking_Water: "",
    govt_Hospital: "",
    govt_School: "",
    means_of_employment: "",
    stray_animal: "",
    availability_of_manure: "",
    date_of_Update: new Date().toISOString(),
  });

  const [loading, setLoading] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const questions = [
    {
      key: "power_Supply",
      label: "1. Electricity Supply",
      options: ["12 to 22 Hours", "22 Hours +", "Less than 12 Hours"],
    },
    {
      key: "condition_of_roads",
      label: "2. Condition of Roads",
      options: ["Good", "Average", "Poor"],
    },
    {
      key: "drinking_Water",
      label: "3. Drinking Water",
      options: ["Good", "Average", "Poor"],
    },
    {
      key: "govt_Hospital",
      label: "4. Govt hospitals & health services",
      options: ["Good", "Average", "Poor"],
    },
    {
      key: "govt_School",
      label: "5. Govt Schools",
      options: ["Good", "Average", "Poor"],
    },
    {
      key: "means_of_employment",
      label: "6. Employment Opportunities",
      options: ["Good", "Average", "Poor"],
    },
    {
      key: "stray_animal",
      label: "7. Stray cattle",
      options: ["Is a problem", "Not a problem"],
    },
    {
      key: "availability_of_manure",
      label: "8. Fertilizer availability",
      options: ["Is a problem", "Not a problem"],
    },
  ];

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS7Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await axios.get(
            `http://apilmapping.pollfirst.in/api/TblS8/GetByLocId?locId=${locId}`
          );
          setFormData((prev) => ({ ...prev, ...res.data }));
        } catch (err) {
          Alert.alert("Error", "Failed to load data from server");
        }
      } else {
        const local = await getS7ByLocId(db, locId);
        if (local) setFormData(local);
      }

      setLoading(false);
    };

    if (locId) loadData();
  }, [locId]);

  useEffect(() => {
    const syncUnsynced = async () => {
      const db = await getDB();
      const net = await NetInfo.fetch();
      if (!net.isConnected) return;

      const unsynced = await getUnsyncedS7Data(db);
      for (let item of unsynced) {
        try {
          const res = await axios.post(
            "http://apilmapping.pollfirst.in/api/TblS8/InsertOrUpdate",
            { ...item, date_of_Update: new Date().toISOString() }
          );
          if (res.data.success) {
            await markS7AsSynced(db, item.loc_ID);
          }
        } catch (err) {
          console.log("Sync failed for loc_ID:", item.loc_ID);
        }
      }
    };

    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });

    return unsubscribe;
  }, []);

  const handleChange = (key, value) => {
    setFormData({ ...formData, [key]: value });
    setActiveDropdown(null);
  };

  const handleSave = async () => {
    const payload = {
      ...formData,
      date_of_Update: new Date().toISOString(),
    };

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        const res = await axios.post(
          "http://apilmapping.pollfirst.in/api/TblS8/InsertOrUpdate",
          payload
        );
        if (res.data.success) {
          Alert.alert("Success", res.data.message);
          await saveS7Local(db, payload);
          await markS7AsSynced(db, formData.loc_ID);
          return true;
        } else {
          Alert.alert("Error", "Server rejected data");
          await saveS7Local(db, payload);
          return false;
        }
      } catch (err) {
        await saveS7Local(db, payload);
        Alert.alert("Offline", "Saved locally. Will sync when online.");
        return true;
      }
    } else {
      await saveS7Local(db, payload);
      Alert.alert("Offline", "Saved locally. Will sync when online.");
      return true;
    }
  };

  const handleNext = async () => {
    const success = await handleSave();
    if (success) {
      navigation.navigate("S_8", {
        location: locationName,
        village: locId,
      });
    }
  };

  if (loading) return <ActivityIndicator size="large" color="blue" />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Condition of Facilities</Text>
      {questions.map((q) => (
        <View key={q.key} style={styles.questionBlock}>
          <Text style={styles.label}>{q.label}</Text>

          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={() => setActiveDropdown(q.key)}
          >
            <Text style={styles.dropdownButtonText}>
              {formData[q.key] || "Select"}
            </Text>
          </TouchableOpacity>

          <Modal visible={activeDropdown === q.key} transparent animationType="slide">
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <FlatList
                  data={q.options}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.modalItem}
                      onPress={() => handleChange(q.key, item)}
                    >
                      <Text>{item}</Text>
                    </TouchableOpacity>
                  )}
                />
                <TouchableOpacity onPress={() => setActiveDropdown(null)}>
                  <Text style={styles.closeText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      ))}

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.buttonGray} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonYellow} onPress={handleSave}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonBlue} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#1e3a8a",
    textAlign: "center",
  },
  questionBlock: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 8,
    fontWeight: "600",
    color: "#111827",
  },
  dropdownButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    backgroundColor: "#f3f4f6",
  },
  dropdownButtonText: {
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    maxHeight: "70%",
  },
  modalItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  closeText: {
    marginTop: 10,
    textAlign: "center",
    color: "red",
    fontWeight: "600",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  buttonGray: {
    backgroundColor: "#6b7280",
    padding: 10,
    borderRadius: 6,
  },
  buttonYellow: {
    backgroundColor: "#facc15",
    padding: 10,
    borderRadius: 6,
  },
  buttonBlue: {
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 6,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default S_7;
