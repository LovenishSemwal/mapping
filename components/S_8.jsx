// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   Alert,
//   ScrollView,
//   TouchableOpacity,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_8 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const locationName = route.params?.location || "";
//   const locId = route.params?.village || "";

//   const [formData, setFormData] = useState(
//     Array.from({ length: 10 }, () => ({ id: 0, need: "" }))
//   );

//   useEffect(() => {
//     if (locId) {
//       axios
//         .get(`http://apilmapping.pollfirst.in/api/TblS9/GetByLocId?locId=${locId}`)
//         .then((res) => {
//           const fetchedData = res.data || [];
//           const filledForm = Array.from({ length: 10 }, (_, index) => ({
//             id: fetchedData[index]?.id || 0,
//             need: fetchedData[index]?.main_Needs_of_People || "",
//           }));
//           setFormData(filledForm);
//         })
//         .catch((err) => {
//           console.error("Failed to fetch needs:", err);
//         });
//     }
//   }, [locId]);

//   const handleChange = (index, value) => {
//     const updated = [...formData];
//     updated[index].need = value;
//     setFormData(updated);
//   };

//   const handleSave = async () => {
//     const payloads = formData
//       .filter(entry => entry.need.trim() !== "")
//       .map(entry => ({
//         id: entry.id,
//         aC_Name: locationName,
//         village_Name: locationName,
//         loc_ID: locId,
//         main_Needs_of_People: entry.need.trim(),
//         date_of_Update: new Date().toISOString(),
//       }));

//     if (payloads.length === 0) {
//       Alert.alert("No Data", "Please enter at least one need before saving.");
//       return false;
//     }

//     try {
//       const response = await axios.post(
//         "http://apilmapping.pollfirst.in/api/TblS9/InsertOrUpdateMultiple",
//         payloads
//       );
//       if (response.data.success) {
//         Alert.alert("Saved", "Records saved successfully!");
//         return true;
//       } else {
//         Alert.alert("Error", "Unexpected response from server.");
//         return false;
//       }
//     } catch (error) {
//       console.error("Save failed:", error);
//       Alert.alert("Error", "Failed to save records");
//       return false;
//     }
//   };

//   const handleNext = async () => {
//     const success = await handleSave();
//     if (success) {
//       navigation.navigate("S_9", {
//         location: locationName,
//         village: locId,
//       });
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>
//         Main Developmental Needs of the People of the Area
//       </Text>
//       <Text style={styles.subtitle}>
//         (ଅଞ୍ଚଳବାସୀଙ୍କ ମୁଖ୍ୟ ଉନ୍ନୟନାତ୍ମକ ଆବଶ୍ୟକତା)
//       </Text>

//       {formData.map((entry, index) => (
//         <View key={index} style={styles.row}>
//           <Text style={styles.label}>{index + 1}.</Text>
//           <TextInput
//             style={styles.input}
//             value={entry.need}
//             onChangeText={(text) => handleChange(index, text)}
//             placeholder={`Enter need ${index + 1}`}
//             editable={index === 0 || formData[index - 1].need.trim() !== ""}
//           />
//         </View>
//       ))}

//       <View style={styles.buttonContainer}>
//         <TouchableOpacity style={[styles.button, { backgroundColor: "#6b7280" }]} onPress={() => navigation.goBack()}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={[styles.button, { backgroundColor: "#f59e0b" }]} onPress={handleSave}>
//           <Text style={styles.buttonText}>Save</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={[styles.button, { backgroundColor: "#2563eb" }]} onPress={handleNext}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: "#f0f0f0",
//     flexGrow: 1,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 6,
//     color: "#1e293b",
//   },
//   subtitle: {
//     textAlign: "center",
//     marginBottom: 20,
//     color: "#475569",
//   },
//   row: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   label: {
//     width: 20,
//     fontWeight: "bold",
//     fontSize: 16,
//   },
//   input: {
//     flex: 1,
//     borderColor: "#cbd5e1",
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 10,
//     backgroundColor: "#fff",
//   },
//   buttonContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 24,
//   },
//   button: {
//     flex: 1,
//     padding: 12,
//     borderRadius: 8,
//     alignItems: "center",
//     marginHorizontal: 4,
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
// });

// export default S_8;





import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import axios from "axios";
import { useNavigation, useRoute } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import {
  getDB,
  createS8Table,
  saveS8Local,
  getS8ByLocId,
  getUnsyncedS8Data,
  markS8AsSynced,
} from "../utils/Sqlite";


