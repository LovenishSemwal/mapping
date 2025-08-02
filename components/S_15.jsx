// // ✅ Required dependencies:
// // - react-native
// // - @react-navigation/native, @react-navigation/native-stack
// // - axios
// // - react-native-gesture-handler
// // - @react-native-async-storage/async-storage

// import React, { useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   Alert,
//   StyleSheet,
// } from 'react-native';
// import axios from 'axios';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const S_15 = () => {
//   const navigation = useNavigation();
//   const route = useRoute();

//   const locId = route.params?.village;
//   const locationName = route.params?.location;

//   const [agents, setAgents] = useState([]);
//   const [villageName, setVillageName] = useState('');

//   useEffect(() => {
//     if (locId) {
//       axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
//         .then((res) => setVillageName(res.data));

//       axios.get(`http://apilmapping.pollfirst.in/api/TblS17/GetByLocId?locId=${locId}`)
//         .then((res) => {
//           const data = res.data.map(item => ({
//             id: item.id,
//             boothNo: item.booth_no_Agent,
//             party: item.party,
//             name: item.booth_Agent_Name,
//             community: item.community,
//             gender: item.gender,
//             age: item.age,
//             mobile: item.mobile,
//           }));
//           setAgents(data.length > 0 ? data : [createEmptyAgent()]);
//         });
//     }
//   }, [locId]);

//   const createEmptyAgent = () => ({
//     id: 0, boothNo: '', party: '', name: '', community: '', gender: '', age: '', mobile: ''
//   });

//   const handleChange = (index, field, value) => {
//     const updated = [...agents];
//     updated[index][field] = value;
//     setAgents(updated);
//   };

//   const isAgentValid = (agent) => {
//     return (
//       agent.boothNo.trim() ||
//       agent.party.trim() ||
//       agent.name.trim() ||
//       agent.community.trim() ||
//       agent.gender.trim() ||
//       agent.age.toString().trim() ||
//       agent.mobile.trim()
//     );
//   };

//   const addMore = () => {
//     setAgents([...agents, createEmptyAgent()]);
//   };

//   const handleSave = async (next = false) => {
//     const filtered = agents.filter(isAgentValid);
//     if (filtered.length === 0) {
//       Alert.alert("Empty Form", "Please fill at least one agent form before saving.");
//       return;
//     }

//     const payload = filtered.map(agent => ({
//       id: agent.id || 0,
//       booth_no_Agent: agent.boothNo,
//       party: agent.party,
//       booth_Agent_Name: agent.name,
//       community: agent.community,
//       gender: agent.gender,
//       age: agent.age,
//       mobile: agent.mobile,
//       loc_ID: locId,
//       date_of_Update: new Date().toISOString(),
//       ac_Name: locationName,
//       village_Name: villageName,
//     }));

//     try {
//       await axios.post("http://apilmapping.pollfirst.in/api/TblS17/InsertOrUpdate", payload);
//       Alert.alert("Success", "Records saved successfully.");
//       if (next) {
//         navigation.navigate("S_16", { location: locationName, village: locId });
//       }
//     } catch (err) {
//       console.error(err);
//       Alert.alert("Error", "Failed to save records.");
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.heading}>Booth Agents in the Last Election</Text>

//       {agents.map((agent, index) => (
//         <View key={index} style={styles.formCard}>
//           <Text style={styles.subheading}>Form {index + 1}</Text>

//           <TextInput
//             placeholder="Booth No"
//             style={styles.input}
//             value={agent.boothNo}
//             onChangeText={text => handleChange(index, 'boothNo', text)}
//           />

//           <Text style={styles.label}>Party</Text>
//           <View style={styles.dropdownContainer}>
//             {['bjd', 'bjp', 'inc', 'others'].map((option) => (
//               <TouchableOpacity
//                 key={option}
//                 onPress={() => handleChange(index, 'party', option)}
//                 style={[styles.dropdownOption, agent.party === option && styles.selectedOption]}
//               >
//                 <Text style={styles.optionText}>{option.toUpperCase()}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <TextInput
//             placeholder="Name"
//             style={styles.input}
//             value={agent.name}
//             onChangeText={text => handleChange(index, 'name', text)}
//           />

//           <TextInput
//             placeholder="Community"
//             style={styles.input}
//             value={agent.community}
//             onChangeText={text => handleChange(index, 'community', text)}
//           />

//           <Text style={styles.label}>Gender</Text>
//           <View style={styles.dropdownContainer}>
//             {['male', 'female'].map((option) => (
//               <TouchableOpacity
//                 key={option}
//                 onPress={() => handleChange(index, 'gender', option)}
//                 style={[styles.dropdownOption, agent.gender === option && styles.selectedOption]}
//               >
//                 <Text style={styles.optionText}>{option.toUpperCase()}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           <TextInput
//             placeholder="Age"
//             style={styles.input}
//             keyboardType="numeric"
//             value={String(agent.age)}
//             onChangeText={text => handleChange(index, 'age', text)}
//           />

