import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    Alert,
    TouchableOpacity,
    StatusBar,
    Image, // Import the Image component
    ActivityIndicator, // For loading state
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- Color Palette ---
const Colors = {
    background: '#121212',
    textPrimary: '#F0F0F0',
    textSecondary: '#A0A0A0',
    cardBackground: 'rgba(255, 255, 255, 0.08)', // Translucent white for glass effect
    accent: '#A45DFF', // A more vibrant, soft purple for a modern feel
    rating: '#FFD700', // Gold for rating stars
    border: 'rgba(255, 255, 255, 0.2)', // Light border for the frosted effect
};

// --- Doctor Data (with image URLs) ---
// In a real application, this would come from an API.
const doctorsData = [
    {
        id: '1',
        name: 'Dr. Emily Carter',
        specialty: 'General Physician',
        experience: '10 years of experience',
        rating: 4.8,
        imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '2',
        name: 'Dr. John Davis',
        specialty: 'Pediatrician',
        experience: '8 years of experience',
        rating: 4.5,
        imageUrl: 'https://images.unsplash.com/photo-1576765607926-10610fb5bcff?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '3',
        name: 'Dr. Sarah Rodriguez',
        specialty: 'Dermatologist',
        experience: '12 years of experience',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '4',
        name: 'Dr. Michael Chen',
        specialty: 'Cardiologist',
        experience: '15 years of experience',
        rating: 4.7,
        imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '5',
        name: 'Dr. Alice Williams',
        specialty: 'Orthopedic Surgeon',
        experience: '9 years of experience',
        rating: 4.6,
        imageUrl: 'https://images.unsplash.com/photo-1588776814546-cbb4d03c519f?auto=format&fit=crop&w=800&q=80',
    },
    // --- Mental Care Doctors ---
    {
        id: '6',
        name: 'Dr. Liam Miller',
        specialty: 'Psychiatrist',
        experience: '11 years of experience',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1550831107-bbe51d8e7494?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '7',
        name: 'Dr. Olivia Wilson',
        specialty: 'Clinical Psychologist',
        experience: '7 years of experience',
        rating: 4.7,
        imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '8',
        name: 'Dr. Noah Brown',
        specialty: 'Therapist (CBT Specialist)',
        experience: '9 years of experience',
        rating: 4.6,
        imageUrl: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '9',
        name: 'Dr. Ava Johnson',
        specialty: 'Child Psychologist',
        experience: '6 years of experience',
        rating: 4.8,
        imageUrl: 'https://images.unsplash.com/photo-1550831107-5f7cc9bcf2f8?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '10',
        name: 'Dr. Ethan Green',
        specialty: 'Counseling Psychologist',
        experience: '14 years of experience',
        rating: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1607746882048-fd8b9f7f577e?auto=format&fit=crop&w=800&q=80',
    },
];

// --- DoctorCard Component ---
const DoctorCard = ({ doctor, onConsultPress }) => {
    return (
        <View style={cardStyles.card}>
            {/* Doctor Image */}
            <Image source={{ uri: doctor.imageUrl }} style={cardStyles.doctorImage} />

            <View style={cardStyles.infoContainer}>
                <Text style={cardStyles.name}>{doctor.name}</Text>
                <Text style={cardStyles.specialty}>{doctor.specialty}</Text>
                <Text style={cardStyles.details}>{doctor.experience}</Text>
                <Text style={cardStyles.rating}>
                    <Text style={{ color: Colors.rating }}>★</Text> {doctor.rating}
                </Text>
            </View>
            <TouchableOpacity
                style={cardStyles.button}
                onPress={() => onConsultPress(doctor)}
            >
                <Text style={cardStyles.buttonText}>Consult</Text>
            </TouchableOpacity>
        </View>
    );
};

const cardStyles = StyleSheet.create({
    card: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        padding: 15, // Slightly reduced padding to accommodate image
        marginVertical: 10,
        marginHorizontal: 20,
        flexDirection: 'row', // Align items horizontally
        alignItems: 'center', // Vertically center items
    },
    doctorImage: {
        width: 70, // Size of the image
        height: 70, // Size of the image
        borderRadius: 35, // Half of width/height for a perfect circle
        marginRight: 15, // Space between image and text
        borderWidth: 2,
        borderColor: Colors.accent, // A border to highlight the image
    },
    infoContainer: {
        flex: 1,
        paddingRight: 10, // Adjust padding as image is now on the left
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    specialty: {
        fontSize: 14,
        color: Colors.accent,
        marginTop: 4,
        fontWeight: '600',
    },
    details: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 6,
    },
    rating: {
        fontSize: 14,
        color: Colors.textPrimary,
        marginTop: 4,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: Colors.accent,
        borderRadius: 25,
        paddingVertical: 12,
        paddingHorizontal: 20,
        shadowColor: Colors.accent,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 5,
        marginLeft: 10, // Space between info and button
    },
    buttonText: {
        color: Colors.textPrimary,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

// --- ConsultAnonymous Main Component ---
const ConsultAnonymous = ({ navigation }) => {
    const [doctors, setDoctors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate API call
        const fetchDoctors = async () => {
            // In a real app, you would use fetch or axios here:
            // const response = await fetch('YOUR_API_ENDPOINT/doctors');
            // const data = await response.json();
            
            // For now, using hardcoded data with a delay
            setTimeout(() => {
                setDoctors(doctorsData); // Using the data from above
                setIsLoading(false);
            }, 1500); // Simulate network delay
        };

        fetchDoctors();
    }, []);


    const handleConsultPress = (doctor) => {
        Alert.alert(
            'Consultation Request',
            `You have chosen to consult with ${doctor.name}. Proceed anonymously?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Proceed',
                    onPress: () => {
                        // Assuming "AnonymousDetailsForm" is a valid screen in your navigator
                        navigation.navigate("AnonymousDetailsForm", { selectedDoctor: doctor });
                        console.log(`Navigating to AnonymousDetailsForm for ${doctor.name}`);
                    },
                },
            ]
        );
    };

    const renderDoctorItem = ({ item }) => (
        <DoctorCard doctor={item} onConsultPress={handleConsultPress} />
    );

    return (
        <SafeAreaView style={mainStyles.container}>
            <StatusBar barStyle="light-content" />
            <Text style={mainStyles.title}>Find a Specialist</Text>
            {isLoading ? (
                <View style={mainStyles.loadingContainer}>
                    <ActivityIndicator size="large" color={Colors.accent} />
                    <Text style={mainStyles.loadingText}>Loading Doctors...</Text>
                </View>
            ) : (
                <FlatList
                    data={doctors}
                    renderItem={renderDoctorItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={mainStyles.listContainer}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
};

const mainStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
        color: Colors.textPrimary, // Use Colors.textPrimary for consistency
        textShadowColor: 'rgba(0, 0, 0, 0.4)',
        textShadowOffset: { width: 1, height: 2 },
        textShadowRadius: 3,
        marginTop: 20,
    },
    listContainer: {
        paddingBottom: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: Colors.textSecondary,
    },
});

export default ConsultAnonymous;