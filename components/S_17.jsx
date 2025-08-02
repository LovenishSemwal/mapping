// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Alert,
//   Modal,
//   FlatList,
// } from "react-native";
// import axios from "axios";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_17 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const locId = route.params?.village;
//   const locationName = route.params?.location;

//   const [officials, setOfficials] = useState([
//     {
//       id: 0,
//       post: "",
//       name: "",
//       community: "",
//       gender: "",
//       age: "",
//       mobile: "",
//     },
//   ]);

//   useEffect(() => {
//     if (locId) {
//       axios
//         .get(`http://apilmapping.pollfirst.in/api/TblS19/GetByLocId/${locId}`)
//         .then((res) => {
//           const mapped = res.data.map((item) => ({
//             id: item.id,
//             post: item.designation || "",
//             name: item.worker_Name || "",
//             community: item.community || "",
//             gender: item.gender || "",
//             age: item.age || "",
//             mobile: item.mobile || "",
//           }));
//           setOfficials(mapped.length > 0 ? mapped : officials);
//         })
//         .catch((err) => console.error("Error fetching data:", err));
//     }
//   }, [locId]);

//   const handleChange = (index, field, value) => {
//     const updated = [...officials];
//     updated[index][field] = value;
//     setOfficials(updated);
//   };

//   const addMore = () => {
//     setOfficials([
//       ...officials,
//       {
//         id: 0,
//         post: "",
//         name: "",
//         community: "",
//         gender: "",
//         age: "",
//         mobile: "",
//       },
//     ]);
//   };

//   const saveOfficials = async (navigateNext = false) => {
//     const payload = officials
//       .filter((o) => {
//         if (o.id && o.id > 0) return true;

//         return (
//           o.post.trim() ||
//           o.name.trim() ||
//           o.community.trim() ||
//           o.gender.trim() ||
//           o.age.toString().trim() ||
//           o.mobile.trim()
//         );
//       })
//       .map((o) => ({
//         id: o.id || 0,
//         ac_Name: locationName?.split("-")[0] || "",
//         village_Name: locationName?.split("-")[1] || "",
//         loc_ID: locId,
//         designation: o.post,
//         worker_Name: o.name,
//         gender: o.gender,
//         age: o.age,
//         community: o.community,
//         mobile: o.mobile,
//       }));

//     if (payload.length === 0) {
//       Alert.alert("No valid data!", "Please fill at least one field before submitting.");
//       return;
//     }

//     try {
//       await axios.post("http://apilmapping.pollfirst.in/api/TblS19/InsertOrUpdate", payload);
//       Alert.alert("Success!", "Data saved successfully.");

//       // Refresh
//       const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblS19/GetByLocId/${locId}`);
//       const mapped = res.data.map((item) => ({
//         id: item.id,
//         post: item.designation || "",
//         name: item.worker_Name || "",
//         community: item.community || "",
//         gender: item.gender || "",
//         age: item.age || "",
//         mobile: item.mobile || "",
//       }));
//       setOfficials(mapped);

//       if (navigateNext) {
//         navigation.navigate("S_18", { village: locId, location: locationName });
//       }
//     } catch (err) {
//       console.error("Error saving data:", err);
//       Alert.alert("Error!", "Something went wrong while saving.");
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>
//         Local people working as govt employees outside the locality
//       </Text>

//       {officials.map((official, index) => (
//         <View key={index} style={styles.box}>
//           <TextInput
//             placeholder="1. Post"
//             value={official.post}
//             style={styles.input}
//             onChangeText={(text) => handleChange(index, "post", text)}
//           />

//           <TextInput
//             placeholder="2. Govt Employee Name"
//             value={official.name}
//             style={styles.input}
//             onChangeText={(text) => handleChange(index, "name", text)}
//           />

//           <TextInput
//             placeholder="3. Community"
//             value={official.community}
//             style={styles.input}
//             onChangeText={(text) => handleChange(index, "community", text)}
//           />

//           <Text style={{ marginTop: 10 }}>4. Gender</Text>
//           <View style={styles.genderContainer}>
//             {['Male', 'Female'].map((g) => (
//               <TouchableOpacity
//                 key={g}
//                 style={[styles.genderButton, official.gender === g && styles.genderSelected]}
//                 onPress={() => handleChange(index, "gender", g)}
//               >
//                 <Text style={styles.genderText}>{g}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <TextInput
//             placeholder="5. Age"
//             keyboardType="numeric"
//             value={official.age?.toString()}
//             style={styles.input}
//             onChangeText={(text) => handleChange(index, "age", text)}
//           />

