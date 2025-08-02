// import React, { useEffect, useState } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   Modal,
//   FlatList,
//   Alert,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_13 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const locationName = route.params?.location || "";
//   const locId = route.params?.village || "";

//   const [organizations, setOrganizations] = useState([]);
//   const [villageName, setVillageName] = useState("");

//   const [impactDropdownVisible, setImpactDropdownVisible] = useState(false);
//   const [currentImpactIndex, setCurrentImpactIndex] = useState(null);

//   useEffect(() => {
//     fetchOrganizations();
//   }, [locId]);

//   useEffect(() => {
//     if (locId) {
//       axios
//         .get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
//         .then((res) => setVillageName(res.data))
//         .catch((err) => console.error("Error fetching village name", err));
//     }
//   }, [locId]);

//   const fetchOrganizations = () => {
//     if (!locId) return;
//     axios
//       .get(`http://apilmapping.pollfirst.in/api/TblS15/GetByLocId?locId=${locId}`)
//       .then((res) => {
//         const data = res.data.map((item) => ({
//           Id: item.id || 0,
//           name: item.org_Name?.trim() && item.org_Name !== "0" ? item.org_Name : "",
//           impact: item.effect || "",
//           community: item.community?.trim() && item.community !== "0" ? item.community : "",
//           person: item.imp_People?.trim() && item.imp_People !== "0" ? item.imp_People : "",
//           mobile: item.mobile?.trim() && item.mobile !== "0" ? item.mobile : "",
//         }));
//         setOrganizations(data.length > 0 ? data : [emptyOrg()]);
//       })
//       .catch((err) => console.error("Error fetching orgs", err));
//   };

//   const emptyOrg = () => ({
//     Id: 0,
//     name: "",
//     impact: "",
//     community: "",
//     person: "",
//     mobile: "",
//   });

//   const handleChange = (index, field, value) => {
//     const updated = [...organizations];
//     updated[index][field] = value;
//     setOrganizations(updated);
//   };

//   const addMore = () => {
//     setOrganizations([...organizations, emptyOrg()]);
//   };

//   const handleUpdate = async (returnResult = false) => {
//     const payload = organizations.map((org) => ({
//       Id: org.Id,
//       Loc_ID: locId,
//       AC_Name: locationName,
//       Village_Name: villageName,
//       Org_Name: org.name.trim() !== "" ? org.name : "0",
//       Effect: org.impact || "",
//       Community: org.community.trim() !== "" ? org.community : "0",
//       Imp_People: org.person.trim() !== "" ? org.person : "0",
//       Mobile: org.mobile.trim() !== "" ? org.mobile : "0",
//       Date_of_Update: new Date().toISOString(),
//     }));

//     try {
//       const res = await axios.post(
//         `http://apilmapping.pollfirst.in/api/TblS15/InsertOrUpdate`,
//         payload
//       );

//       if (res.data.success) {
//         Alert.alert("Success", res.data.message || "Data saved successfully.");
//         fetchOrganizations();
//         if (returnResult) return true;
//       } else {
//         throw new Error(res.data.message || "Unknown error");
//       }
//     } catch (err) {
//       Alert.alert("Error", "Failed to save data.");
//       if (returnResult) return false;
//     }
//   };

//   const handleNext = async () => {
//     const success = await handleUpdate(true);
//     if (success) {
//       navigation.navigate("S_14", {
//         location: locationName,
//         village: locId,
//       });
//     }
//   };

//   const handleBack = () => navigation.goBack();

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>
//         Social and political organisations active in the area {"\n"}
//         (ଏହିଅଞ୍ଚଳରେ ସକ୍ରିୟ ଥିବା ସାମାଜିକ ଓ ରାଜନୈତିକ ସଂଗଠନ)
//       </Text>

//       {organizations.map((org, index) => (
//         <View key={index} style={styles.formBox}>
//           <Text style={styles.formTitle}>Form {index + 1}</Text>

//           <Text>1. Name of organization (ସଂଗଠନର ନାମ)</Text>
//           <TextInput
//             value={org.name}
//             onChangeText={(val) => handleChange(index, "name", val)}
//             style={styles.input}
//           />

