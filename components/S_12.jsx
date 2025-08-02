// import React, { useState, useEffect } from "react";
// import {
//     View,
//     Text,
//     TextInput,
//     Button,
//     ScrollView,
//     Alert,
//     TouchableOpacity,
//     StyleSheet,
//     FlatList,
//     Modal,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";

// const S_12 = () => {
//     const navigation = useNavigation();
//     const route = useRoute();

//     const locationName = route.params?.location;
//     const locId = route.params?.village;

//     const [people, setPeople] = useState([]);
//     const [villageName, setVillageName] = useState("");
//     const [dropdownIndex, setDropdownIndex] = useState(null);
//     const [dropdownField, setDropdownField] = useState("");
//     const [modalVisible, setModalVisible] = useState(false);
//     const [dropdownOptions, setDropdownOptions] = useState([]);

//     useEffect(() => {
//         if (locId) {
//             axios
//                 .get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`)
//                 .then((res) => setVillageName(res.data))
//                 .catch((err) => console.error("Village fetch error:", err));

//             axios
//                 .get(`http://apilmapping.pollfirst.in/api/TblS14/GetByLocId?locId=${locId}`)
//                 .then((res) => {
//                     const fetched = res.data.map((item) => ({
//                         id: item.id || 0,
//                         name: item.worker_Name || "",
//                         community: item.community || "",
//                         gender: item.gender || "",
//                         age: item.age || "",
//                         mobile: item.mobile || "",
//                         whyImp: item.why_Imp || "",
//                         politicalLeaning: item.party || "",
//                         impact: normalizeImpact(item.effect),
//                     }));
//                     setPeople(fetched);
//                 })
//                 .catch((err) => console.error("Fetch error:", err));
//         }
//     }, [locId]);

//     const normalizeImpact = (val) => {
//         val = val?.toLowerCase();
//         if (val === "high") return "high";
//         if (val === "low") return "low";
//         if (val === "mid" || val === "med") return "mid";
//         return "";
//     };

//     const handleChange = (index, field, value) => {
//         const updated = [...people];
//         updated[index][field] = value;
//         setPeople(updated);
//     };

//     const addMore = () => {
//         setPeople([
//             ...people,
//             {
//                 id: 0,
//                 name: "",
//                 community: "",
//                 gender: "",
//                 age: "",
//                 mobile: "",
//                 whyImp: "",
//                 politicalLeaning: "",
//                 impact: "",
//             },
//         ]);
//     };

//     const handleUpdate = async () => {
//         try {
//             const payload = people.map((p) => ({
//                 id: p.id || 0,
//                 loc_ID: locId,
//                 worker_Name: p.name,
//                 gender: p.gender,
//                 age: p.age,
//                 community: p.community,
//                 mobile: p.mobile,
//                 effect: p.impact,
//                 why_Imp: p.whyImp,
//                 party: p.politicalLeaning,
//                 ac_Name: locationName,
//                 village_Name: villageName,
//             }));

//             const res = await axios.post(
//                 "http://apilmapping.pollfirst.in/api/TblS14/InsertOrUpdate",
//                 payload
//             );

//             if (res.status === 200 && res.data.success) {
//                 Alert.alert("Success", "Data updated successfully.");
//                 return true;
//             } else {
//                 Alert.alert("Error", "Server returned failure.");
//                 return false;
//             }
//         } catch (error) {
//             console.error(error);
//             Alert.alert("Error", "Update failed.");
//             return false;
//         }
//     };

//     const handleNext = async () => {
//         const isSuccess = await handleUpdate();
//         if (isSuccess) {
//             navigation.navigate("S_13", {
//                 location: locationName,
//                 village: locId,
//             });
//         }
//     };

//     const openDropdown = (index, field) => {
//         setDropdownIndex(index);
//         setDropdownField(field);
//         if (field === "gender") {
//             setDropdownOptions(["Male", "Female"]);
//         } else if (field === "politicalLeaning") {
//             setDropdownOptions(["bjp", "bjd", "inc", "others"]);
//         } else if (field === "impact") {
//             setDropdownOptions(["high", "mid", "low"]);
//         }
//         setModalVisible(true);
//     };

