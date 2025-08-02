// import React, { useEffect, useState } from 'react';
// import {
//   View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator
// } from 'react-native';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const S_21 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const [answer, setAnswer] = useState('');
//   const [id, setId] = useState(null);
//   const [villageName, setVillageName] = useState('');
//   const [loading, setLoading] = useState(false);

//   const locationName = route.params?.location;
//   const locId = route.params?.village;

//   useEffect(() => {
//     if (locId) {
//       fetchVillageName();
//       fetchExistingRecord();
//     }
//   }, [locId]);

//   const fetchVillageName = async () => {
//     try {
//       const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
//       setVillageName(res.data);
//     } catch (err) {
//       Alert.alert("Error", "Failed to fetch village name.");
//     }
//   };

//   const fetchExistingRecord = async () => {
//     try {
//       const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblS23/byLocId/${locId}`);
//       if (res.data.length > 0) {
//         const record = res.data[0];
//         setAnswer(record.area === "Yes" ? "Yes" : "No");
//         setId(record.id);
//       }
//     } catch (err) {
//       Alert.alert("Error", "Failed to fetch existing data.");
//     }
//   };

//   const handleUpdate = async () => {
//     try {
//       const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblS23/byLocId/${locId}`);
//       const existingData = res.data?.[0];

//       const updatedData = {
//         id: existingData?.id || 0,
//         aC_Name: locationName,
//         village_Name: villageName,
//         loc_ID: locId,
//         area: answer,
//         date_of_Update: new Date().toISOString().split("T")[0],
//       };

//       const postRes = await axios.post(
//         "http://apilmapping.pollfirst.in/api/TblS23/InsertOrUpdate",
//         [updatedData]
//       );

//       if (postRes.data.success) {
//         Alert.alert("Success", postRes.data.message);
//         return true;
//       } else {
//         throw new Error("Unexpected response");
//       }
//     } catch (err) {
//       Alert.alert("Error", err.response?.data?.message || "Something went wrong.");
//       return false;
//     }
//   };

//   const handleNext = async () => {
//     const success = await handleUpdate();
//     if (success) {
//       navigation.navigate("Dashboard", {
//         location: locationName,
//         village: locId,
//       });
//     }
//   };

//   const handleBack = () => {
//     navigation.goBack();
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.header}>
//         Will your area develop if Union Minister Dharmendra Pradhan is BJP's Lok Sabha candidate?
//         {"\n"}(ସ ଯଦି କେନ୍ଦ୍ର ମନ୍ତ୍ରୀ ଧର୍ମେନ୍ଦ୍ର ପ୍ରଧାନ BJP ର ଲୋକସଭା ପ୍ରାର୍ଥୀ ହେଲେ ଆପଣଙ୍କ ଅଞ୍ଚଳ ବିକାଶ ହେବ କି?)
//       </Text>

//       {loading ? <ActivityIndicator size="large" color="blue" /> : null}

//       <View style={styles.radioContainer}>
//         <Text style={styles.label}>Select an option:</Text>
//         <View style={styles.radioGroup}>
//           <TouchableOpacity
//             style={[styles.radioButton, answer === "Yes" && styles.selectedRadio]}
//             onPress={() => setAnswer("Yes")}
//           >
//             <Text style={styles.radioText}>Yes</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={[styles.radioButton, answer === "No" && styles.selectedRadio]}
//             onPress={() => setAnswer("No")}
//           >
//             <Text style={styles.radioText}>No</Text>
//           </TouchableOpacity>
//         </View>
//       </View>

//       <View style={styles.buttonGroup}>
//         <TouchableOpacity onPress={handleBack} style={[styles.button, { backgroundColor: "#6b7280" }]}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>
//         <TouchableOpacity onPress={handleUpdate} style={[styles.button, { backgroundColor: "#facc15" }]}>
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>
//         <TouchableOpacity onPress={handleNext} style={[styles.button, { backgroundColor: "#2563eb" }]}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     backgroundColor: "#f3f4f6",
//     flexGrow: 1,
//   },
//   header: {
//     fontSize: 16,
//     fontWeight: "bold",
//     marginBottom: 20,
//     color: "#111827",
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: "500",
//     marginBottom: 8,
//     color: "#111827",
//   },
//   radioContainer: {
//     marginBottom: 20,
//   },
//   radioGroup: {
//     flexDirection: "row",
//     justifyContent: "flex-start",
//     gap: 20,
//   },
//   radioButton: {
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     borderRadius: 8,
//   },
//   selectedRadio: {
//     backgroundColor: "#dbeafe",
//     borderColor: "#2563eb",
//   },
//   radioText: {
//     fontSize: 16,
//     color: "#111827",
//   },
//   buttonGroup: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 30,
//   },
//   button: {
//     padding: 12,
//     borderRadius: 6,
//     flex: 1,
//     marginHorizontal: 5,
//     alignItems: "center",
//   },
//   buttonText: {
//     color: "white",
//     fontWeight: "bold",
//   },
// });

// export default S_21;