const S_8 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const locationName = route.params?.location || "";
  const locId = route.params?.village || "";

  const [formData, setFormData] = useState(
    Array.from({ length: 10 }, () => ({ id: 0, need: "" }))
  );

  useEffect(() => {
    const load = async () => {
      const db = await getDB();
      await createS8Table(db);

      const localData = await getS8ByLocId(db, locId);

      if (localData.some(entry => entry.need !== "")) {
        setFormData(localData);
        return; // already has offline data
      }

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await axios.get(
            `http://apilmapping.pollfirst.in/api/TblS9/GetByLocId?locId=${locId}`
          );
          const fetchedData = res.data || [];
          const filledForm = Array.from({ length: 10 }, (_, index) => ({
            id: fetchedData[index]?.id || 0,
            need: fetchedData[index]?.main_Needs_of_People || "",
          }));
          setFormData(filledForm);
          await saveS8Local(
            db,
            filledForm.map(item => ({
              ...item,
              aC_Name: locationName,
              village_Name: locationName,
              loc_ID: locId,
            })),
            false // already from server → mark as synced
          );
        } catch (err) {
          console.error("API error", err);
        }
      }
    };

    load();
  }, [locId]);


  const handleChange = (index, value) => {
    const updated = [...formData];
    updated[index].need = value;
    setFormData(updated);
  };

  const handleSave = async () => {
  const payloads = formData
    .filter(entry => entry.need.trim() !== "")
    .map(entry => ({
      id: entry.id,
      aC_Name: locationName,
      village_Name: locationName,
      loc_ID: locId,
      main_Needs_of_People: entry.need.trim(),
      date_of_Update: new Date().toISOString(),
    }));

  if (payloads.length === 0) {
    Alert.alert("No Data", "Please enter at least one need before saving.");
    return false;
  }

  const db = await getDB();
  const net = await NetInfo.fetch();

  if (net.isConnected) {
    try {
      const response = await axios.post(
        "http://apilmapping.pollfirst.in/api/TblS9/InsertOrUpdateMultiple",
        payloads
      );
      if (response.data.success) {
        Alert.alert("Saved", "Records saved successfully!");
        await saveS8Local(db, payloads, false); // mark as synced
        return true;
      } else {
        throw new Error("Server error");
      }
    } catch (err) {
      console.log("Saving offline due to error:", err.message);
      await saveS8Local(db, payloads, true); // mark as unsynced
      Alert.alert("Offline", "Saved locally, will sync when online.");
      return true;
    }
  } else {
    await saveS8Local(db, payloads, true);
    Alert.alert("Offline", "Saved locally, will sync when online.");
    return true;
  }
};


  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsyncedS8();
    });
    return unsubscribe;
  }, []);

  const syncUnsyncedS8 = async () => {
    const db = await getDB();
    const unsynced = await getUnsyncedS8Data(db);
    if (!unsynced?.length) return;

    const groupedByLocId = unsynced.reduce((acc, item) => {
      acc[item.loc_ID] = acc[item.loc_ID] || [];
      acc[item.loc_ID].push(item);
      return acc;
    }, {});

    for (const loc_ID in groupedByLocId) {
      const group = groupedByLocId[loc_ID].map(item => ({
        id: 0,
        aC_Name: item.aC_Name,
        village_Name: item.village_Name,
        loc_ID: item.loc_ID,
        main_Needs_of_People: item.main_Needs_of_People,
        date_of_Update: new Date().toISOString(),
      }));
      try {
        const res = await axios.post("http://apilmapping.pollfirst.in/api/TblS9/InsertOrUpdateMultiple", group);
        if (res.data.success) {
          await markS8AsSynced(db, loc_ID);
        }
      } catch (err) {
        console.log("Sync failed for loc:", loc_ID);
      }
    }
  };



  const handleNext = async () => {
    const success = await handleSave();
    if (success) {
      navigation.navigate("S_9", {
        location: locationName,
        village: locId,
      });
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Main Developmental Needs of the People of the Area
      </Text>
      <Text style={styles.subtitle}>
        (ଅଞ୍ଚଳବାସୀଙ୍କ ମୁଖ୍ୟ ଉନ୍ନୟନାତ୍ମକ ଆବଶ୍ୟକତା)
      </Text>

      {formData.map((entry, index) => (
        <View key={index} style={styles.row}>
          <Text style={styles.label}>{index + 1}.</Text>
          <TextInput
            style={styles.input}
            value={entry.need}
            onChangeText={(text) => handleChange(index, text)}
            placeholder={`Enter need ${index + 1}`}
            editable={index === 0 || formData[index - 1].need.trim() !== ""}
          />
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, { backgroundColor: "#6b7280" }]} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { backgroundColor: "#f59e0b" }]} onPress={handleSave}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { backgroundColor: "#2563eb" }]} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f0f0f0",
    flexGrow: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 6,
    color: "#1e293b",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "#475569",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  label: {
    width: 20,
    fontWeight: "bold",
    fontSize: 16,
  },
  input: {
    flex: 1,
    borderColor: "#cbd5e1",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fff",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 4,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default S_8;