//     const selectDropdownOption = (value) => {
//         if (dropdownIndex !== null && dropdownField) {
//             handleChange(dropdownIndex, dropdownField, value);
//         }
//         setModalVisible(false);
//     };

//     return (
//         <ScrollView style={styles.container}>
//             <Text style={styles.title}>Important Local People</Text>
//             {people.map((person, index) => (
//                 <View key={index} style={styles.card}>
//                     <Text style={styles.cardTitle}>Form {index + 1}</Text>
//                     <View style={styles.inputGroup}>
//                         <Text>1. Name</Text>
//                         <TextInput
//                             value={person.name}
//                             style={styles.input}
//                             onChangeText={(text) => handleChange(index, "name", text)}
//                         />
//                     </View>
//                     <View style={styles.inputGroup}>
//                         <Text>2. Community</Text>
//                         <TextInput
//                             value={person.community}
//                             style={styles.input}
//                             onChangeText={(text) => handleChange(index, "community", text)}
//                         />
//                     </View>
//                     <View style={styles.inputGroup}>
//                         <Text>3. Gender</Text>
//                         <TouchableOpacity
//                             style={styles.dropdown}
//                             onPress={() => openDropdown(index, "gender")}
//                         >
//                             <Text>{person.gender || "Select"}</Text>
//                         </TouchableOpacity>
//                     </View>
//                     <View style={styles.inputGroup}>
//                         <Text>4. Age</Text>
//                         <TextInput
//                             value={person.age}
//                             style={styles.input}
//                             onChangeText={(text) => handleChange(index, "age", text)}
//                         />
//                     </View>
//                     <View style={styles.inputGroup}>
//                         <Text>5. Mobile</Text>
//                         <TextInput
//                             value={person.mobile}
//                             style={styles.input}
//                             onChangeText={(text) => handleChange(index, "mobile", text)}
//                         />
//                     </View>
//                     <View style={styles.inputGroup}>
//                         <Text>6. Why Important?</Text>
//                         <TextInput
//                             value={person.whyImp}
//                             style={styles.input}
//                             onChangeText={(text) => handleChange(index, "whyImp", text)}
//                         />
//                     </View>
//                     <View style={styles.inputGroup}>
//                         <Text>7. Political Leaning</Text>
//                         <TouchableOpacity
//                             style={styles.dropdown}
//                             onPress={() => openDropdown(index, "politicalLeaning")}
//                         >
//                             <Text>{person.politicalLeaning || "Select"}</Text>
//                         </TouchableOpacity>
//                     </View>
//                     <View style={styles.inputGroup}>
//                         <Text>8. Impact</Text>
//                         <TouchableOpacity
//                             style={styles.dropdown}
//                             onPress={() => openDropdown(index, "impact")}
//                         >
//                             <Text>{person.impact || "Select"}</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             ))}

//             <View style={styles.btnRow}>
//                 <TouchableOpacity style={styles.btn} onPress={addMore}>
//                     <Text style={styles.btnText}>Add More</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={[styles.btn, { backgroundColor: 'gray' }]} onPress={() => navigation.goBack()}>
//                     <Text style={styles.btnText}>Back</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={[styles.btn, { backgroundColor: 'orange' }]} onPress={handleUpdate}>
//                     <Text style={styles.btnText}>Update</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={[styles.btn, { backgroundColor: 'blue' }]} onPress={handleNext}>
//                     <Text style={styles.btnText}>Next</Text>
//                 </TouchableOpacity>
//             </View>

