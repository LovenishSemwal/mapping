// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   StyleSheet,
//   ActivityIndicator,
//   Alert,
//   TouchableOpacity,
//   ScrollView,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useNavigation } from "@react-navigation/native";
// import axios from "axios";

// const S_2 = () => {
//   const [strongParty, setStrongParty] = useState("");
//   const [reasons, setReasons] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [location, setLocation] = useState("");
//   const [village, setVillage] = useState("");

//   const navigation = useNavigation();

//   useEffect(() => {
//     const fetchParams = async () => {
//       const loc = await AsyncStorage.getItem("selectedLocation");
//       const vil = await AsyncStorage.getItem("selectedVillage");

//       setLocation(loc || "");
//       setVillage(vil || "");

//       if (vil) {
//         try {
//           const res = await axios.post(
//             "http://apilmapping.pollfirst.in/api/TblS2/GetByLocId",
//             JSON.stringify(vil),
//             { headers: { "Content-Type": "application/json" } }
//           );

//           const data = res.data;
//           if (data) {
//             setStrongParty(data.party || "");
//             setReasons(data.reasons || "");
//           }
//         } catch (err) {
//           Alert.alert("Error", "Failed to load data from server");
//         } finally {
//           setLoading(false);
//         }
//       }
//     };

//     fetchParams();
//   }, []);

//   const handleSubmit = async (goNext = false) => {
//     const requestBody = {
//       id: 0,
//       ac_Name: location,
//       village_Name: "",
//       loc_ID: village,
//       party: strongParty,
//       reasons: reasons,
//       date_of_Update: new Date().toISOString(),
//     };

//     try {
//       const res = await axios.post(
//         "http://apilmapping.pollfirst.in/api/TblS2/InsertOrUpdate",
//         requestBody,
//         { headers: { "Content-Type": "application/json" } }
//       );

//       if (res.status === 200) {
//         Alert.alert("Success", res.data, [
//           {
//             text: "OK",
//             onPress: () => {
//               if (goNext) {
//                 navigation.navigate("S_3"); // ⚠️ Ensure S_3 is registered in navigator
//               }
//             },
//           },
//         ]);
//       } else {
//         Alert.alert("Error", res.data || "Update failed");
//       }
//     } catch {
//       Alert.alert("Error", "Failed to update data");
//     }
//   };

//   if (loading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" color="blue" />
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Form: S_2</Text>

//       <Text style={styles.label}>
//         Which party appears stronger in the area? {"\n"}
//         (ଏହିଅଞ୍ଚଳରେ କେଉଁଦଳ ଅଧିକ ଶକ୍ତିଶାଳୀ ଜଣାପଡୁଛି?)
//       </Text>
//       <TextInput
//         value={strongParty}
//         onChangeText={setStrongParty}
//         style={styles.input}
//         placeholder="Enter party name"
//       />

//       <Text style={styles.label}>
//         What are the reasons? {"\n"}
//         (ଏହାର କାରଣ କ'ଣ?)
//       </Text>
//       <TextInput
//         value={reasons}
//         onChangeText={setReasons}
//         style={[styles.input, { height: 100 }]}
//         multiline
//         placeholder="Enter reasons"
//       />

//       <View style={styles.buttonContainer}>
//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: "#6b7280" }]}
//           onPress={() => navigation.goBack()}
//         >
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: "#f59e0b" }]}
//           onPress={() => handleSubmit(false)}
//         >
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.button, { backgroundColor: "#3b82f6" }]}
//           onPress={() => handleSubmit(true)}
//         >
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//   },
//   center: {
//     flex: 1,
//     justifyContent: "center",
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 24,
//     color: "#1e3a8a",
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 8,
//     color: "#374151",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 16,
//   },
//   buttonContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     gap: 8,
//   },
//   button: {
//     flex: 1,
//     paddingVertical: 12,
//     marginHorizontal: 5,
//     borderRadius: 6,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "white",
//     fontWeight: "bold",
//   },
// });

// export default S_2;


import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import {
  getDB,
  createS2Table,
  saveS2Local,
  getS2ByLocId,
  getUnsyncedS2Data,
  markS2AsSynced,
} from "../utils/Sqlite";

