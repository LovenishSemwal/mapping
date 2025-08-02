// import React, { useEffect, useState } from "react";
// import {
//     View,
//     Text,
//     StyleSheet,
//     ScrollView,
//     TouchableOpacity,
//     Alert,
//     ActivityIndicator,
//     Modal,
//     FlatList,
// } from "react-native";
// import axios from "axios";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import Sidebar from "./Sidebar";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// const Dashboard = () => {
//     const [locations, setLocations] = useState([]);
//     const [villages, setVillages] = useState([]);
//     const [selectedLocation, setSelectedLocation] = useState("");
//     const [selectedVillage, setSelectedVillage] = useState("");
//     const [tableCounts, setTableCounts] = useState({});
//     const [loading, setLoading] = useState(false);

//     const [sidebarVisible, setSidebarVisible] = useState(false);
//     const [locationModalVisible, setLocationModalVisible] = useState(false);
//     const [villageModalVisible, setVillageModalVisible] = useState(false);

//     const [userName, setUserName] = useState("");
//     const [mobileNo, setMobileNo] = useState("");


//     const route = useRoute();
//     const navigation = useNavigation();

//     const locIdFromRoute = route.params?.village || "";
//     const locationNameFromRoute = route.params?.location || "";

//     const tableNames = [
//         "tbl_S_0", "tbl_S_1", "tbl_S_2", "tbl_S_3", "tbl_S_3_1",
//         "tbl_S_4", "tbl_S_7", "tbl_S_8", "tbl_S_9", "tbl_S_10",
//         "tbl_S_12", "tbl_S_13", "tbl_S_14", "tbl_S_15", "tbl_S_16",
//         "tbl_S_17", "tbl_S_18", "tbl_S_19", "tbl_S_20", "tbl_S_21",
//         "tbl_S_22", "tbl_S_23",
//     ];

//     const customBoxNames = {
//         tbl_S_0: "Block & GP Name", tbl_S_1: "Q1", tbl_S_2: "Q2", tbl_S_3: "Q3", tbl_S_3_1: "Q4",
//         tbl_S_4: "Q5", tbl_S_7: "Q6", tbl_S_8: "Q7", tbl_S_9: "Q8", tbl_S_10: "Q9",
//         tbl_S_12: "Q10", tbl_S_13: "Q11", tbl_S_14: "Q12", tbl_S_15: "Q13", tbl_S_16: "Q14",
//         tbl_S_17: "Q15", tbl_S_18: "Q16", tbl_S_19: "Q17", tbl_S_20: "Q18", tbl_S_21: "Q19",
//         tbl_S_22: "Q20", tbl_S_23: "Q21",
//     };

//     const customPageRoutes = {
//         tbl_S_0: "S_0", tbl_S_1: "S_1", tbl_S_2: "S_2", tbl_S_3: "S_3", tbl_S_3_1: "S_4",
//         tbl_S_4: "S_5", tbl_S_7: "S_6", tbl_S_8: "S_7", tbl_S_9: "S_8", tbl_S_10: "S_9",
//         tbl_S_12: "S_10", tbl_S_13: "S_11", tbl_S_14: "S_12", tbl_S_15: "S_13", tbl_S_16: "S_14",
//         tbl_S_17: "S_15", tbl_S_18: "S_16", tbl_S_19: "S_17", tbl_S_20: "S_18", tbl_S_21: "S_19",
//         tbl_S_22: "S_20", tbl_S_23: "S_21",
//     };

//     useEffect(() => {
//         axios.get("http://apilmapping.pollfirst.in/api/TblLocation/acnames")
//             .then((res) => {
//                 setLocations(res.data);
//                 if (locationNameFromRoute && res.data.includes(locationNameFromRoute)) {
//                     setSelectedLocation(locationNameFromRoute);
//                 }
//             })
//             .catch(err => console.error(err));
//     }, [locationNameFromRoute]);

