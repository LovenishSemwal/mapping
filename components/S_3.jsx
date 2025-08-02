// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   StyleSheet,
//   Alert,
//   TouchableOpacity,
//   ScrollView,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const S_3 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const [dominantCommunity, setDominantCommunity] = useState("");
//   const [recordId, setRecordId] = useState(null);

//   const [location, setLocation] = useState("");
//   const [village, setVillage] = useState("");

//   // ✅ Get params from previous screen or AsyncStorage (like React Router's URL params)
//   useEffect(() => {
//     const getParams = async () => {
//       const storedLocation = route.params?.location || (await AsyncStorage.getItem("selectedLocation"));
//       const storedVillage = route.params?.village || (await AsyncStorage.getItem("selectedVillage"));
//       setLocation(storedLocation);
//       setVillage(storedVillage);
//     };
//     getParams();
//   }, []);

//   // ✅ Fetch existing data if village exists
//   useEffect(() => {
//     if (village) {
//       axios
//         .post(
//           "http://apilmapping.pollfirst.in/api/TblS3/GetByLocId",
//           `"${village}"`,
//           {
//             headers: { "Content-Type": "application/json" },
//           }
//         )
//         .then((res) => {
//           const data = res.data;
//           setDominantCommunity(data.p_Name || "");
//           setRecordId(data.id);
//         })
//         .catch((err) => {
//           console.error("Error fetching S_3 data:", err);
//           Alert.alert("Error", "Failed to fetch data.");
//         });
//     }
//   }, [village]);

//   // ✅ Save logic (Update or Insert)
//   const handleUpdate = () => {
//     const payload = {
//       id: recordId || 0,
//       ac_Name: location,
//       village_Name: "",
//       loc_ID: village,
//       p_Name: dominantCommunity,
//     };

//     axios
//       .post("http://apilmapping.pollfirst.in/api/TblS3/InsertOrUpdate", payload)
//       .then(() => {
//         Alert.alert("Success", "Saved successfully.");
//       })
//       .catch((err) => {
//         console.error("Save failed:", err);
//         Alert.alert("Error", "Error saving data.");
//       });
//   };

//   const handleNext = async () => {
//     const payload = {
//       id: recordId || 0,
//       ac_Name: location,
//       village_Name: "",
//       loc_ID: village,
//       p_Name: dominantCommunity,
//     };

//     try {
//       await axios.post("http://apilmapping.pollfirst.in/api/TblS3/InsertOrUpdate", payload);
//       Alert.alert("Success", "Saved successfully.", [
//         {
//           text: "OK",
//           onPress: () => {
//             navigation.navigate("S_4", {
//               location,
//               village,
//             });
//           },
//         },
//       ]);
//     } catch (err) {
//       console.error("Save failed:", err);
//       Alert.alert("Error", "Error saving data.");
//     }
//   };

//   const handleBack = () => {
//     navigation.goBack();
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Form: S_3</Text>

//       <Text style={styles.label}>
//         Which community or social groups dominate the political equations in the area?
//         {"\n"}
//         (ଏହିଅଞ୍ଚଳର ରାଜନୈତିକ ସମୀକରଣକୁ କେଉଁ ସମ୍ପ୍ରଦାୟ ବା ସାମାଜିକ ଗୋଷ୍ଠୀ ଆଧିପତ୍ୟ କରୁଛି?)
//       </Text>

//       <TextInput
//         value={dominantCommunity}
//         onChangeText={setDominantCommunity}
//         placeholder="Enter your answer here"
//         multiline
//         numberOfLines={4}
//         style={styles.textarea}
//       />

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={[styles.button, { backgroundColor: "#9ca3af" }]} onPress={handleBack}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={[styles.button, { backgroundColor: "#facc15" }]} onPress={handleUpdate}>
//           <Text style={styles.buttonText}>Save</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={[styles.button, { backgroundColor: "#3b82f6" }]} onPress={handleNext}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: "#fff",
//     flexGrow: 1,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "600",
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 12,
//     color: "#374151",
//   },
//   textarea: {
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 8,
//     padding: 12,
//     minHeight: 100,
//     textAlignVertical: "top",
//     fontSize: 16,
//     marginBottom: 20,
//   },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   button: {
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 8,
//     minWidth: 80,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "white",
//     fontWeight: "600",
//   },
// });

// export default S_3;



import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  getDB,
  createS3Table,
  saveS3Local,
  getS3ByLocId,
  getUnsyncedS3Data,
  markS3AsSynced,
} from "../utils/Sqlite"; // make sure these are implemented

const S_3 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [dominantCommunity, setDominantCommunity] = useState("");
  const [location, setLocation] = useState("");
  const [village, setVillage] = useState("");

  useEffect(() => {
    const init = async () => {
      const storedLocation = route.params?.location || (await AsyncStorage.getItem("selectedLocation"));
      const storedVillage = route.params?.village || (await AsyncStorage.getItem("selectedVillage"));
      setLocation(storedLocation);
      setVillage(storedVillage);

      const db = await getDB();
      await createS3Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await axios.post("http://apilmapping.pollfirst.in/api/TblS3/GetByLocId", `"${storedVillage}"`, {
            headers: { "Content-Type": "application/json" },
          });
          const data = res.data;
          setDominantCommunity(data.p_Name || "");
        } catch {
          Alert.alert("Error", "Could not fetch online data.");
        }
      } else {
        const localData = await getS3ByLocId(db, storedVillage);
        if (localData) {
          setDominantCommunity(localData.p_Name);
        }
      }
    };
    init();
  }, []);

  const handleUpdate = async () => {
    const payload = {
      id: 0,
      ac_Name: location,
      village_Name: "",
      loc_ID: village,
      p_Name: dominantCommunity,
    };

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        await axios.post("http://apilmapping.pollfirst.in/api/TblS3/InsertOrUpdate", payload);
        await saveS3Local(db, payload);
        await markS3AsSynced(db, village);
        Alert.alert("Success", "Saved and synced.");
        return true;
      } catch (err) {
        await saveS3Local(db, payload);
        Alert.alert("Saved locally", "Will sync when online.");
        return false;
      }
    } else {
      await saveS3Local(db, payload);
      Alert.alert("Offline", "Saved locally. Will sync when online.");
      return true;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS3Data(db);
    for (let item of unsynced) {
      try {
        await axios.post("http://apilmapping.pollfirst.in/api/TblS3/InsertOrUpdate", {
          id: 0,
          ac_Name: item.ac_Name,
          village_Name: item.village_Name,
          loc_ID: item.loc_ID,
          p_Name: item.p_Name,
        });
        await markS3AsSynced(db, item.loc_ID);
      } catch {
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
      navigation.navigate("S_4", { location, village });
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Form: S_3</Text>

      <Text style={styles.label}>
        Which community or social groups dominate the political equations in the area?
        {"\n"}(ଏହିଅଞ୍ଚଳର ରାଜନୈତିକ ସମୀକରଣକୁ କେଉଁ ସମ୍ପ୍ରଦାୟ ବା ସାମାଜିକ ଗୋଷ୍ଠୀ ଆଧିପତ୍ୟ କରୁଛି?)
      </Text>

      <TextInput
        value={dominantCommunity}
        onChangeText={setDominantCommunity}
        placeholder="Enter your answer here"
        multiline
        numberOfLines={4}
        style={styles.textarea}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, { backgroundColor: "#9ca3af" }]} onPress={handleBack}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: "#facc15" }]} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: "#3b82f6" }]} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 12,
    color: "#374151",
  },
  textarea: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
    textAlignVertical: "top",
    fontSize: 16,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    minWidth: 80,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});

export default S_3;
