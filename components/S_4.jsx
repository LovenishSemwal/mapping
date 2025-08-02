// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   StyleSheet,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const partyOptions = ["BJP", "BJD", "INC", "Others"];

// const S_4 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const location = route.params?.location || "";
//   const locId = route.params?.village || "";

//   const [leaders, setLeaders] = useState([
//     { id: 0, name: "", community: "", mobile: "", party: "" },
//   ]);

//   useEffect(() => {
//     if (locId) {
//       axios
//         .post("http://apilmapping.pollfirst.in/api/TblS3_1/GetByLocId", locId, {
//           headers: { "Content-Type": "application/json" },
//         })
//         .then((res) => {
//           if (res.data && res.data.length > 0) {
//             const formatted = res.data.map((item) => ({
//               id: item.id || 0,
//               name: item.p_Name,
//               community: item.p_Community,
//               mobile: item.p_Mobile,
//               party: item.p_Party,
//             }));
//             setLeaders(formatted);
//           }
//         })
//         .catch((err) => {
//           Alert.alert("Error", "Failed to fetch data");
//           console.error(err);
//         });
//     }
//   }, [locId]);

//   const handleInputChange = (index, field, value) => {
//     const updated = [...leaders];
//     updated[index][field] = value;
//     setLeaders(updated);
//   };

//   const handleAddMore = () => {
//     setLeaders([
//       ...leaders,
//       { id: 0, name: "", community: "", mobile: "", party: "" },
//     ]);
//   };

//   const handleUpdate = async () => {
//     try {
//       for (const leader of leaders) {
//         const payload = {
//           id: leader.id || 0,
//           aC_Name: location,
//           village_Name: "",
//           loc_ID: locId,
//           p_Name: leader.name,
//           p_Community: leader.community,
//           p_Mobile: leader.mobile,
//           p_Party: leader.party,
//           date_of_Update: new Date().toISOString(),
//         };

//         const res = await axios.post(
//           "http://apilmapping.pollfirst.in/api/TblS3_1/InsertOrUpdate",
//           payload,
//           { headers: { "Content-Type": "application/json" } }
//         );

//         if (!res.data.success) {
//           throw new Error(res.data.message || "Save failed");
//         }
//       }

//       Alert.alert("Success", "Records saved successfully");
//     } catch (err) {
//       console.error(err);
//       Alert.alert("Error", "Failed to save records");
//     }
//   };

//   const handleNext = async () => {
//     try {
//       await handleUpdate();
//       navigation.navigate("S_5", {
//         location,
//         village: locId,
//       });
//     } catch {
//       // do nothing if update failed
//     }
//   };

//   const handleBack = () => {
//     navigation.goBack();
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Form {leaders.length}</Text>

//       <Text style={styles.description}>
//         Important local groups and political people who impact the election in the area?
//         {"\n"}
//         <Text style={{ color: "#6b7280", fontSize: 14 }}>
//           (ଏହିଅଞ୍ଚ଱କଯ ନଫିବାଚନକୁପ୍ରବାଫିତ କଯୁଥିଫା ଗୁଯୁତ୍ୱ଩ର୍ଣ୍ୂ ବସ୍ଥାନୀୟ କଗାଷ୍ଠୀ ଏଫଂ ଯାଜକନୈତିକ କରାକ?)
//         </Text>
//       </Text>

//       {leaders.map((leader, index) => (
//         <View key={index} style={styles.card}>
//           <Text style={styles.cardTitle}>Entry {index + 1}</Text>

//           <TextInput
//             placeholder="Enter name"
//             value={leader.name}
//             onChangeText={(text) => handleInputChange(index, "name", text)}
//             style={styles.input}
//           />

//           <TextInput
//             placeholder="Enter community"
//             value={leader.community}
//             onChangeText={(text) => handleInputChange(index, "community", text)}
//             style={styles.input}
//           />

//           <TextInput
//             placeholder="Enter mobile number"
//             value={leader.mobile}
//             onChangeText={(text) => handleInputChange(index, "mobile", text)}
//             style={styles.input}
//             keyboardType="numeric"
//           />

//           <View style={styles.selectBox}>
//             {partyOptions.map((party) => (
//               <TouchableOpacity
//                 key={party}
//                 onPress={() => handleInputChange(index, "party", party)}
//                 style={[
//                   styles.partyOption,
//                   leader.party === party && styles.partySelected,
//                 ]}
//               >
//                 <Text
//                   style={{
//                     color: leader.party === party ? "white" : "black",
//                     fontWeight: "600",
//                   }}
//                 >
//                   {party}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>
//       ))}