//           <TextInput
//             placeholder="6. Mobile"
//             keyboardType="phone-pad"
//             value={official.mobile}
//             style={styles.input}
//             onChangeText={(text) => handleChange(index, "mobile", text)}
//           />
//         </View>
//       ))}

//       <View style={styles.buttonRow}>
//         <TouchableOpacity onPress={addMore} style={styles.addButton}>
//           <Text style={styles.buttonText}>Add More</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => saveOfficials()} style={styles.updateButton}>
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => saveOfficials(true)} style={styles.nextButton}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     paddingBottom: 32,
//   },
//   header: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 16,
//     color: "#1d4ed8",
//     textAlign:"center"
//   },
//   box: {
//     backgroundColor: "#f1f5f9",
//     padding: 12,
//     marginBottom: 20,
//     borderRadius: 8,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     padding: 10,
//     marginTop: 8,
//   },
//   genderContainer: {
//     flexDirection: "row",
//     gap: 10,
//     marginTop: 8,
//   },
//   genderButton: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     borderRadius: 6,
//     backgroundColor: "#e2e8f0",
//   },
//   genderSelected: {
//     backgroundColor: "#2563eb",
//   },
//   genderText: {
//     color: "#111",
//   },
//   buttonRow: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//     gap: 10,
//     marginTop: 20,
//   },
//   addButton: {
//     backgroundColor: "#16a34a",
//     padding: 10,
//     borderRadius: 6,
//     flexGrow: 1,
//     alignItems: "center",
//   },
//   backButton: {
//     backgroundColor: "#4b5563",
//     padding: 10,
//     borderRadius: 6,
//     flexGrow: 1,
//     alignItems: "center",
//   },
//   updateButton: {
//     backgroundColor: "#f59e0b",
//     padding: 10,
//     borderRadius: 6,
//     flexGrow: 1,
//     alignItems: "center",
//   },
//   nextButton: {
//     backgroundColor: "#1d4ed8",
//     padding: 10,
//     borderRadius: 6,
//     flexGrow: 1,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "white",
//     fontWeight: "bold",
//   },
// });

// export default S_17;




import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import axios from "axios";
import { useNavigation, useRoute } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import {
  getDB,
  createS17Table,
  saveS17Local,
  getS17ByLocId,
  getUnsyncedS17Data,
  markS17AsSynced,
} from "../utils/Sqlite";

