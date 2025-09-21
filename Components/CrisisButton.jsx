import React from 'react';
import { StyleSheet, Text, TouchableOpacity, Linking } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const CrisisButton = () => {
    // This function will handle opening the helpline number
    // You can also add logic to navigate to a crisis page
    const handlePress = () => {
        // Replace with the actual national or local helpline number
        Linking.openURL('tel:1-800-273-8255');
    };

    return (
        <TouchableOpacity
            style={styles.crisisButton}
            onPress={handlePress}
        >
            <Icon name="phone-in-talk" size={24} color="#E74C3C" />
            <Text style={styles.crisisButtonText}>Need urgent help? Talk to someone now.</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    crisisButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1E1E1E', // Darker background to match the theme
        borderRadius: 15,
        paddingVertical: 18,
        paddingHorizontal: 20,
        marginHorizontal: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
        borderWidth: 1, // Add a subtle border
        borderColor: '#E74C3C', // Use the urgent color for the border
    },
    crisisButtonText: {
        marginLeft: 10,
        color: '#E74C3C', // Change text color to the urgent color
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

export default CrisisButton;