//     useEffect(() => {
//         if (selectedLocation) {
//             axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villages/${selectedLocation}`)
//                 .then((res) => {
//                     setVillages(res.data);
//                     const match = res.data.find(v => v.loC_ID === locIdFromRoute);
//                     if (match) setSelectedVillage(match.loC_ID);
//                 })
//                 .catch(err => console.error(err));
//         }
//     }, [selectedLocation]);

//     useEffect(() => {
//         const loadUserInfo = async () => {
//             const name = await AsyncStorage.getItem("userName");
//             const mobile = await AsyncStorage.getItem("mobileNo");
//             setUserName(name || "");
//             setMobileNo(mobile || "");
//         };
//         loadUserInfo();
//     }, []);


//     useEffect(() => {
//         const fetchCounts = async () => {
//             if (!selectedLocation || !selectedVillage) return;
//             setLoading(true);
//             const counts = {};
//             await Promise.all(tableNames.map(async (table) => {
//                 try {
//                     const res = await axios.post(
//                         "http://apilmapping.pollfirst.in/api/Home/GetCountByACAndLoc",
//                         {
//                             tableName: table,
//                             aC_Name: selectedLocation,
//                             loc_ID: selectedVillage,
//                         },
//                         { headers: { "Content-Type": "application/json" } }
//                     );
//                     counts[table] = res.data.numRows;
//                 } catch {
//                     counts[table] = 0;
//                 }
//             }));
//             setTableCounts(counts);
//             setLoading(false);
//         };
//         fetchCounts();
//     }, [selectedLocation, selectedVillage]);

//     const handleLocationChange = (value) => {
//         setSelectedLocation(value);
//         setSelectedVillage("");
//         setLocationModalVisible(false);
//     };

//     const handleVillageChange = (value) => {
//         setSelectedVillage(value);
//         setVillageModalVisible(false);
//     };

//     const handleBoxClick = (tableName) => {
//         if (!selectedLocation || !selectedVillage) {
//             Alert.alert("Please select both Location and Village");
//             return;
//         }

//         const routeName = customPageRoutes[tableName] || tableName.replace("tbl_", "");

//         // ✅ navigate directly to the screen like "S_0"
//         navigation.navigate(routeName, {
//             location: selectedLocation,
//             village: selectedVillage,
//         });
//     };


//     return (
//         <View style={{ flex: 1 }}>
//             <Sidebar
//                 visible={sidebarVisible}
//                 onClose={() => setSidebarVisible(false)}
//                 userName={userName}
//                 mobileNo={mobileNo}
//             />


//             <ScrollView contentContainerStyle={styles.container}>
//                 <View style={styles.topBar}>
//                     <TouchableOpacity onPress={() => setSidebarVisible(true)}>
//                         <Text style={styles.hamburger}>☰</Text>
//                     </TouchableOpacity>
//                 </View>
//                 <Text style={styles.header}>Welcome to your Dashboard</Text>

//                 <TouchableOpacity style={styles.dropdown} onPress={() => setLocationModalVisible(true)}>
//                     <Text style={styles.dropdownText}>
//                         {selectedLocation || "Select Location"}
//                     </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={styles.dropdown}
//                     onPress={() => setVillageModalVisible(true)}
//                     disabled={!selectedLocation}
//                 >
//                     <Text style={styles.dropdownText}>
//                         {selectedVillage
//                             ? villages.find(v => v.loC_ID === selectedVillage)?.village_Name
//                             : "Select Village"}
//                     </Text>
//                 </TouchableOpacity>

//                 {loading && <ActivityIndicator size="large" color="blue" />}

//                 <View style={styles.grid}>
//                     {tableNames.map((table) => {
//                         const count = tableCounts[table] || 0;
//                         const bgColor = count > 0 ? "#dc2626" : "#16a34a";
//                         return (
//                             <TouchableOpacity
//                                 key={table}
//                                 style={[styles.box, { backgroundColor: bgColor }]}
//                                 onPress={() => handleBoxClick(table)}
//                             >
//                                 <Text style={styles.boxTitle}>{customBoxNames[table]}</Text>
//                                 <Text style={styles.boxCount}>{count}</Text>
//                             </TouchableOpacity>
//                         );
//                     })}
//                 </View>

