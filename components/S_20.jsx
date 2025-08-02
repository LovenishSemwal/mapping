// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   Alert,
//   Modal,
//   FlatList,
//   ActivityIndicator,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_20 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const locId = route.params?.village || "";
//   const locationName = route.params?.location || "";

//   const [villageName, setVillageName] = useState("");
//   const [contacts, setContacts] = useState([
//     { id: 0, name: "", community: "", mobile: "" },
//   ]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (locId) {
//       axios
//         .get(
//           `http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`
//         )
//         .then((res) => setVillageName(res.data))
//         .catch((err) => console.error("Error fetching village name:", err));
//     }
//   }, [locId]);

//   useEffect(() => {
//     if (locId) {
//       axios
//         .get(`http://apilmapping.pollfirst.in/api/TblS22/byLocId/${locId}`)
//         .then((res) => {
//           const data = res.data;
//           if (Array.isArray(data) && data.length > 0) {
//             const formatted = data.map((item) => ({
//               id: item.id,
//               name: item.person_Name || "",
//               community: item.community || "",
//               mobile: item.mobile || "",
//             }));
//             setContacts(formatted);
//           }
//         })
//         .catch((err) => console.error("Error fetching contacts:", err));
//     }
//   }, [locId]);

//   const handleChange = (index, field, value) => {
//     const newContacts = [...contacts];
//     newContacts[index][field] = value;
//     setContacts(newContacts);
//   };

//   const handleAddMore = () => {
//     const last = contacts[contacts.length - 1];
//     if (!last.name.trim() || !last.community.trim() || !last.mobile.trim()) {
//       Alert.alert("Incomplete Data", "Please fill all fields before adding.");
//       return;
//     }
//     setContacts([...contacts, { id: 0, name: "", community: "", mobile: "" }]);
//   };

//   const validateAndPreparePayload = () => {
//     const hasIncomplete = contacts.some(
//       (c) => !c.name.trim() || !c.community.trim() || !c.mobile.trim()
//     );
//     if (hasIncomplete) {
//       Alert.alert("Validation Error", "Fill all fields for every contact.");
//       return null;
//     }
//     return contacts.map((c) => ({
//       id: c.id || 0,
//       aC_Name: locationName,
//       village_Name: villageName,
//       loc_ID: locId,
//       person_Name: c.name.trim(),
//       community: c.community.trim(),
//       mobile: c.mobile.trim(),
//       date_of_Update: null,
//     }));
//   };

//   const handleUpdate = async () => {
//     const payload = validateAndPreparePayload();
//     if (!payload) return;
//     try {
//       setLoading(true);
//       await axios.post(
//         "http://apilmapping.pollfirst.in/api/TblS22/InsertOrUpdate",
//         payload
//       );
//       Alert.alert("Success", "Records updated successfully");
//     } catch (err) {
//       console.error(err);
//       Alert.alert("Error", "Failed to update records.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNext = async () => {
//     const payload = validateAndPreparePayload();
//     if (!payload) return;
//     try {
//       setLoading(true);
//       await axios.post(
//         "http://apilmapping.pollfirst.in/api/TblS22/InsertOrUpdate",
//         payload
//       );
//       navigation.navigate("S_21", {
//         village: locId,
//         location: locationName,
//       });
//     } catch (err) {
//       console.error(err);
//       Alert.alert("Error", "Failed to save records.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>
//         Local Shopkeeper/Businessmen/Trader
//         {"\n"}(ସ୍ଥାନୀୟ ଦୋକାନୀ / ବ୍ୟବସାୟୀ / ଟ୍ରେଡର୍ |)
//       </Text>

//       {contacts.map((c, i) => (
//         <View key={i} style={styles.card}>
//           <Text style={styles.subHeader}>Contact {i + 1}</Text>

//           <Text>Name of the person</Text>
//           <TextInput
//             style={styles.input}
//             value={c.name}
//             onChangeText={(text) => handleChange(i, "name", text)}
//           />

//           <Text>Community</Text>
//           <TextInput
//             style={styles.input}
//             value={c.community}
//             onChangeText={(text) => handleChange(i, "community", text)}
//           />