import React, { useEffect, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator
} from 'react-native';
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  getDB,
  createS21Table,
  saveS21Local,
  getS21ByLocId,
  getUnsyncedS21Data,
  markS21AsSynced
} from '../utils/Sqlite';

const S_21 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [answer, setAnswer] = useState('');
  const [id, setId] = useState(null);
  const [villageName, setVillageName] = useState('');
  const [loading, setLoading] = useState(false);

  const locationName = route.params?.location;
  const locId = route.params?.village;

  useEffect(() => {
    const init = async () => {
      const db = await getDB();
      await createS21Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        fetchVillageName();
        fetchExistingRecord();
      } else {
        const local = await getS21ByLocId(db, locId);
        if (local) {
          setAnswer(local.area);
          setVillageName(local.village_Name);
        }
      }
    };
    if (locId) init();
  }, [locId]);

  const fetchVillageName = async () => {
    try {
      const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
      setVillageName(res.data);
    } catch (err) {
      Alert.alert("Error", "Failed to fetch village name.");
    }
  };

  const fetchExistingRecord = async () => {
    try {
      const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblS23/byLocId/${locId}`);
      if (res.data.length > 0) {
        const record = res.data[0];
        setAnswer(record.area === "Yes" ? "Yes" : "No");
        setId(record.id);
      }
    } catch (err) {
      Alert.alert("Error", "Failed to fetch existing data.");
    }
  };

  const handleUpdate = async () => {
    const db = await getDB();
    const payload = {
      id: id || 0,
      aC_Name: locationName,
      village_Name: villageName,
      loc_ID: locId,
      area: answer,
      date_of_Update: new Date().toISOString().split("T")[0],
    };

    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        const res = await axios.post(
          "http://apilmapping.pollfirst.in/api/TblS23/InsertOrUpdate",
          [payload]
        );
        if (res.data.success) {
          Alert.alert("Success", res.data.message);
          await saveS21Local(db, payload);
          await markS21AsSynced(db, locId);
          return true;
        } else {
          await saveS21Local(db, payload);
          return false;
        }
      } catch (err) {
        Alert.alert("Offline", "Saved locally. Sync later.");
        await saveS21Local(db, payload);
        return false;
      }
    } else {
      await saveS21Local(db, payload);
      Alert.alert("Offline", "Saved locally. Sync later.");
      return false;
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS21Data(db);
    for (let item of unsynced) {
      try {
        const res = await axios.post("http://apilmapping.pollfirst.in/api/TblS23/InsertOrUpdate", [
          {
            id: 0,
            aC_Name: item.aC_Name,
            village_Name: item.village_Name,
            loc_ID: item.loc_ID,
            area: item.area,
            date_of_Update: new Date().toISOString().split("T")[0],
          },
        ]);
        if (res.data.success) {
          await markS21AsSynced(db, item.loc_ID);
        }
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

  const handleNext = async () => {
    const success = await handleUpdate();
    if (success) {
      navigation.navigate("Dashboard", {
        location: locationName,
        village: locId,
      });
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>
        Will your area develop if Union Minister Dharmendra Pradhan is BJP's Lok Sabha candidate?
        {"\n"}(ସ ଯଦି କେନ୍ଦ୍ର ମନ୍ତ୍ରୀ ଧର୍ମେନ୍ଦ୍ର ପ୍ରଧାନ BJP ର ଲୋକସଭା ପ୍ରାର୍ଥୀ ହେଲେ ଆପଣଙ୍କ ଅଞ୍ଚଳ ବିକାଶ ହେବ କି?)
      </Text>

      {loading ? <ActivityIndicator size="large" color="blue" /> : null}

      <View style={styles.radioContainer}>
        <Text style={styles.label}>Select an option:</Text>
        <View style={styles.radioGroup}>
          <TouchableOpacity
            style={[styles.radioButton, answer === "Yes" && styles.selectedRadio]}
            onPress={() => setAnswer("Yes")}
          >
            <Text style={styles.radioText}>Yes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.radioButton, answer === "No" && styles.selectedRadio]}
            onPress={() => setAnswer("No")}
          >
            <Text style={styles.radioText}>No</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.buttonGroup}>
        <TouchableOpacity onPress={handleBack} style={[styles.button, { backgroundColor: "#6b7280" }]}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleUpdate} style={[styles.button, { backgroundColor: "#facc15" }]}>
          <Text style={styles.buttonText}>Update</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNext} style={[styles.button, { backgroundColor: "#2563eb" }]}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f3f4f6",
    flexGrow: 1,
  },
  header: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111827",
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
    color: "#111827",
  },
  radioContainer: {
    marginBottom: 20,
  },
  radioGroup: {
    flexDirection: "row",
    justifyContent: "flex-start",
    gap: 20,
  },
  radioButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
  },
  selectedRadio: {
    backgroundColor: "#dbeafe",
    borderColor: "#2563eb",
  },
  radioText: {
    fontSize: 16,
    color: "#111827",
  },
  buttonGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },
  button: {
    padding: 12,
    borderRadius: 6,
    flex: 1,
    marginHorizontal: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default S_21;
