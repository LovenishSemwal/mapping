// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   ActivityIndicator
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_18 = () => {
//   const [strategy, setStrategy] = useState("");
//   const [existingId, setExistingId] = useState(0);
//   const [locationData, setLocationData] = useState({ acName: "", villageName: "" });
//   const [loading, setLoading] = useState(false);
//   const navigation = useNavigation();
//   const route = useRoute();

//   const locId = route.params?.village || "";
//   const locationName = route.params?.location || "";

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const [s20Res, villageRes] = await Promise.all([
//           axios.get(`http://apilmapping.pollfirst.in/api/TblS20/GetByLocId/${locId}`),
//           axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
//         ]);

//         if (s20Res.data) {
//           setExistingId(s20Res.data.id);
//           setStrategy(s20Res.data.position);
//           setLocationData({
//             acName: s20Res.data.ac_Name,
//             villageName: s20Res.data.village_Name
//           });
//         } else {
//           setLocationData({
//             acName: locationName,
//             villageName: villageRes.data
//           });
//         }
//         setLoading(false);
//       } catch (err) {
//         console.error("Error fetching data", err);
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [locId]);

//   const updateData = async () => {
//     if (!strategy.trim()) {
//       Alert.alert("Validation", "Please enter a strategy before updating.");
//       return false;
//     }

//     const payload = {
//       id: existingId || 0,
//       ac_Name: locationData.acName || locationName,
//       village_Name: locationData.villageName,
//       loc_ID: locId,
//       position: strategy,
//       date_of_Update: new Date().toISOString()
//     };

//     try {
//       await axios.post("http://apilmapping.pollfirst.in/api/TblS20/InsertOrUpdate", payload);
//       Alert.alert("Success", "Strategy updated successfully!");
//       return true;
//     } catch (err) {
//       Alert.alert("Error", "Failed to update data!" + err.message);
//       return false;
//     }
//   };

//   const handleBack = () => {
//     navigation.goBack();
//   };

//   const handleUpdate = async () => {
//     await updateData();
//   };

//   const handleNext = async () => {
//     const success = await updateData();
//     if (success) {
//       navigation.navigate("S_19", {
//         village: locId,
//         location: locationName
//       });
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//       style={{ flex: 1 }}
//     >
//       <ScrollView contentContainerStyle={styles.container}>
//         <View style={styles.card}>
//           <Text style={styles.heading}>Suggested Locality/Booth Strategy</Text>

//           {loading ? (
//             <ActivityIndicator size="large" color="#2563eb" />
//           ) : (
//             <>
//               <Text style={styles.label}>
//                 1. Suggested Locality/ Booth strategy
//               </Text>
//               <TextInput
//                 multiline
//                 numberOfLines={10}
//                 style={styles.textarea}
//                 value={strategy}
//                 onChangeText={setStrategy}
//                 placeholder="Enter strategy here..."
//               />

//               <View style={styles.buttonRow}>
//                 <TouchableOpacity style={[styles.button, styles.gray]} onPress={handleBack}>
//                   <Text style={styles.buttonText}>Back</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={[styles.button, styles.yellow]} onPress={handleUpdate}>
//                   <Text style={styles.buttonText}>Update</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={[styles.button, styles.blue]} onPress={handleNext}>
//                   <Text style={styles.buttonText}>Next</Text>
//                 </TouchableOpacity>
//               </View>
//             </>
//           )}
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     alignItems: "center"
//   },
//   card: {
//     width: "100%",
//     maxWidth: 600,
//     backgroundColor: "#f9fafb",
//     borderRadius: 8,
//     padding: 16,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   heading: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#1e3a8a",
//     marginBottom: 16,
//     textAlign: "center"
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: "600",
//     marginBottom: 8
//   },
//   textarea: {
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 8,
//     padding: 10,
//     height: 150,
//     textAlignVertical: "top",
//     backgroundColor: "#fff"
//   },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 20
//   },
//   button: {
//     flex: 1,
//     paddingVertical: 10,
//     marginHorizontal: 5,
//     borderRadius: 8,
//     alignItems: "center"
//   },
//   gray: { backgroundColor: "#4b5563" },
//   yellow: { backgroundColor: "#f59e0b" },
//   blue: { backgroundColor: "#2563eb" },
//   buttonText: {
//     color: "#fff",
//     fontWeight: "bold"
//   }
// });

// export default S_18;




import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from "react-native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  getDB,
  createS18Table,
  saveS18Local,
  getS18ByLocId,
  getUnsyncedS18Data,
  markS18AsSynced,
} from "../utils/Sqlite";

const S_18 = () => {
  const [strategy, setStrategy] = useState("");
  const [existingId, setExistingId] = useState(0);
  const [locationData, setLocationData] = useState({ acName: "", villageName: "" });
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();
  const route = useRoute();

  const locId = route.params?.village || "";
  const locationName = route.params?.location || "";

  useEffect(() => {
    const fetchData = async () => {
      const db = await getDB();
      await createS18Table(db);

      const net = await NetInfo.fetch();

      try {
        setLoading(true);
        if (net.isConnected) {
          const [s20Res, villageRes] = await Promise.all([
            axios.get(`http://apilmapping.pollfirst.in/api/TblS20/GetByLocId/${locId}`),
            axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
          ]);

          if (s20Res.data) {
            setExistingId(s20Res.data.id);
            setStrategy(s20Res.data.position);
            setLocationData({
              acName: s20Res.data.ac_Name,
              villageName: s20Res.data.village_Name
            });
          } else {
            setLocationData({
              acName: locationName,
              villageName: villageRes.data
            });
          }
        } else {
          const local = await getS18ByLocId(db, locId);
          if (local) {
            setExistingId(local.id);
            setStrategy(local.position);
            setLocationData({
              acName: local.ac_Name,
              villageName: local.village_Name,
            });
          }
        }
      } catch (err) {
        console.error("Error fetching data", err);
      }
      setLoading(false);
    };

    fetchData();
  }, [locId]);

  const updateData = async () => {
    if (!strategy.trim()) {
      Alert.alert("Validation", "Please enter a strategy before updating.");
      return false;
    }

    const payload = {
      id: existingId || 0,
      ac_Name: locationData.acName || locationName,
      village_Name: locationData.villageName,
      loc_ID: locId,
      position: strategy,
      date_of_Update: new Date().toISOString()
    };

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        await axios.post("http://apilmapping.pollfirst.in/api/TblS20/InsertOrUpdate", payload);
        Alert.alert("Success", "Strategy updated successfully!");
        await saveS18Local(db, payload);
        await markS18AsSynced(db, locId);
        return true;
      } catch (err) {
        Alert.alert("Offline", "Saved locally. Will sync later.");
        await saveS18Local(db, payload);
        return false;
      }
    } else {
      await saveS18Local(db, payload);
      Alert.alert("Offline", "Saved locally. Will sync later.");
      return false;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS18Data(db);
    for (let item of unsynced) {
      try {
        await axios.post("http://apilmapping.pollfirst.in/api/TblS20/InsertOrUpdate", {
          id: 0,
          ac_Name: item.ac_Name,
          village_Name: item.village_Name,
          loc_ID: item.loc_ID,
          position: item.position,
          date_of_Update: new Date().toISOString()
        });
        await markS18AsSynced(db, item.loc_ID);
      } catch (err) {
        console.log("Sync failed for:", item.loc_ID);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });
    return unsubscribe;
  }, []);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleUpdate = async () => {
    await updateData();
  };

  const handleNext = async () => {
    const success = await updateData();
    if (success) {
      navigation.navigate("S_19", {
        village: locId,
        location: locationName
      });
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.heading}>Suggested Locality/Booth Strategy</Text>

          {loading ? (
            <ActivityIndicator size="large" color="#2563eb" />
          ) : (
            <>
              <Text style={styles.label}>
                1. Suggested Locality/ Booth strategy
              </Text>
              <TextInput
                multiline
                numberOfLines={10}
                style={styles.textarea}
                value={strategy}
                onChangeText={setStrategy}
                placeholder="Enter strategy here..."
              />

              <View style={styles.buttonRow}>
                <TouchableOpacity style={[styles.button, styles.gray]} onPress={handleBack}>
                  <Text style={styles.buttonText}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, styles.yellow]} onPress={handleUpdate}>
                  <Text style={styles.buttonText}>Update</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, styles.blue]} onPress={handleNext}>
                  <Text style={styles.buttonText}>Next</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: "center"
  },
  card: {
    width: "100%",
    maxWidth: 600,
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e3a8a",
    marginBottom: 16,
    textAlign: "center"
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8
  },
  textarea: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 10,
    height: 150,
    textAlignVertical: "top",
    backgroundColor: "#fff"
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: "center"
  },
  gray: { backgroundColor: "#4b5563" },
  yellow: { backgroundColor: "#f59e0b" },
  blue: { backgroundColor: "#2563eb" },
  buttonText: {
    color: "#fff",
    fontWeight: "bold"
  }
});


export default S_18;