//           <Text>Mobile</Text>
//           <TextInput
//             style={styles.input}
//             value={c.mobile}
//             keyboardType="numeric"
//             onChangeText={(text) => handleChange(i, "mobile", text)}
//           />
//         </View>
//       ))}

//       {loading && <ActivityIndicator size="large" color="blue" />}

//       <View style={styles.row}>
//         <TouchableOpacity style={styles.btnGreen} onPress={handleAddMore}>
//           <Text style={styles.btnText}>Add More</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.btnGray} onPress={() => navigation.goBack()}>
//           <Text style={styles.btnText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.btnYellow} onPress={handleUpdate}>
//           <Text style={styles.btnText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.btnBlue} onPress={handleNext}>
//           <Text style={styles.btnText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: "#f9fafb",
//   },
//   header: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 16,
//     textAlign: "center",
//     color: "#111827",
//   },
//   subHeader: {
//     fontSize: 16,
//     fontWeight: "bold",
//     marginBottom: 6,
//   },
//   card: {
//     borderBottomWidth: 1,
//     borderColor: "#d1d5db",
//     marginBottom: 20,
//     paddingBottom: 10,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#9ca3af",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 12,
//     backgroundColor: "#fff",
//   },
//   row: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//     marginTop: 10,
//   },
//   btnGreen: {
//     backgroundColor: "#16a34a",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//     flex: 1,
//     marginRight: 6,
//   },
//   btnGray: {
//     backgroundColor: "#6b7280",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//     flex: 1,
//     marginRight: 6,
//   },
//   btnYellow: {
//     backgroundColor: "#eab308",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//     flex: 1,
//     marginRight: 6,
//   },
//   btnBlue: {
//     backgroundColor: "#2563eb",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 10,
//     flex: 1,
//   },
//   btnText: {
//     textAlign: "center",
//     color: "#fff",
//     fontWeight: "bold",
//   },
// });

// export default S_20;
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  getDB,
  createS20Table,
  saveS20Local,
  getS20ByLocId,
  getUnsyncedS20Data,
  markS20AsSynced,
} from "../utils/Sqlite"; // new utils to be created