const S_2 = () => {
  const [strongParty, setStrongParty] = useState("");
  const [reasons, setReasons] = useState("");
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState("");
  const [village, setVillage] = useState("");
  const [villageName, setVillageName] = useState(""); //  Add this line


  const navigation = useNavigation();

  useEffect(() => {
    const fetchParams = async () => {
      const db = await getDB();
      await createS2Table(db);

      const loc = await AsyncStorage.getItem("selectedLocation");
      const vil = await AsyncStorage.getItem("selectedVillage");
      const vilName = await AsyncStorage.getItem("selectedVillageName"); // Add this


      setLocation(loc || "");
      setVillage(vil || "");
      setVillageName(vilName || ""); // <--- NEW


      const net = await NetInfo.fetch();

      if (vil) {
        if (net.isConnected) {
          try {
            const res = await axios.post(
              "http://apilmapping.pollfirst.in/api/TblS2/GetByLocId",
              JSON.stringify(vil),
              { headers: { "Content-Type": "application/json" } }
            );

            const data = res.data;
            if (data) {
              setStrongParty(data.party || "");
              setReasons(data.reasons || "");
            }
          } catch (err) {
            Alert.alert("Error", "Failed to load data from server");
          } finally {
            setLoading(false);
          }
        } else {
          const local = await getS2ByLocId(db, vil);
          if (local) {
            setStrongParty(local.party);
            setReasons(local.reasons);
          }
          setLoading(false);
        }
      }
    };

    fetchParams();
  }, []);

  const handleSubmit = async (goNext = false) => {
    const payload = {
      id: 0,
      ac_Name: location,
      village_Name: villageName,  //  use this
      loc_ID: village,
      party: strongParty,
      reasons: reasons,
      date_of_Update: new Date().toISOString(),
    };


    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        const res = await axios.post(
          "http://apilmapping.pollfirst.in/api/TblS2/InsertOrUpdate",
          payload,
          { headers: { "Content-Type": "application/json" } }
        );

        if (res.status === 200) {
          Alert.alert("Success", res.data || "Synced with server");
          await saveS2Local(db, payload);
          await markS2AsSynced(db, village);

          if (goNext) navigation.navigate("S_3");
        } else {
          Alert.alert("Error", res.data || "Update failed");
          await saveS2Local(db, payload);
        }
      } catch {
        Alert.alert("Offline", "Saved locally. Will sync when online.");
        await saveS2Local(db, payload);
      }
    } else {
      await saveS2Local(db, payload);
      Alert.alert("Offline", "Saved locally. Will sync when online.");
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS2Data(db);
    for (let item of unsynced) {
      try {
        const res = await axios.post(
          "http://apilmapping.pollfirst.in/api/TblS2/InsertOrUpdate",
          {
            id: 0,
            ac_Name: item.ac_Name,
            village_Name: "",
            loc_ID: item.loc_ID,
            party: item.party,
            reasons: item.reasons,
            date_of_Update: new Date().toISOString(),
          },
          { headers: { "Content-Type": "application/json" } }
        );
        if (res.status === 200) {
          await markS2AsSynced(db, item.loc_ID);
        }
      } catch {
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

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="blue" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Form: S_2</Text>

      <Text style={styles.label}>
        Which party appears stronger in the area? {"\n"}
        (ଏହିଅଞ୍ଚଳରେ କେଉଁଦଳ ଅଧିକ ଶକ୍ତିଶାଳୀ ଜଣାପଡୁଛି?)
      </Text>
      <TextInput
        value={strongParty}
        onChangeText={setStrongParty}
        style={styles.input}
        placeholder="Enter party name"
      />

      <Text style={styles.label}>
        What are the reasons? {"\n"}
        (ଏହାର କାରଣ କ'ଣ?)
      </Text>
      <TextInput
        value={reasons}
        onChangeText={setReasons}
        style={[styles.input, { height: 100 }]}
        multiline
        placeholder="Enter reasons"
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#6b7280" }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#f59e0b" }]}
          onPress={() => handleSubmit(false)}
        >
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#3b82f6" }]}
          onPress={() => handleSubmit(true)}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 24,
    color: "#1e3a8a",
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: "#374151",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default S_2;