//             <Modal visible={modalVisible} transparent animationType="slide">
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modalBox}>
//                         {dropdownOptions.map((option, i) => (
//                             <TouchableOpacity key={i} onPress={() => selectDropdownOption(option)}>
//                                 <Text style={styles.modalOption}>{option}</Text>
//                             </TouchableOpacity>
//                         ))}
//                         <TouchableOpacity onPress={() => setModalVisible(false)}>
//                             <Text style={styles.modalCancel}>Cancel</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </Modal>
//         </ScrollView>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         padding: 16,
//         backgroundColor: "#fff",
//     },
//     title: {
//         fontSize: 20,
//         fontWeight: "bold",
//         marginBottom: 12,
//         color: "#1d4ed8",
//         textAlign: "center"
//     },
//     card: {
//         backgroundColor: "#f1f5f9",
//         padding: 16,
//         marginBottom: 16,
//         borderRadius: 8,
//     },
//     cardTitle: {
//         fontSize: 16,
//         fontWeight: "600",
//         marginBottom: 8,
//         color: "#2563eb",
//     },
//     inputGroup: {
//         marginBottom: 10,
//     },
//     input: {
//         borderWidth: 1,
//         borderColor: "#ccc",
//         borderRadius: 6,
//         padding: 8,
//         marginTop: 4,
//         backgroundColor: "white",
//     },
//     dropdown: {
//         borderWidth: 1,
//         borderColor: "#ccc",
//         borderRadius: 6,
//         padding: 10,
//         marginTop: 4,
//         backgroundColor: "#fff",
//     },
//     btnRow: {
//         flexDirection: 'row',
//         flexWrap: 'wrap',
//         justifyContent: 'space-between',
//         marginTop: 16,
//         gap: 8,
//         marginBottom: 26
//     },
//     btn: {
//         padding: 10,
//         borderRadius: 6,
//         backgroundColor: 'green',
//         flex: 1,
//         alignItems: 'center',
//         marginHorizontal: 4
//     },
//     btnText: {
//         color: 'white',
//         fontWeight: 'bold'
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(0,0,0,0.4)",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 16,
//     },
//     modalBox: {
//         backgroundColor: "#fff",
//         padding: 20,
//         borderRadius: 10,
//         width: "80%",
//     },
//     modalOption: {
//         padding: 12,
//         fontSize: 16,
//         borderBottomWidth: 1,
//         borderColor: "#ccc",
//     },
//     modalCancel: {
//         textAlign: "center",
//         color: "red",
//         marginTop: 10,
//         fontSize: 16,
//     },
// });

// export default S_12;




import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    Button,
    ScrollView,
    Alert,
    TouchableOpacity,
    StyleSheet,
    FlatList,
    Modal,
} from "react-native";
import axios from "axios";
import { useNavigation, useRoute } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import {
    getDB,
    createS12Table,
    saveS12Local,
    getS12ByLocId,
    getUnsyncedS12Data,
    markS12AsSynced,
} from "../utils/Sqlite";