const S_20 = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const locId = route.params?.village || "";
  const locationName = route.params?.location || "";

  const [villageName, setVillageName] = useState("");
  const [contacts, setContacts] = useState([
    { id: 0, name: "", community: "", mobile: "" },
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS20Table(db);

      const net = await NetInfo.fetch();

      if (net.isConnected) {
        try {
          const villageRes = await fetch(
            `http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`
          );
          const villageNameData = await villageRes.text();
          setVillageName(villageNameData);

          const res = await fetch(
            `http://apilmapping.pollfirst.in/api/TblS22/byLocId/${locId}`
          );
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data.map((item) => ({
              id: item.id,
              name: item.person_Name || "",
              community: item.community || "",
              mobile: item.mobile || "",
            }));
            setContacts(formatted);
          }
        } catch (err) {
          Alert.alert("Error", "Failed to fetch online data");
        }
      } else {
        const local = await getS20ByLocId(db, locId);
        if (local.length > 0) {
          setVillageName(local[0].village_Name);
          const formatted = local.map((item) => ({
            id: item.id,
            name: item.person_Name,
            community: item.community,
            mobile: item.mobile,
          }));
          setContacts(formatted);
        }
      }
    };

    loadData();
  }, [locId]);

  const handleChange = (index, field, value) => {
    const newContacts = [...contacts];
    newContacts[index][field] = value;
    setContacts(newContacts);
  };

  const handleAddMore = () => {
    const last = contacts[contacts.length - 1];
    if (!last.name.trim() || !last.community.trim() || !last.mobile.trim()) {
      Alert.alert("Incomplete Data", "Please fill all fields before adding.");
      return;
    }
    setContacts([...contacts, { id: 0, name: "", community: "", mobile: "" }]);
  };

  const validateAndPreparePayload = () => {
    const hasIncomplete = contacts.some(
      (c) => !c.name.trim() || !c.community.trim() || !c.mobile.trim()
    );
    if (hasIncomplete) {
      Alert.alert("Validation Error", "Fill all fields for every contact.");
      return null;
    }
    return contacts.map((c) => ({
      id: c.id || 0,
      aC_Name: locationName,
      village_Name: villageName,
      loc_ID: locId,
      person_Name: c.name.trim(),
      community: c.community.trim(),
      mobile: c.mobile.trim(),
      date_of_Update: new Date().toISOString(),
    }));
  };

  const handleSave = async (goNext = false) => {
    const payload = validateAndPreparePayload();
    if (!payload) return;
    setLoading(true);

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        const res = await fetch("http://apilmapping.pollfirst.in/api/TblS22/InsertOrUpdate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await res.json();
        if (res.ok) {
          Alert.alert("Success", "Synced with server");
          for (let entry of payload) {
            await saveS20Local(db, entry);
            await markS20AsSynced(db, locId, entry.person_Name);
          }
        } else {
          Alert.alert("Server Error", result.message || "Server issue");
          for (let entry of payload) await saveS20Local(db, entry);
        }
      } catch {
        Alert.alert("Offline", "Saved locally. Sync later.");
        for (let entry of payload) await saveS20Local(db, entry);
      }
    } else {
      for (let entry of payload) await saveS20Local(db, entry);
      Alert.alert("Offline", "Saved locally. Sync later.");
    }

    setLoading(false);
    if (goNext) {
      navigation.navigate("S_21", { village: locId, location: locationName });
    }
  };

  const handleUpdate = async () => handleSave(false);
  const handleNext = async () => handleSave(true);

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS20Data(db);
    for (let item of unsynced) {
      try {
        const res = await fetch("http://apilmapping.pollfirst.in/api/TblS22/InsertOrUpdate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify([
            {
              id: 0,
              aC_Name: item.aC_Name,
              village_Name: item.village_Name,
              loc_ID: item.loc_ID,
              person_Name: item.person_Name,
              community: item.community,
              mobile: item.mobile,
              date_of_Update: new Date().toISOString(),
            },
          ]),
        });
        if (res.ok) {
          await markS20AsSynced(db, item.loc_ID, item.person_Name);
        }
      } catch (err) {
        console.log("Sync failed for:", item.person_Name);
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
      <Text style={styles.header}>
        Local Shopkeeper/Businessmen/Trader
        {"\n"}(ସ୍ଥାନୀୟ ଦୋକାନୀ / ବ୍ୟବସାୟୀ / ଟ୍ରେଡର୍ |)
      </Text>

      {contacts.map((c, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.subHeader}>Contact {i + 1}</Text>

          <Text>Name of the person</Text>
          <TextInput
            style={styles.input}
            value={c.name}
            onChangeText={(text) => handleChange(i, "name", text)}
          />

          <Text>Community</Text>
          <TextInput
            style={styles.input}
            value={c.community}
            onChangeText={(text) => handleChange(i, "community", text)}
          />

          <Text>Mobile</Text>
          <TextInput
            style={styles.input}
            value={c.mobile}
            keyboardType="numeric"
            onChangeText={(text) => handleChange(i, "mobile", text)}
          />
        </View>
      ))}

      {loading && <ActivityIndicator size="large" color="blue" />}

      <View style={styles.row}>
        <TouchableOpacity style={styles.btnGreen} onPress={handleAddMore}>
          <Text style={styles.btnText}>Add More</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnGray} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnYellow} onPress={handleUpdate}>
          <Text style={styles.btnText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnBlue} onPress={handleNext}>
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f9fafb",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: "#111827",
  },
  subHeader: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },
  card: {
    borderBottomWidth: 1,
    borderColor: "#d1d5db",
    marginBottom: 20,
    paddingBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#9ca3af",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 10,
  },
  btnGreen: {
    backgroundColor: "#16a34a",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flex: 1,
    marginRight: 6,
  },
  btnGray: {
    backgroundColor: "#6b7280",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flex: 1,
    marginRight: 6,
  },
  btnYellow: {
    backgroundColor: "#eab308",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flex: 1,
    marginRight: 6,
  },
  btnBlue: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flex: 1,
  },
  btnText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
  },
});

export default S_20;