//           <Text>2. Impact (ପ୍ରଭାବ)</Text>
//           <TouchableOpacity
//             style={styles.dropdown}
//             onPress={() => {
//               setImpactDropdownVisible(true);
//               setCurrentImpactIndex(index);
//             }}
//           >
//             <Text>{org.impact || "Select impact"}</Text>
//           </TouchableOpacity>

//           <Text>3. Community (ସମ୍ପ୍ରଦାୟ)</Text>
//           <TextInput
//             value={org.community}
//             onChangeText={(val) => handleChange(index, "community", val)}
//             style={styles.input}
//           />

//           <Text>4. Important person (ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ବ୍ୟକ୍ତି)</Text>
//           <TextInput
//             value={org.person}
//             onChangeText={(val) => handleChange(index, "person", val)}
//             style={styles.input}
//           />

//           <Text>5. Mobile (ମୋବାଇଲ)</Text>
//           <TextInput
//             value={org.mobile}
//             onChangeText={(val) => handleChange(index, "mobile", val)}
//             keyboardType="numeric"
//             style={styles.input}
//           />
//         </View>
//       ))}

//       <View style={styles.buttonRow}>
//         <TouchableOpacity style={styles.buttonGreen} onPress={addMore}>
//           <Text style={styles.buttonText}>Add More</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.buttonGray} onPress={handleBack}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.buttonYellow} onPress={handleUpdate}>
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.buttonBlue} onPress={handleNext}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Impact Dropdown Modal */}
//       <Modal visible={impactDropdownVisible} transparent animationType="slide">
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalBox}>
//             {["high", "mid", "low"].map((value) => (
//               <TouchableOpacity
//                 key={value}
//                 onPress={() => {
//                   const updated = [...organizations];
//                   updated[currentImpactIndex].impact = value;
//                   setOrganizations(updated);
//                   setImpactDropdownVisible(false);
//                 }}
//               >
//                 <Text style={styles.modalItem}>{value}</Text>
//               </TouchableOpacity>
//             ))}
//             <TouchableOpacity onPress={() => setImpactDropdownVisible(false)}>
//               <Text style={styles.modalItemCancel}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: "bold",
//     marginBottom: 16,
//   },
//   formBox: {
//     backgroundColor: "#f1f5f9",
//     padding: 12,
//     marginBottom: 16,
//     borderRadius: 8,
//   },
//   formTitle: {
//     fontWeight: "bold",
//     fontSize: 16,
//     color: "#1d4ed8",
//     marginBottom: 8,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 8,
//     borderRadius: 6,
//     marginBottom: 10,
//     backgroundColor: "#fff",
//   },
//   dropdown: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     padding: 10,
//     borderRadius: 6,
//     backgroundColor: "#fff",
//     marginBottom: 10,
//   },
//   buttonRow: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 8,
//     justifyContent: "space-between",
//   },
//   buttonGreen: {
//     backgroundColor: "#16a34a",
//     padding: 10,
//     borderRadius: 6,
//     flex: 1,
//     marginRight: 4,
//   },
//   buttonGray: {
//     backgroundColor: "#6b7280",
//     padding: 10,
//     borderRadius: 6,
//     flex: 1,
//     marginRight: 4,
//   },
//   buttonYellow: {
//     backgroundColor: "#f59e0b",
//     padding: 10,
//     borderRadius: 6,
//     flex: 1,
//     marginRight: 4,
//   },
//   buttonBlue: {
//     backgroundColor: "#2563eb",
//     padding: 10,
//     borderRadius: 6,
//     flex: 1,
//   },
//   buttonText: {
//     color: "white",
//     textAlign: "center",
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: "#000000aa",
//     justifyContent: "center",
//     paddingHorizontal: 20,
//   },
//   modalBox: {
//     backgroundColor: "white",
//     borderRadius: 10,
//     padding: 16,
//   },
//   modalItem: {
//     padding: 12,
//     fontSize: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: "#ccc",
//   },
//   modalItemCancel: {
//     padding: 12,
//     fontSize: 16,
//     color: "red",
//     textAlign: "center",
//   },
// });