//       <View style={styles.buttonRow}>
//         <TouchableOpacity onPress={handleBack} style={[styles.btn, { backgroundColor: "#6b7280" }]}>
//           <Text style={styles.btnText}>Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={handleAddMore} style={[styles.btn, { backgroundColor: "#16a34a" }]}>
//           <Text style={styles.btnText}>Add More</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={handleUpdate} style={[styles.btn, { backgroundColor: "#facc15" }]}>
//           <Text style={styles.btnText}>Update</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={handleNext} style={[styles.btn, { backgroundColor: "#3b82f6" }]}>
//           <Text style={styles.btnText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     paddingBottom: 40,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 10,
//   },
//   description: {
//     textAlign: "center",
//     fontSize: 15,
//     marginBottom: 10,
//   },
//   card: {
//     backgroundColor: "#f3f4f6",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 12,
//   },
//   cardTitle: {
//     fontWeight: "700",
//     fontSize: 16,
//     marginBottom: 6,
//     color: "#1d4ed8",
//   },
//   input: {
//     backgroundColor: "#fff",
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     padding: 10,
//     borderRadius: 6,
//     marginBottom: 10,
//   },
//   selectBox: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 6,
//   },
//   partyOption: {
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 6,
//     paddingVertical: 6,
//     paddingHorizontal: 12,
//     margin: 4,
//     backgroundColor: "#e5e7eb",
//   },
//   partySelected: {
//     backgroundColor: "#2563eb",
//     borderColor: "#2563eb",
//   },
//   buttonRow: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//     marginTop: 16,
//     gap: 8,
//   },
//   btn: {
//     flexGrow: 1,
//     margin: 4,
//     padding: 12,
//     borderRadius: 8,
//   },
//   btnText: {
//     color: "white",
//     textAlign: "center",
//     fontWeight: "bold",
//   },
// });

// export default S_4;

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  getDB,
  createS4Table,
  saveS4Local,
  getS4ByLocId,
  getUnsyncedS4Data,
  markS4AsSynced,
} from "../utils/Sqlite";

const partyOptions = ["BJP", "BJD", "INC", "Others"];

