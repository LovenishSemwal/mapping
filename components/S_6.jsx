// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   ScrollView,
//   Alert,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_6 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const locationName = route.params?.location || "";
//   const locId = route.params?.village || "";

//   const [fields, setFields] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await axios.post(
//           "http://apilmapping.pollfirst.in/api/TblS7/GetByLocId",
//           locId,
//           {
//             headers: { "Content-Type": "application/json" },
//           }
//         );

//         if (Array.isArray(response.data) && response.data.length > 0) {
//           setFields(response.data.map((item) => item.mlA_Work_Done));
//         } else {
//           setFields([""]);
//         }
//       } catch (error) {
//         console.error("Fetch error", error);
//         setFields([""]);
//         Alert.alert("Error", "Failed to load data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [locId]);

//   const handleChange = (index, value) => {
//     const updated = [...fields];
//     updated[index] = value;
//     setFields(updated);
//   };

//   const saveData = async () => {
//     try {
//       const payload = fields.map((item) => ({
//         aC_Name: locationName,
//         village_Name: locationName,
//         loc_ID: locId,
//         mlA_Work_Done: item,
//       }));

//       await axios.post(
//         "http://apilmapping.pollfirst.in/api/TblS7/InsertOrUpdate",
//         payload,
//         { headers: { "Content-Type": "application/json" } }
//       );

//       return true;
//     } catch (error) {
//       console.error("Save error", error);
//       Alert.alert("Error", "Failed to save data");
//       return false;
//     }
//   };

//   const handleUpdate = async () => {
//     const success = await saveData();
//     if (success) {
//       Alert.alert("Success", "Data updated successfully");
//     }
//   };

//   const handleNext = async () => {
//     const success = await saveData();
//     if (success) {
//       Alert.alert("Success", "Data saved successfully", [
//         {
//           text: "OK",
//           onPress: () => {
//             navigation.navigate("S_7", {
//               location: locationName,
//               village: locId,
//             });
//           },
//         },
//       ]);
//     }
//   };

//   if (loading) {
//     return (
//       <View style={styles.centered}>
//         <ActivityIndicator size="large" color="#2563eb" />
//         <Text style={{ marginTop: 10 }}>Loading...</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>Main Development Work by MLA/MP</Text>
//       <Text style={styles.subtext}>
//         ଏହି ଅଞ୍ଚଳରେ ବିଧାୟକ/ସାଂସଦଙ୍କ ଦ୍ୱାରା କରାଯାଇଥିବା ମୁଖ୍ୟ ଉନ୍ନୟନ କାର୍ଯ୍ୟ
//       </Text>

//       {fields.map((field, index) => (
//         <View key={index} style={styles.inputRow}>
//           <Text style={styles.serial}>{index + 1}.</Text>
//           <TextInput
//             value={field}
//             onChangeText={(value) => handleChange(index, value)}
//             placeholder={`Enter work ${index + 1}`}
//             style={styles.input}
//           />
//         </View>
//       ))}

//       <View style={styles.buttonContainer}>
//         <TouchableOpacity
//           onPress={() => navigation.goBack()}
//           style={[styles.button, { backgroundColor: "#9ca3af" }]}
//         >
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           onPress={handleUpdate}
//           style={[styles.button, { backgroundColor: "#eab308" }]}
//         >
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           onPress={handleNext}
//           style={[styles.button, { backgroundColor: "#2563eb" }]}
//         >
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// export default S_6;

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: "#fff",
//   },
//   header: {
//     fontSize: 22,
//     fontWeight: "bold",
//     color: "#2563eb",
//     marginBottom: 6,
//   },
//   subtext: {
//     marginBottom: 18,
//     color: "#4b5563",
//   },
//   inputRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 12,
//   },
//   serial: {
//     width: 24,
//     fontSize: 16,
//   },
//   input: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 8,
//     paddingHorizontal: 10,
//     paddingVertical: 8,
//     marginLeft: 8,
//     fontSize: 16,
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
//   centered: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });



import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Alert,
} from "react-native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from "@react-navigation/native";

import {
  getDB,
  createS6Table,
  saveS6Local,
  getS6ByLocId,
  getUnsyncedS6Data,
  markS6AsSynced,
} from "../utils/Sqlite";

const S_6 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const locationName = route.params?.location || "";
  const locId = route.params?.village || "";

  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const db = await getDB();
      await createS6Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await axios.post(
            "http://apilmapping.pollfirst.in/api/TblS7/GetByLocId",
            locId,
            { headers: { "Content-Type": "application/json" } }
          );
          const data = res.data;
          if (Array.isArray(data) && data.length > 0) {
            setFields(data.map((item) => item.mlA_Work_Done));
          } else {
            setFields([""]);
          }
        } catch {
          Alert.alert("Error", "Could not fetch data");
          setFields([""]);
        }
      } else {
        const localData = await getS6ByLocId(db, locId);
        if (localData.length > 0) {
          setFields(localData.map(item => item.mlA_Work_Done));
        } else {
          setFields([""]);
        }
      }
      setLoading(false);
    };

    load();
  }, [locId]);

  const handleChange = (index, value) => {
    const updated = [...fields];
    updated[index] = value;
    setFields(updated);
  };

  const buildPayload = () => fields.map((item) => ({
    aC_Name: locationName,
    village_Name: locationName,
    loc_ID: locId,
    mlA_Work_Done: item,
  }));

  const handleUpdate = async () => {
    const payload = buildPayload();
    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        await axios.post(
          "http://apilmapping.pollfirst.in/api/TblS7/InsertOrUpdate",
          payload,
          { headers: { "Content-Type": "application/json" } }
        );
        Alert.alert("Success", "Data synced");
        await saveS6Local(db, payload);
        await markS6AsSynced(db, locId);
        return true;
      } catch (err) {
        Alert.alert("Error", "Server error. Saved locally.");
        await saveS6Local(db, payload);
        return false;
      }
    } else {
      await saveS6Local(db, payload);
      Alert.alert("Offline", "Saved locally. Will sync when online.");
      return true;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS6Data(db);
    for (let item of unsynced) {
      try {
        await axios.post(
          "http://apilmapping.pollfirst.in/api/TblS7/InsertOrUpdate",
          [{
            aC_Name: item.aC_Name,
            village_Name: item.village_Name,
            loc_ID: item.loc_ID,
            mlA_Work_Done: item.mlA_Work_Done,
          }],
          { headers: { "Content-Type": "application/json" } }
        );
        await markS6AsSynced(db, item.loc_ID);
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
      Alert.alert("Success", "Data saved successfully", [
        {
          text: "OK",
          onPress: () => {
            navigation.navigate("S_7", { location: locationName, village: locId });
          },
        },
      ]);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={{ marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Main Development Work by MLA/MP</Text>
      <Text style={styles.subtext}>
        ଏହି ଅଞ୍ଚଳରେ ବିଧାୟକ/ସାଂସଦଙ୍କ ଦ୍ୱାରା କରାଯାଇଥିବା ମୁଖ୍ୟ ଉନ୍ନୟନ କାର୍ଯ୍ୟ
      </Text>

      {fields.map((field, index) => (
        <View key={index} style={styles.inputRow}>
          <Text style={styles.serial}>{index + 1}.</Text>
          <TextInput
            value={field}
            onChangeText={(value) => handleChange(index, value)}
            placeholder={`Enter work ${index + 1}`}
            style={styles.input}
          />
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.button, { backgroundColor: "#9ca3af" }]}
        >
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleUpdate}
          style={[styles.button, { backgroundColor: "#eab308" }]}
        >
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleNext}
          style={[styles.button, { backgroundColor: "#2563eb" }]}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default S_6;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 6,
  },
  subtext: {
    marginBottom: 18,
    color: "#4b5563",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  serial: {
    width: 24,
    fontSize: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginLeft: 8,
    fontSize: 16,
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
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