//           <TextInput
//             placeholder="Mobile"
//             style={styles.input}
//             value={agent.mobile}
//             keyboardType="numeric"
//             onChangeText={text => handleChange(index, 'mobile', text)}
//           />
//         </View>
//       ))}

//       <View style={styles.buttonGroup}>
//         <TouchableOpacity onPress={addMore} style={styles.buttonGreen}>
//           <Text style={styles.buttonText}>Add More</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonGray}>
//           <Text style={styles.buttonText}>Back</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => handleSave(false)} style={styles.buttonYellow}>
//           <Text style={styles.buttonText}>Update</Text>
//         </TouchableOpacity>

//         <TouchableOpacity onPress={() => handleSave(true)} style={styles.buttonBlue}>
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { padding: 16 },
//   heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
//   subheading: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 8, marginBottom: 10 },
//   label: { fontWeight: '600', marginTop: 8 },
//   dropdownContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
//   dropdownOption: { padding: 8, borderWidth: 1, borderColor: '#aaa', borderRadius: 6, marginRight: 8 },
//   selectedOption: { backgroundColor: '#dbeafe', borderColor: '#1e40af' },
//   optionText: { fontSize: 14 },
//   formCard: { marginBottom: 20, backgroundColor: '#f3f4f6', padding: 12, borderRadius: 10 },
//   buttonGroup: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
//   buttonGreen: { backgroundColor: '#16a34a', padding: 10, borderRadius: 6 },
//   buttonGray: { backgroundColor: '#4b5563', padding: 10, borderRadius: 6 },
//   buttonYellow: { backgroundColor: '#f59e0b', padding: 10, borderRadius: 6 },
//   buttonBlue: { backgroundColor: '#2563eb', padding: 10, borderRadius: 6 },
//   buttonText: { color: 'white', fontWeight: '600' },
// });

// export default S_15;


import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  getDB,
  createS15Table,
  saveS15Local,
  getS15ByLocId,
  getUnsyncedS15Data,
  markS15AsSynced,
} from '../utils/Sqlite'; 

