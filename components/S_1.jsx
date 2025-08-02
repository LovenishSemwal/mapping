// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ActivityIndicator,
//   ScrollView,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_1 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const [areaType, setAreaType] = useState("");
//   const [villageName, setVillageName] = useState("");
//   const [loading, setLoading] = useState(true);

//   const location = route.params?.location;
//   const village = route.params?.village;

//   useEffect(() => {
//     if (village) {
//       fetch("http://apilmapping.pollfirst.in/api/TblS1/GetByLocId", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(village),
//       })
//         .then((res) => {
//           if (!res.ok) throw new Error("Fetch failed");
//           return res.json();
//         })
//         .then((data) => {
//           setAreaType(data.area || "");
//           setVillageName(data.village_Name || "");
//         })
//         .catch(() => {
//           Alert.alert("Error", "Failed to fetch village data.");
//         })
//         .finally(() => setLoading(false));
//     }
//   }, [village]);

//   const handleSave = async () => {
//     const body = {
//       id: 0,
//       aC_Name: location || "",
//       village_Name: villageName || "",
//       loc_ID: village || "",
//       area: areaType || "",
//       date_of_Update: new Date().toISOString(),
//     };

//     try {
//       const res = await fetch(
//         "http://apilmapping.pollfirst.in/api/TblS1/InsertOrUpdate",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(body),
//         }
//       );
//       const result = await res.json();
//       if (res.ok) {
//         Alert.alert("Success", result.message);
//       } else {
//         Alert.alert("Error", result.message || "Something went wrong");
//       }
//     } catch (error) {
//       console.error("Save failed:", error);
//       Alert.alert("Error", "Failed to save data.");
//     }
//   };

//   const handleNext = async () => {
//     await handleSave();
//     navigation.navigate("S_2", {
//       location,
//       village,
//     });
//   };

//   const handleBack = () => {
//     navigation.goBack();
//   };

//   if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Form: S_1</Text>

//       <Text style={styles.label}>Type of Area? (ଅଞ୍ଚଳର ପ୍ରକାର?)</Text>
//       <TextInput
//         value={areaType}
//         onChangeText={setAreaType}
//         placeholder="Enter area type"
//         style={styles.input}
//       />

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
//           <Text style={styles.btnText}>Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
//           <Text style={styles.btnText}>Save</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
//           <Text style={styles.btnText}>Next</Text>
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
//     fontSize: 24,
//     textAlign: "center",
//     marginBottom: 20,
//     fontWeight: "bold",
//   },
//   label: {
//     marginBottom: 8,
//     fontWeight: "600",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 20,
//   },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   backBtn: {
//     backgroundColor: "#9CA3AF",
//     padding: 10,
//     borderRadius: 8,
//     flex: 1,
//     marginRight: 5,
//   },
//   saveBtn: {
//     backgroundColor: "#F59E0B",
//     padding: 10,
//     borderRadius: 8,
//     flex: 1,
//     marginHorizontal: 5,
//   },
//   nextBtn: {
//     backgroundColor: "#3B82F6",
//     padding: 10,
//     borderRadius: 8,
//     flex: 1,
//     marginLeft: 5,
//   },
//   btnText: {
//     color: "white",
//     textAlign: "center",
//     fontWeight: "600",
//   },
// });

// export default S_1;




import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import {
  getDB,
  createS1Table,
  saveS1Local,
  getS1ByLocId,
  getUnsyncedS1Data,
  markS1AsSynced,
} from "../utils/Sqlite"; 

const S_1 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [areaType, setAreaType] = useState("");
  const [villageName, setVillageName] = useState("");
  const [loading, setLoading] = useState(true);

  const location = route.params?.location;
  const village = route.params?.village;

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS1Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await fetch("http://apilmapping.pollfirst.in/api/TblS1/GetByLocId", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(village),
          });
          const data = await res.json();
          setAreaType(data.area || "");
          setVillageName(data.village_Name || "");
        } catch {
          Alert.alert("Error", "Failed to fetch village data.");
        }
      } else {
        const local = await getS1ByLocId(db, village);
        if (local) {
          setAreaType(local.area);
          setVillageName(local.village_Name);
        }
      }
      setLoading(false);
    };

    loadData();
  }, [village]);

  const handleSave = async () => {
    const payload = {
      id: 0,
      aC_Name: location || "",
      village_Name: villageName || "",
      loc_ID: village || "",
      area: areaType || "",
      date_of_Update: new Date().toISOString(),
    };

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        const res = await fetch("http://apilmapping.pollfirst.in/api/TblS1/InsertOrUpdate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await res.json();
        if (res.ok) {
          Alert.alert("Success", result.message || "Synced with server");
          await saveS1Local(db, payload);
          await markS1AsSynced(db, village);
        } else {
          Alert.alert("Error", result.message || "Server error");
          await saveS1Local(db, payload);
        }
      } catch {
        Alert.alert("Offline", "Saved locally. Sync later.");
        await saveS1Local(db, payload);
      }
    } else {
      await saveS1Local(db, payload);
      Alert.alert("Offline", "Saved locally. Sync later.");
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS1Data(db);
    for (let item of unsynced) {
      try {
        const res = await fetch("http://apilmapping.pollfirst.in/api/TblS1/InsertOrUpdate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: 0,
            aC_Name: item.aC_Name,
            village_Name: item.village_Name,
            loc_ID: item.loc_ID,
            area: item.area,
            date_of_Update: new Date().toISOString(),
          }),
        });
        const result = await res.json();
        if (res.ok) {
          await markS1AsSynced(db, item.loc_ID);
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

  const handleNext = async () => {
    await handleSave();
    navigation.navigate("S_2", { location, village, villageName });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Form: S_1</Text>

      <Text style={styles.label}>Type of Area? (ଅଞ୍ଚଳର ପ୍ରକାର?)</Text>
      <TextInput
        value={areaType}
        onChangeText={setAreaType}
        placeholder="Enter area type"
        style={styles.input}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
          <Text style={styles.btnText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.btnText}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.btnText}>Next</Text>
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
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },
  label: {
    marginBottom: 8,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  backBtn: {
    backgroundColor: "#9CA3AF",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginRight: 5,
  },
  saveBtn: {
    backgroundColor: "#F59E0B",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
  },
  nextBtn: {
    backgroundColor: "#3B82F6",
    padding: 10,
    borderRadius: 8,
    flex: 1,
    marginLeft: 5,
  },
  btnText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  },
});

export default S_1;