const S_4 = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const location = route.params?.location || "";
  const locId = route.params?.village || "";

  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS4Table(db);

      const net = await NetInfo.fetch();

      if (net.isConnected) {
        try {
          const res = await fetch("http://apilmapping.pollfirst.in/api/TblS3_1/GetByLocId", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(locId),
          });

          const data = await res.json();
          if (data && data.length > 0) {
            const formatted = data.map((item) => ({
              id: item.id || 0,
              name: item.p_Name,
              community: item.p_Community,
              mobile: item.p_Mobile,
              party: item.p_Party,
            }));
            setLeaders(formatted);
          }
        } catch {
          Alert.alert("Error", "Failed to fetch online data");
        }
      } else {
        const localData = await getS4ByLocId(db, locId);
        if (localData && localData.length > 0) {
          const formatted = localData.map((item) => ({
            id: item.id || 0,
            name: item.p_Name,
            community: item.p_Community,
            mobile: item.p_Mobile,
            party: item.p_Party,
          }));
          setLeaders(formatted);
        }
      }
    };

    loadData();
  }, [locId]);


  const handleInputChange = (index, field, value) => {
    const updated = [...leaders];
    updated[index][field] = value;
    setLeaders(updated);
  };

  const handleRemove = (index) => {
    const updated = [...leaders];
    updated.splice(index, 1); // Remove the entry at the given index
    setLeaders(updated);
  };

  const handleAddMore = () => {
    setLeaders([
      ...leaders,
      { id: 0, name: "", community: "", mobile: "", party: "" },
    ]);
  };

  const handleUpdate = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();

    for (const leader of leaders) {
      if (!leader.name || !leader.community || !leader.mobile || !leader.party) continue;

      const payload = {
        id: 0,
        aC_Name: location,
        village_Name: "",
        loc_ID: locId,
        p_Name: leader.name,
        p_Community: leader.community,
        p_Mobile: leader.mobile,
        p_Party: leader.party,
        date_of_Update: new Date().toISOString(),
      };

      try {
        if (net.isConnected) {
          const res = await fetch("http://apilmapping.pollfirst.in/api/TblS3_1/InsertOrUpdate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

          const result = await res.json();

          await saveS4Local(db, payload, !result.success);
          if (res.ok && result.success) await markS4AsSynced(db, payload);
        } else {
          await saveS4Local(db, payload, true);
        }
      } catch (err) {
        await saveS4Local(db, payload, true);
      }
    }

    Alert.alert("Saved", net.isConnected ? "Synced successfully" : "Saved locally. Will sync later.");
  };


  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS4Data(db);
    for (let item of unsynced) {
      try {
        const res = await fetch("http://apilmapping.pollfirst.in/api/TblS3_1/InsertOrUpdate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item),
        });

        const result = await res.json();
        if (res.ok && result.success) {
          await markS4AsSynced(db, item);
        }
      } catch (err) {
        console.log("Sync failed for:", item.loc_ID);
      }
    }
  };


  useEffect(() => {
    const unsubscribeNet = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });

    const unsubscribeFocus = navigation.addListener('focus', () => {
      NetInfo.fetch().then((state) => {
        if (state.isConnected) syncUnsynced();
      });
    });

    return () => {
      unsubscribeNet();
      unsubscribeFocus();
    };
  }, []);


  const handleNext = async () => {
    try {
      await handleUpdate();
      navigation.navigate("S_5", { location, village: locId });
    } catch { }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Form {leaders.length}</Text>
      <Text style={styles.description}>
        Important local groups and political people who impact the election in the area?
        {"\n"}
        <Text style={{ color: "#6b7280", fontSize: 14 }}>
          (ଏହିଅଞ୍ଚ଱କଯ ନଫିବାଚନକୁପ୍ରବାଫିତ କଯୁଥିଫା ଗୁଯୁତ୍ୱ଩ର୍ଣ୍ୂ ବସ୍ଥାନୀୟ କଗାଷ୍ଠୀ ଏଫଂ ଯାଜକନୈତିକ କରାକ?)
        </Text>
      </Text>

      {leaders.length === 0 && (
        <Text style={{ textAlign: "center", marginVertical: 10, color: "gray" }}>
          Press "Add More" to start adding entries
        </Text>
      )}

      {leaders.map((leader, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Entry {index + 1}</Text>
            <TouchableOpacity onPress={() => handleRemove(index)}>
              <Text style={styles.removeBtn}>✕</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            placeholder="Enter name"
            value={leader.name}
            onChangeText={(text) => handleInputChange(index, "name", text)}
            style={styles.input}
          />
          <TextInput
            placeholder="Enter community"
            value={leader.community}
            onChangeText={(text) => handleInputChange(index, "community", text)}
            style={styles.input}
          />
          <TextInput
            placeholder="Enter mobile number"
            value={leader.mobile}
            onChangeText={(text) => handleInputChange(index, "mobile", text)}
            style={styles.input}
            keyboardType="numeric"
          />
          <View style={styles.selectBox}>
            {partyOptions.map((party) => (
              <TouchableOpacity
                key={party}
                onPress={() => handleInputChange(index, "party", party)}
                style={[
                  styles.partyOption,
                  leader.party === party && styles.partySelected,
                ]}
              >
                <Text
                  style={{
                    color: leader.party === party ? "white" : "black",
                    fontWeight: "600",
                  }}
                >
                  {party}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <View style={styles.buttonRow}>
        <TouchableOpacity onPress={handleBack} style={[styles.btn, { backgroundColor: "#6b7280" }]}>
          <Text style={styles.btnText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleAddMore} style={[styles.btn, { backgroundColor: "#16a34a" }]}>
          <Text style={styles.btnText}>Add More</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleUpdate} style={[styles.btn, { backgroundColor: "#facc15" }]}>
          <Text style={styles.btnText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNext} style={[styles.btn, { backgroundColor: "#3b82f6" }]}>
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 40,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  removeBtn: {
    fontSize: 18,
    color: "#dc2626", // red
    fontWeight: "bold",
    paddingHorizontal: 6,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  description: {
    textAlign: "center",
    fontSize: 15,
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#f3f4f6",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  cardTitle: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 6,
    color: "#1d4ed8",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  selectBox: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  partyOption: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    margin: 4,
    backgroundColor: "#e5e7eb",
  },
  partySelected: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 16,
    gap: 8,
  },
  btn: {
    flexGrow: 1,
    margin: 4,
    padding: 12,
    borderRadius: 8,
  },
  btnText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});

export default S_4;