//                 {/* Location Modal */}
//                 <Modal visible={locationModalVisible} animationType="slide" transparent>
//                     <View style={styles.modalOverlay}>
//                         <View style={styles.modal}>
//                             <FlatList
//                                 data={locations}
//                                 keyExtractor={(item, index) => index.toString()}
//                                 renderItem={({ item }) => (
//                                     <TouchableOpacity onPress={() => handleLocationChange(item)}>
//                                         <Text style={styles.modalItem}>{item}</Text>
//                                     </TouchableOpacity>
//                                 )}
//                             />
//                             <TouchableOpacity onPress={() => setLocationModalVisible(false)}>
//                                 <Text style={styles.closeText}>Close</Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </Modal>

//                 {/* Village Modal */}
//                 <Modal visible={villageModalVisible} animationType="slide" transparent>
//                     <View style={styles.modalOverlay}>
//                         <View style={styles.modal}>
//                             <FlatList
//                                 data={villages}
//                                 keyExtractor={(item, index) => index.toString()}
//                                 renderItem={({ item }) => (
//                                     <TouchableOpacity onPress={() => handleVillageChange(item.loC_ID)}>
//                                         <Text style={styles.modalItem}>{item.village_Name}</Text>
//                                     </TouchableOpacity>
//                                 )}
//                             />
//                             <TouchableOpacity onPress={() => setVillageModalVisible(false)}>
//                                 <Text style={styles.closeText}>Close</Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </Modal>
//             </ScrollView>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         padding: 16,
//         alignItems: "center"
//     },
//     topBar: {
//         width: "100%",
//         paddingTop: 10,
//         alignItems: "flex-start",
//     },
//     hamburger: {
//         fontSize: 28,
//         color: "#1d4ed8",
//     },
//     header: {
//         fontSize: 24,
//         fontWeight: "bold",
//         color: "#1d4ed8",
//         marginBottom: 26,
//         textAlign: "center",
//         width: "100%",
//     },
//     dropdown: {
//         borderWidth: 1,
//         borderColor: "gray",
//         borderRadius: 8,
//         padding: 10,
//         width: "100%",
//         marginBottom: 12,
//     },
//     dropdownText: {
//         fontSize: 16,
//         color: "#374151"
//     },
//     grid: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         justifyContent: "center",
//         marginTop: 16,
//     },
//     box: {
//         width: 90,
//         height: 90,
//         margin: 5,
//         borderRadius: 8,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 4,
//     },
//     boxTitle: {
//         fontSize: 12,
//         color: "white",
//         textAlign: "center"
//     },
//     boxCount: {
//         fontSize: 18,
//         fontWeight: "bold",
//         color: "white"
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "#000000aa",
//         justifyContent: "center",
//         paddingHorizontal: 20,
//     },
//     modal: {
//         backgroundColor: "white",
//         borderRadius: 10,
//         padding: 16,
//         maxHeight: "70%",
//     },
//     modalItem: {
//         padding: 10,
//         fontSize: 16,
//         borderBottomWidth: 1,
//         borderColor: "#ccc",
//     },
//     closeText: {
//         textAlign: "center",
//         padding: 10,
//         fontSize: 16,
//         color: "red",
//         marginTop: 10,
//     },
// });

// export default Dashboard;



import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
    Modal,
    FlatList,
} from "react-native";
import axios from "axios";
import NetInfo from "@react-native-community/netinfo";
import { useNavigation, useRoute } from "@react-navigation/native";
import Sidebar from "./Sidebar";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    getDB,
    createDashboardTables,
    insertLocations,
    insertVillages,
    insertTableCounts,
    getLocationsFromDB,
    getVillagesFromDB,
    getCountsFromDB,
} from "../utils/Sqlite"; // adjust path if needed