const S_12 = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const locationName = route.params?.location;
    const locId = route.params?.village;

    const [people, setPeople] = useState([]);
    const [villageName, setVillageName] = useState("");
    const [dropdownIndex, setDropdownIndex] = useState(null);
    const [dropdownField, setDropdownField] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [dropdownOptions, setDropdownOptions] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const db = await getDB();
            await createS12Table(db);

            const net = await NetInfo.fetch();

            if (net.isConnected) {
                try {
                    const vRes = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villagebylocid/${locId}`);
                    setVillageName(vRes.data);

                    const pRes = await axios.get(`http://apilmapping.pollfirst.in/api/TblS14/GetByLocId?locId=${locId}`);
                    const fetched = pRes.data.map((item) => ({
                        id: item.id || 0,
                        name: item.worker_Name || "",
                        community: item.community || "",
                        gender: item.gender || "",
                        age: item.age || "",
                        mobile: item.mobile || "",
                        whyImp: item.why_Imp || "",
                        politicalLeaning: item.party || "",
                        impact: normalizeImpact(item.effect),
                    }));
                    setPeople(fetched);
                } catch {
                    Alert.alert("Error", "Failed to fetch data from server.");
                }
            } else {
                const local = await getS12ByLocId(db, locId);
                setVillageName(local?.village_Name || "");
                setPeople(local?.people || []);
            }
        };

        fetchData();
    }, [locId]);


    const normalizeImpact = (val) => {
        val = val?.toLowerCase();
        if (val === "high") return "high";
        if (val === "low") return "low";
        if (val === "mid" || val === "med") return "mid";
        return "";
    };

    const handleChange = (index, field, value) => {
        const updated = [...people];
        updated[index][field] = value;
        setPeople(updated);
    };

    const addMore = () => {
        setPeople([
            ...people,
            {
                id: 0,
                name: "",
                community: "",
                gender: "",
                age: "",
                mobile: "",
                whyImp: "",
                politicalLeaning: "",
                impact: "",
            },
        ]);
    };

    const handleUpdate = async () => {
        const payload = people.map((p) => ({
            id: p.id || 0,
            loc_ID: locId,
            worker_Name: p.name,
            gender: p.gender,
            age: p.age,
            community: p.community,
            mobile: p.mobile,
            effect: p.impact,
            why_Imp: p.whyImp,
            party: p.politicalLeaning,
            ac_Name: locationName,
            village_Name: villageName,
        }));

        const db = await getDB();
        const net = await NetInfo.fetch();

        if (net.isConnected) {
            try {
                const res = await axios.post(
                    "http://apilmapping.pollfirst.in/api/TblS14/InsertOrUpdate",
                    payload
                );
                if (res.status === 200 && res.data.success) {
                    await saveS12Local(db, locId, villageName, locationName, payload);
                    await markS12AsSynced(db, locId);
                    Alert.alert("Success", "Data synced successfully.");
                    return true;
                } else {
                    await saveS12Local(db, locId, villageName, locationName, payload);
                    Alert.alert("Error", "Saved locally due to server error.");
                    return false;
                }
            } catch (e) {
                await saveS12Local(db, locId, villageName, locationName, payload);
                Alert.alert("Offline", "Saved locally. Sync later.");
                return false;
            }
        } else {
            await saveS12Local(db, locId, villageName, locationName, payload);
            Alert.alert("Offline", "Saved locally. Sync later.");
            return false;
        }
    };


    useEffect(() => {
        const syncUnsynced = async () => {
            const db = await getDB();
            const net = await NetInfo.fetch();
            if (!net.isConnected) return;

            const unsynced = await getUnsyncedS12Data(db);
            for (let item of unsynced) {
                try {
                    const payload = JSON.parse(item.data);
                    const res = await axios.post(
                        "http://apilmapping.pollfirst.in/api/TblS14/InsertOrUpdate",
                        payload
                    );
                    if (res.status === 200 && res.data.success) {
                        await markS12AsSynced(db, item.loc_ID);
                    }
                } catch (e) {
                    console.log("Sync failed for:", item.loc_ID);
                }
            }
        };

        const unsubscribe = NetInfo.addEventListener((state) => {
            if (state.isConnected) syncUnsynced();
        });

        return unsubscribe;
    }, []);


    const handleNext = async () => {
        const isSuccess = await handleUpdate();
        if (isSuccess) {
            navigation.navigate("S_13", {
                location: locationName,
                village: locId,
            });
        }
    };

    const openDropdown = (index, field) => {
        setDropdownIndex(index);
        setDropdownField(field);
        if (field === "gender") {
            setDropdownOptions(["Male", "Female"]);
        } else if (field === "politicalLeaning") {
            setDropdownOptions(["bjp", "bjd", "inc", "others"]);
        } else if (field === "impact") {
            setDropdownOptions(["high", "mid", "low"]);
        }
        setModalVisible(true);
    };

    const selectDropdownOption = (value) => {
        if (dropdownIndex !== null && dropdownField) {
            handleChange(dropdownIndex, dropdownField, value);
        }
        setModalVisible(false);
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Important Local People</Text>
            {people.map((person, index) => (
                <View key={index} style={styles.card}>
                    <Text style={styles.cardTitle}>Form {index + 1}</Text>
                    <View style={styles.inputGroup}>
                        <Text>1. Name</Text>
                        <TextInput
                            value={person.name}
                            style={styles.input}
                            onChangeText={(text) => handleChange(index, "name", text)}
                        />
                    </View>
                    <View style={styles.inputGroup}>
                        <Text>2. Community</Text>
                        <TextInput
                            value={person.community}
                            style={styles.input}
                            onChangeText={(text) => handleChange(index, "community", text)}
                        />
                    </View>
                    <View style={styles.inputGroup}>
                        <Text>3. Gender</Text>
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => openDropdown(index, "gender")}
                        >
                            <Text>{person.gender || "Select"}</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.inputGroup}>
                        <Text>4. Age</Text>
                        <TextInput
                            value={person.age}
                            style={styles.input}
                            onChangeText={(text) => handleChange(index, "age", text)}
                        />
                    </View>
                    <View style={styles.inputGroup}>
                        <Text>5. Mobile</Text>
                        <TextInput
                            value={person.mobile}
                            style={styles.input}
                            onChangeText={(text) => handleChange(index, "mobile", text)}
                        />
                    </View>
                    <View style={styles.inputGroup}>
                        <Text>6. Why Important?</Text>
                        <TextInput
                            value={person.whyImp}
                            style={styles.input}
                            onChangeText={(text) => handleChange(index, "whyImp", text)}
                        />
                    </View>
                    <View style={styles.inputGroup}>
                        <Text>7. Political Leaning</Text>
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => openDropdown(index, "politicalLeaning")}
                        >
                            <Text>{person.politicalLeaning || "Select"}</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.inputGroup}>
                        <Text>8. Impact</Text>
                        <TouchableOpacity
                            style={styles.dropdown}
                            onPress={() => openDropdown(index, "impact")}
                        >
                            <Text>{person.impact || "Select"}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ))}

            <View style={styles.btnRow}>
                <TouchableOpacity style={styles.btn} onPress={addMore}>
                    <Text style={styles.btnText}>Add More</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, { backgroundColor: 'gray' }]} onPress={() => navigation.goBack()}>
                    <Text style={styles.btnText}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, { backgroundColor: 'orange' }]} onPress={handleUpdate}>
                    <Text style={styles.btnText}>Update</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, { backgroundColor: 'blue' }]} onPress={handleNext}>
                    <Text style={styles.btnText}>Next</Text>
                </TouchableOpacity>
            </View>

            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                        {dropdownOptions.map((option, i) => (
                            <TouchableOpacity key={i} onPress={() => selectDropdownOption(option)}>
                                <Text style={styles.modalOption}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                            <Text style={styles.modalCancel}>Cancel</Text>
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
        backgroundColor: "#fff",
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
        color: "#1d4ed8",
        textAlign: "center"
    },
    card: {
        backgroundColor: "#f1f5f9",
        padding: 16,
        marginBottom: 16,
        borderRadius: 8,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 8,
        color: "#2563eb",
    },
    inputGroup: {
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 6,
        padding: 8,
        marginTop: 4,
        backgroundColor: "white",
    },
    dropdown: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 6,
        padding: 10,
        marginTop: 4,
        backgroundColor: "#fff",
    },
    btnRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 16,
        gap: 8,
        marginBottom: 26
    },
    btn: {
        padding: 10,
        borderRadius: 6,
        backgroundColor: 'green',
        flex: 1,
        alignItems: 'center',
        marginHorizontal: 4
    },
    btnText: {
        color: 'white',
        fontWeight: 'bold'
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
    },
    modalBox: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 10,
        width: "80%",
    },
    modalOption: {
        padding: 12,
        fontSize: 16,
        borderBottomWidth: 1,
        borderColor: "#ccc",
    },
    modalCancel: {
        textAlign: "center",
        color: "red",
        marginTop: 10,
        fontSize: 16,
    },
});

export default S_12;