const S_15 = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const locId = route.params?.village;
  const locationName = route.params?.location;

  const [agents, setAgents] = useState([]);
  const [villageName, setVillageName] = useState('');

  useEffect(() => {
    const loadData = async () => {
      const db = await getDB();
      await createS15Table(db);

      const net = await NetInfo.fetch();
      if (net.isConnected) {
        try {
          const villageRes = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
          setVillageName(villageRes.data);

          const agentRes = await axios.get(`http://apilmapping.pollfirst.in/api/TblS17/GetByLocId?locId=${locId}`);
          const data = agentRes.data.map(item => ({
            id: item.id,
            boothNo: item.booth_no_Agent,
            party: item.party,
            name: item.booth_Agent_Name,
            community: item.community,
            gender: item.gender,
            age: item.age,
            mobile: item.mobile,
          }));
          setAgents(data.length > 0 ? data : [createEmptyAgent()]);
        } catch {
          Alert.alert('Error', 'Failed to load data from server');
        }
      } else {
        const local = await getS15ByLocId(db, locId);
        if (local.length > 0) setAgents(local);
        else setAgents([createEmptyAgent()]);
      }
    };

    loadData();
  }, [locId]);

  const createEmptyAgent = () => ({
    id: 0, boothNo: '', party: '', name: '', community: '', gender: '', age: '', mobile: ''
  });

  const handleChange = (index, field, value) => {
    const updated = [...agents];
    updated[index][field] = value;
    setAgents(updated);
  };

  const isAgentValid = (agent) => (
    agent.boothNo.trim() ||
    agent.party.trim() ||
    agent.name.trim() ||
    agent.community.trim() ||
    agent.gender.trim() ||
    agent.age.toString().trim() ||
    agent.mobile.trim()
  );

  const addMore = () => {
    setAgents([...agents, createEmptyAgent()]);
  };

  const handleSave = async (next = false) => {
    const filtered = agents.filter(isAgentValid);
    if (filtered.length === 0) {
      Alert.alert("Empty Form", "Please fill at least one agent form before saving.");
      return;
    }

    const payload = filtered.map(agent => ({
      id: agent.id || 0,
      booth_no_Agent: agent.boothNo,
      party: agent.party,
      booth_Agent_Name: agent.name,
      community: agent.community,
      gender: agent.gender,
      age: agent.age,
      mobile: agent.mobile,
      loc_ID: locId,
      date_of_Update: new Date().toISOString(),
      ac_Name: locationName,
      village_Name: villageName,
    }));

    const db = await getDB();
    const net = await NetInfo.fetch();

    if (net.isConnected) {
      try {
        await axios.post("http://apilmapping.pollfirst.in/api/TblS17/InsertOrUpdate", payload);
        await saveS15Local(db, payload);
        await markS15AsSynced(db, locId);
        Alert.alert("Success", "Records saved successfully.");
      } catch (err) {
        console.error(err);
        await saveS15Local(db, payload);
        Alert.alert("Offline", "Saved locally. Sync when online.");
      }
    } else {
      await saveS15Local(db, payload);
      Alert.alert("Offline", "Saved locally. Sync when online.");
    }

    if (next) {
      navigation.navigate("S_16", { location: locationName, village: locId });
    }
  };

  const syncUnsynced = async () => {
    const db = await getDB();
    const net = await NetInfo.fetch();
    if (!net.isConnected) return;

    const unsynced = await getUnsyncedS15Data(db);
    for (let item of unsynced) {
      try {
        const payload = JSON.parse(item.data); // data column holds stringified array
        await axios.post("http://apilmapping.pollfirst.in/api/TblS17/InsertOrUpdate", payload);
        await markS15AsSynced(db, item.loc_ID);
      } catch (err) {
        console.log("Sync failed for:", item.loc_ID);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) syncUnsynced();
    });
    return unsubscribe;
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Booth Agents in the Last Election</Text>

      {agents.map((agent, index) => (
        <View key={index} style={styles.formCard}>
          <Text style={styles.subheading}>Form {index + 1}</Text>

          <TextInput placeholder="Booth No" style={styles.input} value={agent.boothNo} onChangeText={text => handleChange(index, 'boothNo', text)} />
          <Text style={styles.label}>Party</Text>
          <View style={styles.dropdownContainer}>
            {['bjd', 'bjp', 'inc', 'others'].map((option) => (
              <TouchableOpacity
                key={option}
                onPress={() => handleChange(index, 'party', option)}
                style={[styles.dropdownOption, agent.party === option && styles.selectedOption]}
              >
                <Text style={styles.optionText}>{option.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput placeholder="Name" style={styles.input} value={agent.name} onChangeText={text => handleChange(index, 'name', text)} />
          <TextInput placeholder="Community" style={styles.input} value={agent.community} onChangeText={text => handleChange(index, 'community', text)} />

          <Text style={styles.label}>Gender</Text>
          <View style={styles.dropdownContainer}>
            {['male', 'female'].map((option) => (
              <TouchableOpacity
                key={option}
                onPress={() => handleChange(index, 'gender', option)}
                style={[styles.dropdownOption, agent.gender === option && styles.selectedOption]}
              >
                <Text style={styles.optionText}>{option.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput placeholder="Age" style={styles.input} keyboardType="numeric" value={String(agent.age)} onChangeText={text => handleChange(index, 'age', text)} />
          <TextInput placeholder="Mobile" style={styles.input} value={agent.mobile} keyboardType="numeric" onChangeText={text => handleChange(index, 'mobile', text)} />
        </View>
      ))}

      <View style={styles.buttonGroup}>
        <TouchableOpacity onPress={addMore} style={styles.buttonGreen}><Text style={styles.buttonText}>Add More</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.buttonGray}><Text style={styles.buttonText}>Back</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => handleSave(false)} style={styles.buttonYellow}><Text style={styles.buttonText}>Update</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => handleSave(true)} style={styles.buttonBlue}><Text style={styles.buttonText}>Next</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  subheading: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 8, marginBottom: 10 },
  label: { fontWeight: '600', marginTop: 8 },
  dropdownContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 10 },
  dropdownOption: { padding: 8, borderWidth: 1, borderColor: '#aaa', borderRadius: 6, marginRight: 8 },
  selectedOption: { backgroundColor: '#dbeafe', borderColor: '#1e40af' },
  optionText: { fontSize: 14 },
  formCard: { marginBottom: 20, backgroundColor: '#f3f4f6', padding: 12, borderRadius: 10 },
  buttonGroup: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
  buttonGreen: { backgroundColor: '#16a34a', padding: 10, borderRadius: 6 },
  buttonGray: { backgroundColor: '#4b5563', padding: 10, borderRadius: 6 },
  buttonYellow: { backgroundColor: '#f59e0b', padding: 10, borderRadius: 6 },
  buttonBlue: { backgroundColor: '#2563eb', padding: 10, borderRadius: 6 },
  buttonText: { color: 'white', fontWeight: '600' },
});

export default S_15;