// export default S_13;




import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
  FlatList,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useNavigation, useRoute } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import {
  getDB,
  createS13Table,
  saveS13Local,
  getS13ByLocId,
  getUnsyncedS13Data,
  markS13AsSynced,
} from "../utils/Sqlite";


const S_13 = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const locationName = route.params?.location || "";
  const locId = route.params?.village || "";

  const [organizations, setOrganizations] = useState([]);
  const [villageName, setVillageName] = useState("");

  const [impactDropdownVisible, setImpactDropdownVisible] = useState(false);
  const [currentImpactIndex, setCurrentImpactIndex] = useState(null);

  useEffect(() => {
    const load = async () => {
      const db = await getDB();
      await createS13Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        fetchOrganizations();
      } else {
        const local = await getS13ByLocId(db, locId);
        if (local.length) setOrganizations(local);
        else setOrganizations([emptyOrg()]);
      }
    };
    load();
  }, [locId]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      if (state.isConnected) syncUnsynced();
    });
    return unsubscribe;
  }, []);


  useEffect(() => {
    const fetchVillageName = async () => {
      const net = await NetInfo.fetch();
      if (!net.isConnected) {
        console.warn("Offline: Cannot fetch village name");
        return;
      }

      try {
        const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
        setVillageName(res.data);
      } catch (err) {
        console.error("Error fetching village name", err);
      }
    };

    if (locId) fetchVillageName();
  }, [locId]);


  const fetchOrganizations = () => {
    if (!locId) return;
    axios
      .get(`http://apilmapping.pollfirst.in/api/TblS15/GetByLocId?locId=${locId}`)
      .then((res) => {
        const data = res.data.map((item) => ({
          Id: item.id || 0,
          name: item.org_Name?.trim() && item.org_Name !== "0" ? item.org_Name : "",
          impact: item.effect || "",
          community: item.community?.trim() && item.community !== "0" ? item.community : "",
          person: item.imp_People?.trim() && item.imp_People !== "0" ? item.imp_People : "",
          mobile: item.mobile?.trim() && item.mobile !== "0" ? item.mobile : "",
        }));
        setOrganizations(data.length > 0 ? data : [emptyOrg()]);
      })
      .catch((err) => console.error("Error fetching orgs", err));
  };

  const emptyOrg = () => ({
    Id: 0,
    name: "",
    impact: "",
    community: "",
    person: "",
    mobile: "",
  });

  const handleChange = (index, field, value) => {
    const updated = [...organizations];
    updated[index][field] = value;
    setOrganizations(updated);
  };

  const addMore = () => {
    setOrganizations([...organizations, emptyOrg()]);
  };

  const handleUpdate = async (returnResult = false) => {
    const payload = organizations.map((org) => ({
      Id: org.Id,
      Loc_ID: locId,
      AC_Name: locationName,
      Village_Name: villageName,
      Org_Name: org.name.trim() !== "" ? org.name : "0",
      Effect: org.impact || "",
      Community: org.community.trim() !== "" ? org.community : "0",
      Imp_People: org.person.trim() !== "" ? org.person : "0",
      Mobile: org.mobile.trim() !== "" ? org.mobile : "0",
      Date_of_Update: new Date().toISOString(),
    }));

    const db = await getDB();
    const net = await NetInfo.fetch();

    try {
      if (net.isConnected) {
        const res = await axios.post(`http://apilmapping.pollfirst.in/api/TblS15/InsertOrUpdate`, payload);
        if (res.data.success) {
          Alert.alert("Success", res.data.message || "Data saved successfully.");
          for (const org of payload) {
            await saveS13Local(db, org);
            await markS13AsSynced(db, org.Loc_ID, org.Org_Name);
          }
          if (returnResult) return true;
        } else {
          throw new Error(res.data.message || "Server error");
        }
      } else {
        throw new Error("No internet");
      }
    } catch {
      for (const org of payload) {
        await saveS13Local(db, org); // synced = 0
      }
      Alert.alert("Offline", "Saved locally. Will sync when online.");
      if (returnResult) return false;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS13Data(db);
    for (let item of unsynced) {
      try {
        const res = await axios.post(`http://apilmapping.pollfirst.in/api/TblS15/InsertOrUpdate`, [item]);
        if (res.data.success) {
          await markS13AsSynced(db, item.Loc_ID, item.Org_Name);
        }
      } catch (err) {
        console.log("Sync failed for:", item.Loc_ID, item.Org_Name);
      }
    }
  };



  const handleNext = async () => {
    const success = await handleUpdate(true);
    if (success) {
      navigation.navigate("S_14", {
        location: locationName,
        village: locId,
      });
    }
  };

  const handleBack = () => navigation.goBack();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        Social and political organisations active in the area {"\n"}
        (ଏହିଅଞ୍ଚଳରେ ସକ୍ରିୟ ଥିବା ସାମାଜିକ ଓ ରାଜନୈତିକ ସଂଗଠନ)
      </Text>

      {organizations.map((org, index) => (
        <View key={index} style={styles.formBox}>
          <Text style={styles.formTitle}>Form {index + 1}</Text>

          <Text>1. Name of organization (ସଂଗଠନର ନାମ)</Text>
          <TextInput
            value={org.name}
            onChangeText={(val) => handleChange(index, "name", val)}
            style={styles.input}
          />

          <Text>2. Impact (ପ୍ରଭାବ)</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => {
              setImpactDropdownVisible(true);
              setCurrentImpactIndex(index);
            }}
          >
            <Text>{org.impact || "Select impact"}</Text>
          </TouchableOpacity>

          <Text>3. Community (ସମ୍ପ୍ରଦାୟ)</Text>
          <TextInput
            value={org.community}
            onChangeText={(val) => handleChange(index, "community", val)}
            style={styles.input}
          />

          <Text>4. Important person (ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ବ୍ୟକ୍ତି)</Text>
          <TextInput
            value={org.person}
            onChangeText={(val) => handleChange(index, "person", val)}
            style={styles.input}
          />

          <Text>5. Mobile (ମୋବାଇଲ)</Text>
          <TextInput
            value={org.mobile}
            onChangeText={(val) => handleChange(index, "mobile", val)}
            keyboardType="numeric"
            style={styles.input}
          />
        </View>
      ))}

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.buttonGreen} onPress={addMore}>
          <Text style={styles.buttonText}>Add More</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonGray} onPress={handleBack}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonYellow} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonBlue} onPress={handleNext}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>

      {/* Impact Dropdown Modal */}
      <Modal visible={impactDropdownVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            {["high", "mid", "low"].map((value) => (
              <TouchableOpacity
                key={value}
                onPress={() => {
                  const updated = [...organizations];
                  updated[currentImpactIndex].impact = value;
                  setOrganizations(updated);
                  setImpactDropdownVisible(false);
                }}
              >
                <Text style={styles.modalItem}>{value}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={() => setImpactDropdownVisible(false)}>
              <Text style={styles.modalItemCancel}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },
  formBox: {
    backgroundColor: "#f1f5f9",
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
  },
  formTitle: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#1d4ed8",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  dropdown: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 6,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "space-between",
  },
  buttonGreen: {
    backgroundColor: "#16a34a",
    padding: 10,
    borderRadius: 6,
    flex: 1,
    marginRight: 4,
  },
  buttonGray: {
    backgroundColor: "#6b7280",
    padding: 10,
    borderRadius: 6,
    flex: 1,
    marginRight: 4,
  },
  buttonYellow: {
    backgroundColor: "#f59e0b",
    padding: 10,
    borderRadius: 6,
    flex: 1,
    marginRight: 4,
  },
  buttonBlue: {
    backgroundColor: "#2563eb",
    padding: 10,
    borderRadius: 6,
    flex: 1,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "#000000aa",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  modalBox: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 16,
  },
  modalItem: {
    padding: 12,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  modalItemCancel: {
    padding: 12,
    fontSize: 16,
    color: "red",
    textAlign: "center",
  },
});

export default S_13;