const Dashboard = () => {
    const [locations, setLocations] = useState([]);
    const [villages, setVillages] = useState([]);
    const [selectedLocation, setSelectedLocation] = useState("");
    const [selectedVillage, setSelectedVillage] = useState("");
    const [tableCounts, setTableCounts] = useState({});
    const [loading, setLoading] = useState(false);

    const [sidebarVisible, setSidebarVisible] = useState(false);
    const [locationModalVisible, setLocationModalVisible] = useState(false);
    const [villageModalVisible, setVillageModalVisible] = useState(false);

    const [userName, setUserName] = useState("");
    const [mobileNo, setMobileNo] = useState("");

    const route = useRoute();
    const navigation = useNavigation();

    const locIdFromRoute = route.params?.village || "";
    const locationNameFromRoute = route.params?.location || "";

    const tableNames = [
        "tbl_S_0", "tbl_S_1", "tbl_S_2", "tbl_S_3", "tbl_S_3_1",
        "tbl_S_4", "tbl_S_7", "tbl_S_8", "tbl_S_9", "tbl_S_10",
        "tbl_S_12", "tbl_S_13", "tbl_S_14", "tbl_S_15", "tbl_S_16",
        "tbl_S_17", "tbl_S_18", "tbl_S_19", "tbl_S_20", "tbl_S_21",
        "tbl_S_22", "tbl_S_23",
    ];

    const customBoxNames = {
        tbl_S_0: "Block & GP Name", tbl_S_1: "Q1", tbl_S_2: "Q2", tbl_S_3: "Q3", tbl_S_3_1: "Q4",
        tbl_S_4: "Q5", tbl_S_7: "Q6", tbl_S_8: "Q7", tbl_S_9: "Q8", tbl_S_10: "Q9",
        tbl_S_12: "Q10", tbl_S_13: "Q11", tbl_S_14: "Q12", tbl_S_15: "Q13", tbl_S_16: "Q14",
        tbl_S_17: "Q15", tbl_S_18: "Q16", tbl_S_19: "Q17", tbl_S_20: "Q18", tbl_S_21: "Q19",
        tbl_S_22: "Q20", tbl_S_23: "Q21",
    };

    const customPageRoutes = {
        tbl_S_0: "S_0", tbl_S_1: "S_1", tbl_S_2: "S_2", tbl_S_3: "S_3", tbl_S_3_1: "S_4",
        tbl_S_4: "S_5", tbl_S_7: "S_6", tbl_S_8: "S_7", tbl_S_9: "S_8", tbl_S_10: "S_9",
        tbl_S_12: "S_10", tbl_S_13: "S_11", tbl_S_14: "S_12", tbl_S_15: "S_13", tbl_S_16: "S_14",
        tbl_S_17: "S_15", tbl_S_18: "S_16", tbl_S_19: "S_17", tbl_S_20: "S_18", tbl_S_21: "S_19",
        tbl_S_22: "S_20", tbl_S_23: "S_21",
    };

    useEffect(() => {
        const setup = async () => {
            const db = await getDB();
            await createDashboardTables(db);
            NetInfo.addEventListener(async (state) => {
                if (state.isConnected) {
                    await fetchLocationsAndSave();
                    if (selectedLocation) await fetchVillagesAndSave(selectedLocation);
                    if (selectedLocation && selectedVillage)
                        await fetchCountsAndSave(selectedLocation, selectedVillage);
                }
            });
        };
        setup();
    }, []);

    useEffect(() => {
        const fetchAndSetLocations = async () => {
            const db = await getDB();
            const net = await NetInfo.fetch();
            if (net.isConnected) {
                await fetchLocationsAndSave();
            } else {
                const locs = await getLocationsFromDB(db);
                setLocations(locs);
            }
        };
        fetchAndSetLocations();
    }, [locationNameFromRoute]);

    useEffect(() => {
        const fetchAndSetVillages = async () => {
            if (!selectedLocation) return;
            const db = await getDB();
            const net = await NetInfo.fetch();
            if (net.isConnected) {
                // await fetchVillagesAndSave(selectedLocation);
                await fetchVillagesAndSave(selectedLocation.trim().toLowerCase());

            } else {
                const vills = await getVillagesFromDB(db, selectedLocation);
                setVillages(vills);
            }
        };
        fetchAndSetVillages();
    }, [selectedLocation]);

    useEffect(() => {
        const fetchAndSetCounts = async () => {
            if (!selectedLocation || !selectedVillage) return;
            const db = await getDB();
            const net = await NetInfo.fetch();
            if (net.isConnected) {
                await fetchCountsAndSave(selectedLocation, selectedVillage);
            } else {
                const localCounts = await getCountsFromDB(db, selectedLocation, selectedVillage);
                setTableCounts(localCounts);
            }
        };
        fetchAndSetCounts();
    }, [selectedLocation, selectedVillage]);

    const fetchLocationsAndSave = async () => {
        const res = await axios.get("http://apilmapping.pollfirst.in/api/TblLocation/acnames");
        setLocations(res.data);
        const db = await getDB();
        // await insertLocations(db, res.data);
        await insertLocations(db, res.data.map(loc => loc.trim().toLowerCase()));

    };

    const fetchVillagesAndSave = async (location) => {
        const res = await axios.get(`http://apilmapping.pollfirst.in/api/TblLocation/villages/${location}`);
        setVillages(res.data);
        const db = await getDB();
        // await insertVillages(db, location, res.data);
        await insertVillages(db, location.trim().toLowerCase(), res.data);
    };

    const fetchCountsAndSave = async (location, villageId) => {
        setLoading(true);
        const counts = {};
        await Promise.all(tableNames.map(async (table) => {
            try {
                const res = await axios.post(
                    "http://apilmapping.pollfirst.in/api/Home/GetCountByACAndLoc",
                    {
                        tableName: table,
                        aC_Name: location,
                        loc_ID: villageId,
                    }
                );
                counts[table] = res.data.numRows;
            } catch {
                counts[table] = 0;
            }
        }));
        setTableCounts(counts);
        const db = await getDB();
        // await insertTableCounts(db, location, villageId, counts);
        await insertTableCounts(db, location.trim().toLowerCase(), villageId, counts);

        setLoading(false);
    };

    useEffect(() => {
        const loadUserInfo = async () => {
            const name = await AsyncStorage.getItem("userName");
            const mobile = await AsyncStorage.getItem("mobileNo");
            setUserName(name || "");
            setMobileNo(mobile || "");
        };
        loadUserInfo();
    }, []);

    // const handleLocationChange = (value) => {
    //     setSelectedLocation(value);
    //     setSelectedVillage("");
    //     setLocationModalVisible(false);
    // };
    const handleLocationChange = (value) => {
        setSelectedLocation(value.trim().toLowerCase());  //  Normalize here
        setSelectedVillage("");
        setLocationModalVisible(false);
    };


    const handleVillageChange = (value) => {
        setSelectedVillage(value);
        setVillageModalVisible(false);
    };

    const handleBoxClick = (tableName) => {
        if (!selectedLocation || !selectedVillage) {
            Alert.alert("Please select both Location and Village");
            return;
        }
        const routeName = customPageRoutes[tableName] || tableName.replace("tbl_", "");
        navigation.navigate(routeName, {
            location: selectedLocation,
            village: selectedVillage,
        });
    };

    return (
        <View style={{ flex: 1 }}>
            <Sidebar
                visible={sidebarVisible}
                onClose={() => setSidebarVisible(false)}
                userName={userName}
                mobileNo={mobileNo}
            />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.topBar}>
                    <TouchableOpacity onPress={() => setSidebarVisible(true)}>
                        <Text style={styles.hamburger}>☰</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.header}>Welcome to your Dashboard</Text>

                <TouchableOpacity style={styles.dropdown} onPress={() => setLocationModalVisible(true)}>
                    <Text style={styles.dropdownText}>
                        {selectedLocation || "Select Location"}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.dropdown}
                    onPress={() => setVillageModalVisible(true)}
                    disabled={!selectedLocation}
                >
                    <Text style={styles.dropdownText}>
                        {selectedVillage
                            ? villages.find(v => v.loC_ID === selectedVillage)?.village_Name
                            : "Select Village"}
                    </Text>
                </TouchableOpacity>

                {loading && <ActivityIndicator size="large" color="blue" />}

                <View style={styles.grid}>
                    {tableNames.map((table) => {
                        const count = tableCounts[table] || 0;
                        const bgColor = count > 0 ? "#dc2626" : "#16a34a";
                        return (
                            <TouchableOpacity
                                key={table}
                                style={[styles.box, { backgroundColor: bgColor }]}
                                onPress={() => handleBoxClick(table)}
                            >
                                <Text style={styles.boxTitle}>{customBoxNames[table]}</Text>
                                <Text style={styles.boxCount}>{count}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Modals unchanged */}
                <Modal visible={locationModalVisible} animationType="slide" transparent>
                    <View style={styles.modalOverlay}>
                        <View style={styles.modal}>
                            <FlatList
                                data={locations}
                                keyExtractor={(item, index) => index.toString()}
                                renderItem={({ item }) => (
                                    <TouchableOpacity onPress={() => handleLocationChange(item)}>
                                        <Text style={styles.modalItem}>{item}</Text>
                                    </TouchableOpacity>
                                )}
                            />
                            <TouchableOpacity onPress={() => setLocationModalVisible(false)}>
                                <Text style={styles.closeText}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>

                <Modal visible={villageModalVisible} animationType="slide" transparent>
                    <View style={styles.modalOverlay}>
                        <View style={styles.modal}>
                            <FlatList
                                data={villages}
                                keyExtractor={(item, index) => index.toString()}
                                renderItem={({ item }) => (
                                    <TouchableOpacity onPress={() => handleVillageChange(item.loC_ID)}>
                                        <Text style={styles.modalItem}>{item.village_Name}</Text>
                                    </TouchableOpacity>
                                )}
                            />
                            <TouchableOpacity onPress={() => setVillageModalVisible(false)}>
                                <Text style={styles.closeText}>Close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { padding: 16, alignItems: "center" },
    topBar: { width: "100%", paddingTop: 10, alignItems: "flex-start" },
    hamburger: { fontSize: 28, color: "#1d4ed8" },
    header: { fontSize: 24, fontWeight: "bold", color: "#1d4ed8", marginBottom: 26 },
    dropdown: { borderWidth: 1, borderColor: "gray", borderRadius: 8, padding: 10, width: "100%", marginBottom: 12 },
    dropdownText: { fontSize: 16, color: "#374151" },
    grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", marginTop: 16 },
    box: { width: 90, height: 90, margin: 5, borderRadius: 8, justifyContent: "center", alignItems: "center", padding: 4 },
    boxTitle: { fontSize: 12, color: "white", textAlign: "center" },
    boxCount: { fontSize: 18, fontWeight: "bold", color: "white" },
    modalOverlay: { flex: 1, backgroundColor: "#000000aa", justifyContent: "center", paddingHorizontal: 20 },
    modal: { backgroundColor: "white", borderRadius: 10, padding: 16, maxHeight: "70%" },
    modalItem: { padding: 10, fontSize: 16, borderBottomWidth: 1, borderColor: "#ccc" },
    closeText: { textAlign: "center", padding: 10, fontSize: 16, color: "red", marginTop: 10 },
});

export default Dashboard;