const S_17 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const locId = route.params?.village;
  const locationName = route.params?.location;

  const [officials, setOfficials] = useState([
    { id: 0, post: "", name: "", community: "", gender: "", age: "", mobile: "" },
  ]);

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS17Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblS19/GetByLocId/${locId}`);
          const mapped = res.data.map((item) => ({
            id: item.id,
            post: item.designation || "",
            name: item.worker_Name || "",
            community: item.community || "",
            gender: item.gender || "",
            age: item.age || "",
            mobile: item.mobile || "",
          }));
          setOfficials(mapped.length > 0 ? mapped : officials);
        } catch {
          Alert.alert("Error", "Failed to fetch from server.");
        }
      } else {
        const local = await getS17ByLocId(db, locId);
        const mapped = local.map((item) => ({
          id: item.id,
          post: item.designation,
          name: item.worker_Name,
          community: item.community,
          gender: item.gender,
          age: item.age,
          mobile: item.mobile,
        }));
        if (mapped.length > 0) setOfficials(mapped);
      }
    };

    loadData();
  }, [locId]);

  const handleChange = (index, field, value) => {
    const updated = [...officials];
    updated[index][field] = value;
    setOfficials(updated);
  };

  const addMore = () => {
    setOfficials([...officials, { id: 0, post: "", name: "", community: "", gender: "", age: "", mobile: "" }]);
  };

  const saveOfficials = async (navigateNext = false) => {
    const payload = officials
      .filter((o) => o.post || o.name || o.community || o.gender || o.age || o.mobile)
      .map((o) => ({
        id: o.id || 0,
        ac_Name: locationName?.split("-")[0] || "",
        village_Name: locationName?.split("-")[1] || "",
        loc_ID: locId,
        designation: o.post,
        worker_Name: o.name,
        gender: o.gender,
        age: o.age,
        community: o.community,
        mobile: o.mobile,
      }));

    if (payload.length === 0) {
      Alert.alert("No valid data!", "Please fill at least one field before submitting.");
      return;
    }

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        await axios.post("http://apilmapping.pollfirst.in/api/TblS19/InsertOrUpdate", payload);
        Alert.alert("Success", "Data synced to server.");
        await saveS17Local(db, payload);
        await markS17AsSynced(db, locId);
      } catch {
        Alert.alert("Error", "Sync failed. Saving locally.");
        await saveS17Local(db, payload);
      }
    } else {
      await saveS17Local(db, payload);
      Alert.alert("Offline", "Saved locally. Will sync when online.");
    }

    if (navigateNext) {
      navigation.navigate("S_18", { village: locId, location: locationName });
    }
  };

  const syncUnsynced = async () => {
  const db = await getDB();
  const net = await NetInfo.fetch();
  if (!net.isConnected) return;

  const unsynced = await getUnsyncedS17Data(db);

  const grouped = unsynced.reduce((acc, item) => {
    const key = item.loc_ID;
    if (!acc[key]) acc[key] = [];
    acc[key].push({
      id: 0,
      ac_Name: item.ac_Name,
      village_Name: item.village_Name,
      loc_ID: item.loc_ID,
      designation: item.designation,
      worker_Name: item.worker_Name,
      community: item.community,
      gender: item.gender,
      age: item.age,
      mobile: item.mobile,
    });
    return acc;
  }, {});

  for (const locId in grouped) {
    try {
      const payload = grouped[locId];
      await axios.post("http://apilmapping.pollfirst.in/api/TblS19/InsertOrUpdate", payload);
      await markS17AsSynced(db, locId);
      console.log("Synced loc_ID:", locId);
    } catch (err) {
      console.log("Sync failed for loc_ID:", locId, "Error:", err.message);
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
        Local people working as govt employees outside the locality
      </Text>

      {officials.map((official, index) => (
        <View key={index} style={styles.box}>
          <TextInput placeholder="1. Post" value={official.post} style={styles.input} onChangeText={(text) => handleChange(index, "post", text)} />
          <TextInput placeholder="2. Govt Employee Name" value={official.name} style={styles.input} onChangeText={(text) => handleChange(index, "name", text)} />
          <TextInput placeholder="3. Community" value={official.community} style={styles.input} onChangeText={(text) => handleChange(index, "community", text)} />
          <Text style={{ marginTop: 10 }}>4. Gender</Text>
          <View style={styles.genderContainer}>
            {["Male", "Female"].map((g) => (
              <TouchableOpacity key={g} style={[styles.genderButton, official.gender === g && styles.genderSelected]} onPress={() => handleChange(index, "gender", g)}>
                <Text style={styles.genderText}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TextInput placeholder="5. Age" keyboardType="numeric" value={official.age?.toString()} style={styles.input} onChangeText={(text) => handleChange(index, "age", text)} />
          <TextInput placeholder="6. Mobile" keyboardType="phone-pad" value={official.mobile} style={styles.input} onChangeText={(text) => handleChange(index, "mobile", text)} />
        </View>
      ))}

      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={addMore} style={styles.addButton}>
          <Text style={styles.buttonText}>Add More</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => saveOfficials()} style={styles.updateButton}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => saveOfficials(true)} style={styles.nextButton}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#1d4ed8",
    textAlign: "center"
  },
  box: {
    backgroundColor: "#f1f5f9",
    padding: 12,
    marginBottom: 20,
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginTop: 8,
  },
  genderContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  genderButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    backgroundColor: "#e2e8f0",
  },
  genderSelected: {
    backgroundColor: "#2563eb",
  },
  genderText: {
    color: "#111",
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 20,
  },
  addButton: {
    backgroundColor: "#16a34a",
    padding: 10,
    borderRadius: 6,
    flexGrow: 1,
    alignItems: "center",
  },
  backButton: {
    backgroundColor: "#4b5563",
    padding: 10,
    borderRadius: 6,
    flexGrow: 1,
    alignItems: "center",
  },
  updateButton: {
    backgroundColor: "#f59e0b",
    padding: 10,
    borderRadius: 6,
    flexGrow: 1,
    alignItems: "center",
  },
  nextButton: {
    backgroundColor: "#1d4ed8",
    padding: 10,
    borderRadius: 6,
    flexGrow: 1,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default S_17;
