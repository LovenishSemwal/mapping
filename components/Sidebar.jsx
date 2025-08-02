
import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';


const Sidebar = ({ visible, onClose, userName, mobileNo }) => {
    const navigation = useNavigation();

    const handleLogout = () => {
        // You can clear AsyncStorage here if needed
        onClose();
        navigation.navigate('Login'); // Replace with your login screen route
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.sidebar}>
                    <Text style={styles.title}>📊 Dashboard</Text>

                    <Text style={styles.userText}>👤 {userName}</Text>
                    <Text style={styles.userText}>📱 {mobileNo}</Text>

                    <TouchableOpacity
                        style={styles.link}
                        onPress={() => {
                            onClose();
                            navigation.navigate('Dashboard');
                        }}
                    >
                        <Text style={styles.linkText}>🏠 Home</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={handleLogout}
                    >
                        <Text style={styles.logoutText}>🚪 Logout</Text>
                    </TouchableOpacity>



                    <TouchableOpacity
                        onPress={onClose}
                        style={styles.closeButton}
                    >
                        <Text style={styles.closeButtonText}>❌ Close</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default Sidebar;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: '#00000088',
        flexDirection: 'row',
    },
    logoutButton: {
        backgroundColor: '#dc2626', // red
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 5, // for Android
    },
    logoutText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },

    sidebar: {
        width: '70%',
        backgroundColor: '#6d28d9',
        padding: 20,
        paddingTop: 60,
    },
    title: {
        color: 'white',
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    userText: {
        color: 'white',
        fontSize: 16,
        marginBottom: 10,
    },
    link: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        gap: 10,
    },
    linkText: {
        color: 'white',
        fontSize: 18,
    },

    closeButton: {
    backgroundColor: '#1f2937', // dark gray
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
},
closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
},
});
