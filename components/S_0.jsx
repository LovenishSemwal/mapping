// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   Alert,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_0 = () => {
//   const [blockName, setBlockName] = useState("");
//   const [gramPanchayat, setGramPanchayat] = useState("");
//   const [villageName, setVillageName] = useState("");
//   const [acName, setAcName] = useState("");

//   const navigation = useNavigation();
//   const route = useRoute();

//   const location = route.params?.location;
//   const village = route.params?.village;

//   useEffect(() => {
//     if (location) setAcName(location);

//     const fetchData = async () => {
//       if (!village) return;
//       try {
//         const response = await axios.post("http://apilmapping.pollfirst.in/api/TblS0/GetByLocId", {
//           loc_ID: village,
//         });

//         const data = response.data;
//         setBlockName(data.block_Name || "");
//         setGramPanchayat(data.gram_Panchayat || "");
//         setVillageName(data.village_Name || "");
//       } catch (error) {
//         console.error("Error fetching location data:", error);
//         Alert.alert("Error", "Could not fetch location data.");
//       }
//     };

//     fetchData();
//   }, [village]);

//   const handleUpdate = async () => {
//     try {
//       const payload = {
//         id: 0,
//         aC_Name: acName,
//         village_Name: villageName,
//         loc_ID: village,
//         block_Name: blockName,
//         gram_Panchayat: gramPanchayat,
//         date_of_Update: new Date().toISOString(),
//       };

//       const response = await axios.post("http://apilmapping.pollfirst.in/api/TblS0/InsertOrUpdate", payload);

//       Alert.alert("Success", response.data);
//       return true;
//     } catch (error) {
//       console.error("Error saving data:", error);
//       Alert.alert("Error", "Failed to save the data.");
//       return false;
//     }
//   };

//   const handleNext = async () => {
//     const saved = await handleUpdate();
//     if (saved) {
//       navigation.navigate("S_1", { location, village }); // navigate to S_1 screen
//     }
//   };

//   const handleBack = () => {
//     navigation.goBack();
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//       style={{ flex: 1 }}
//     >
//       <ScrollView contentContainerStyle={styles.container}>
//         <Text style={styles.title}>Form: S_0</Text>

//         <Text style={styles.label}>BLOCK NAME (ବ୍ଲକ୍ ନାମ)</Text>
//         <TextInput
//           style={styles.input}
//           value={blockName}
//           onChangeText={setBlockName}
//           placeholder="Enter block name"
//         />

//         <Text style={styles.label}>GRAM PANCHAYAT (ଗ୍ରାମ ପଞ୍ଚାୟତ)</Text>
//         <TextInput
//           style={styles.input}
//           value={gramPanchayat}
//           onChangeText={setGramPanchayat}
//           placeholder="Enter gram panchayat"
//         />

//         <View style={styles.buttonRow}>
//           <TouchableOpacity style={[styles.button, { backgroundColor: "#6b7280" }]} onPress={handleBack}>
//             <Text style={styles.buttonText}>Back</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={[styles.button, { backgroundColor: "#f59e0b" }]} onPress={handleUpdate}>
//             <Text style={styles.buttonText}>Save</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={[styles.button, { backgroundColor: "#3b82f6" }]} onPress={handleNext}>
//             <Text style={styles.buttonText}>Next</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#fff",
//     flexGrow: 1,
//     justifyContent: "center",
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 24,
//     textAlign: "center",
//     color: "#1e3a8a",
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginBottom: 6,
//     color: "#374151",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 6,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     marginBottom: 18,
//     fontSize: 16,
//   },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 20,
//   },
//   button: {
//     flex: 1,
//     paddingVertical: 12,
//     marginHorizontal: 5,
//     borderRadius: 6,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "bold",
//     fontSize: 16,
//   },
// });

// export default S_0;



import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from "@react-navigation/native";

import {
  getDB,
  createS0Table,
  saveS0Local,
  getS0ByLocId,
  getUnsyncedS0Data,
  markS0AsSynced,
} from "../utils/Sqlite"; 

const S_0 = () => {
  const [blockName, setBlockName] = useState("");
  const [gramPanchayat, setGramPanchayat] = useState("");
  const [villageName, setVillageName] = useState("");
  const [acName, setAcName] = useState("");

  const navigation = useNavigation();
  const route = useRoute();

  const location = route.params?.location;
  const village = route.params?.village;

  useEffect(() => {
    if (location) setAcName(location);

    const load = async () => {
      const db = await getDB();
      await createS0Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await axios.post("http://apilmapping.pollfirst.in/api/TblS0/GetByLocId", {
            loc_ID: village,
          });
          const data = res.data;
          setBlockName(data.block_Name || "");
          setGramPanchayat(data.gram_Panchayat || "");
          setVillageName(data.village_Name || "");
        } catch {
          Alert.alert("Error", "Could not fetch location data.");
        }
      } else {
        const localData = await getS0ByLocId(db, village);
        if (localData) {
          setBlockName(localData.block_Name);
          setGramPanchayat(localData.gram_Panchayat);
          setVillageName(localData.village_Name);
        }
      }
    };

    load();
  }, [village]);

  const handleUpdate = async () => {
    const payload = {
      id: 0,
      aC_Name: acName,
      village_Name: villageName,
      loc_ID: village,
      block_Name: blockName,
      gram_Panchayat: gramPanchayat,
      date_of_Update: new Date().toISOString(),
    };

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        const res = await axios.post("http://apilmapping.pollfirst.in/api/TblS0/InsertOrUpdate", payload);
        Alert.alert("Success", res.data);
        await saveS0Local(db, payload);
        await markS0AsSynced(db, village);
        return true;
      } catch (error) {
        Alert.alert("Error", "Failed to sync with server. Saved locally.");
        await saveS0Local(db, payload);
        return false;
      }
    } else {
      await saveS0Local(db, payload);
      Alert.alert("Offline", "Data saved locally. Will sync when online.");
      return true;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS0Data(db);
    for (let item of unsynced) {
      try {
        const res = await axios.post("http://apilmapping.pollfirst.in/api/TblS0/InsertOrUpdate", {
          id: 0,
          aC_Name: item.aC_Name,
          village_Name: item.village_Name,
          loc_ID: item.loc_ID,
          block_Name: item.block_Name,
          gram_Panchayat: item.gram_Panchayat,
          date_of_Update: new Date().toISOString(),
        });
        if (res.data) {
          await markS0AsSynced(db, item.loc_ID);
        }
      } catch (err) {
        console.log("Failed to sync item:", item.loc_ID);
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
    const saved = await handleUpdate();
    if (saved) {
      navigation.navigate("S_1", { location, village });
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Form: S_0</Text>

        <Text style={styles.label}>BLOCK NAME (ବ୍ଲକ୍ ନାମ)</Text>
        <TextInput
          style={styles.input}
          value={blockName}
          onChangeText={setBlockName}
          placeholder="Enter block name"
        />

        <Text style={styles.label}>GRAM PANCHAYAT (ଗ୍ରାମ ପଞ୍ଚାୟତ)</Text>
        <TextInput
          style={styles.input}
          value={gramPanchayat}
          onChangeText={setGramPanchayat}
          placeholder="Enter gram panchayat"
        />

        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, { backgroundColor: "#6b7280" }]} onPress={handleBack}>
            <Text style={styles.buttonText}>Back</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, { backgroundColor: "#f59e0b" }]} onPress={handleUpdate}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, { backgroundColor: "#3b82f6" }]} onPress={handleNext}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
    color: "#1e3a8a",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    color: "#374151",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 18,
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default S_0;

