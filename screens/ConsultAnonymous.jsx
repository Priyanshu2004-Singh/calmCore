import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    FlatList,
    Alert,
    TouchableOpacity,
    StatusBar,
    Image,
    ActivityIndicator,
    ScrollView,
    TextInput,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

// --- Enhanced Color Palette ---
const Colors = {
    background: '#121212',
    surface: '#1E1E1E',
    textPrimary: '#ECF0F1',
    textSecondary: '#BDC3C7',
    cardBackground: '#2C2C2C',
    accent: '#74B9FF',
    accentDark: '#0984e3',
    rating: '#F39C12',
    success: '#00B894',
    warning: '#FDCB6E',
    border: '#444444',
    searchBackground: '#2b2b2b',
    gradientStart: '#121212',
    gradientEnd: '#1E1E1E',
};

// --- Enhanced Doctor Data ---
const doctorsData = [
    {
        id: '1',
        name: 'Dr. Emily Carter',
        specialty: 'General Physician',
        experience: '10 years of experience',
        rating: 4.8,
        availability: 'Available Now',
        consultationFee: 'Free Consultation',
        languages: ['English', 'Spanish'],
        isOnline: true,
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
        availability: 'Available Now',
        consultationFee: 'Free Consultation',
        languages: ['English', 'Hindi'],
        isOnline: true,
        isMentalHealth: true,
        imageUrl: 'https://images.unsplash.com/photo-1550831107-bbe51d8e7494?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '7',
        name: 'Dr. Olivia Wilson',
        specialty: 'Clinical Psychologist',
        experience: '7 years of experience',
        rating: 4.7,
        availability: 'Available in 2 hours',
        consultationFee: 'Free Consultation',
        languages: ['English', 'French'],
        isOnline: true,
        isMentalHealth: true,
        imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '8',
        name: 'Dr. Noah Brown',
        specialty: 'Therapist (CBT Specialist)',
        experience: '9 years of experience',
        rating: 4.6,
        availability: 'Available Now',
        consultationFee: 'Free Consultation',
        languages: ['English'],
        isOnline: true,
        isMentalHealth: true,
        imageUrl: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '9',
        name: 'Dr. Ava Johnson',
        specialty: 'Child Psychologist',
        experience: '6 years of experience',
        rating: 4.8,
        availability: 'Available Tomorrow',
        consultationFee: 'Free Consultation',
        languages: ['English', 'Spanish'],
        isOnline: false,
        isMentalHealth: true,
        imageUrl: 'https://images.unsplash.com/photo-1550831107-5f7cc9bcf2f8?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '10',
        name: 'Dr. Ethan Green',
        specialty: 'Counseling Psychologist',
        experience: '14 years of experience',
        rating: 4.9,
        availability: 'Available Now',
        consultationFee: 'Free Consultation',
        languages: ['English', 'Hindi', 'Spanish'],
        isOnline: true,
        isMentalHealth: true,
        imageUrl: 'https://images.unsplash.com/photo-1607746882048-fd8b9f7f577e?auto=format&fit=crop&w=800&q=80',
    },
];

// --- Enhanced DoctorCard Component ---
const DoctorCard = ({ doctor, onConsultPress }) => {
    return (
        <TouchableOpacity 
            style={cardStyles.card}
            activeOpacity={0.7}
            onPress={() => onConsultPress(doctor)}
        >
            <LinearGradient
                colors={[Colors.cardBackground, Colors.surface]}
                style={cardStyles.gradientBackground}
            >
                {/* Header Section */}
                <View style={cardStyles.header}>
                    <View style={cardStyles.imageContainer}>
                        <Image source={{ uri: doctor.imageUrl }} style={cardStyles.doctorImage} />
                        {doctor.isOnline && (
                            <View style={cardStyles.onlineIndicator}>
                                <View style={cardStyles.onlineDot} />
                            </View>
                        )}
                    </View>
                    
                    <View style={cardStyles.headerInfo}>
                        <Text style={cardStyles.name} numberOfLines={1}>{doctor.name}</Text>
                        <View style={cardStyles.specialtyContainer}>
                            <Icon 
                                name={doctor.isMentalHealth ? "brain" : "stethoscope"} 
                                size={14} 
                                color={Colors.accent} 
                            />
                            <Text style={cardStyles.specialty}>{doctor.specialty}</Text>
                        </View>
                        <View style={cardStyles.ratingContainer}>
                            <Icon name="star" size={14} color={Colors.rating} />
                            <Text style={cardStyles.rating}>{doctor.rating}</Text>
                            <Text style={cardStyles.experience}>• {doctor.experience}</Text>
                        </View>
                    </View>
                </View>

                {/* Details Section */}
                <View style={cardStyles.detailsSection}>
                    <View style={cardStyles.detailRow}>
                        <Icon name="clock-outline" size={16} color={Colors.success} />
                        <Text style={cardStyles.availability}>{doctor.availability}</Text>
                    </View>
                    
                    <View style={cardStyles.detailRow}>
                        <Icon name="currency-usd" size={16} color={Colors.warning} />
                        <Text style={cardStyles.fee}>{doctor.consultationFee}</Text>
                    </View>

                    {doctor.languages && (
                        <View style={cardStyles.languageContainer}>
                            <Icon name="translate" size={14} color={Colors.textSecondary} />
                            <Text style={cardStyles.languages}>
                                {doctor.languages.join(', ')}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Action Button */}
                <TouchableOpacity
                    style={cardStyles.consultButton}
                    onPress={() => onConsultPress(doctor)}
                >
                    <LinearGradient
                        colors={[Colors.accent, Colors.accentDark]}
                        style={cardStyles.consultButtonGradient}
                    >
                        <Icon name="video" size={18} color={Colors.textPrimary} />
                        <Text style={cardStyles.consultButtonText}>Start Consultation</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Mental Health Badge */}
                {doctor.isMentalHealth && (
                    <View style={cardStyles.mentalHealthBadge}>
                        <Icon name="heart" size={12} color={Colors.textPrimary} />
                        <Text style={cardStyles.badgeText}>Mental Health</Text>
                    </View>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

const cardStyles = StyleSheet.create({
    card: {
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 20,
        overflow: 'hidden',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    gradientBackground: {
        padding: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    imageContainer: {
        position: 'relative',
        marginRight: 12,
    },
    doctorImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: Colors.accent,
    },
    onlineIndicator: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        backgroundColor: Colors.textPrimary,
        borderRadius: 8,
        padding: 2,
    },
    onlineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.success,
    },
    headerInfo: {
        flex: 1,
        paddingTop: 2,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    specialtyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    specialty: {
        fontSize: 14,
        color: Colors.accent,
        fontWeight: '600',
        marginLeft: 6,
        flex: 1,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        fontSize: 14,
        color: Colors.rating,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    experience: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginLeft: 8,
    },
    detailsSection: {
        marginBottom: 16,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    availability: {
        fontSize: 13,
        color: Colors.success,
        fontWeight: '600',
        marginLeft: 8,
    },
    fee: {
        fontSize: 13,
        color: Colors.warning,
        fontWeight: '600',
        marginLeft: 8,
    },
    languageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    languages: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginLeft: 6,
        fontStyle: 'italic',
    },
    consultButton: {
        borderRadius: 12,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: Colors.accent,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    consultButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
    },
    consultButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginLeft: 8,
    },
    mentalHealthBadge: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: 'rgba(116, 185, 255, 0.2)',
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.accent,
    },
    badgeText: {
        fontSize: 10,
        color: Colors.accent,
        fontWeight: '600',
        marginLeft: 4,
    },
});

// --- ConsultAnonymous Main Component ---
const ConsultAnonymous = ({ navigation }) => {
    const [doctors, setDoctors] = useState([]);
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('all');

    useEffect(() => {
        // Simulate API call
        const fetchDoctors = async () => {
            try {
                // Simulate network delay
                setTimeout(() => {
                    setDoctors(doctorsData);
                    setFilteredDoctors(doctorsData);
                    setIsLoading(false);
                }, 1500);
            } catch (error) {
                console.error('Error fetching doctors:', error);
                setIsLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    // Filter and search functionality
    useEffect(() => {
        let filtered = doctors;

        // Apply search filter
        if (searchQuery.trim()) {
            filtered = filtered.filter(doctor =>
                doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Apply category filter
        if (selectedFilter === 'mental-health') {
            filtered = filtered.filter(doctor => doctor.isMentalHealth);
        } else if (selectedFilter === 'available') {
            filtered = filtered.filter(doctor => doctor.isOnline);
        }

        setFilteredDoctors(filtered);
    }, [doctors, searchQuery, selectedFilter]);


    const handleConsultPress = (doctor) => {
        Alert.alert(
            '🔒 Anonymous Consultation',
            `You're about to start an anonymous consultation with ${doctor.name}.\n\n✅ Your identity remains protected\n✅ ${doctor.consultationFee}\n✅ ${doctor.availability}`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Continue Anonymously',
                    onPress: () => {
                        navigation.navigate("AnonymousDetailsForm", { 
                            selectedDoctor: doctor 
                        });
                    },
                    style: 'default'
                },
            ]
        );
    };

    const filterOptions = [
        { id: 'all', name: 'All Doctors', icon: 'doctor' },
        { id: 'mental-health', name: 'Mental Health', icon: 'brain' },
        { id: 'available', name: 'Available Now', icon: 'clock-check' },
    ];

    const renderDoctorItem = ({ item }) => (
        <DoctorCard doctor={item} onConsultPress={handleConsultPress} />
    );

    const renderHeader = () => (
        <View style={mainStyles.headerContainer}>
            <LinearGradient
                colors={[Colors.gradientStart, Colors.gradientEnd]}
                style={mainStyles.headerGradient}
            >
                <View style={mainStyles.titleContainer}>
                    <Icon name="stethoscope" size={28} color={Colors.accent} />
                    <Text style={mainStyles.title}>Find Your Specialist</Text>
                </View>
                <Text style={mainStyles.subtitle}>
                    Anonymous consultations with certified healthcare professionals
                </Text>

                {/* Search Bar */}
                <View style={mainStyles.searchContainer}>
                    <Icon name="magnify" size={20} color={Colors.textSecondary} />
                    <TextInput
                        style={mainStyles.searchInput}
                        placeholder="Search by name or specialty"
                        placeholderTextColor={Colors.textSecondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Icon name="close-circle" size={20} color={Colors.textSecondary} />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Filter Buttons */}
                <ScrollView 
                    horizontal 
                    showsHorizontalScrollIndicator={false}
                    style={mainStyles.filterContainer}
                >
                    {filterOptions.map((filter) => (
                        <TouchableOpacity
                            key={filter.id}
                            style={[
                                mainStyles.filterButton,
                                selectedFilter === filter.id && mainStyles.activeFilterButton
                            ]}
                            onPress={() => setSelectedFilter(filter.id)}
                        >
                            <Icon 
                                name={filter.icon} 
                                size={16} 
                                color={selectedFilter === filter.id ? Colors.textPrimary : Colors.textSecondary} 
                            />
                            <Text style={[
                                mainStyles.filterText,
                                selectedFilter === filter.id && mainStyles.activeFilterText
                            ]}>
                                {filter.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Results Count */}
                <Text style={mainStyles.resultsCount}>
                    {filteredDoctors.length} {filteredDoctors.length === 1 ? 'doctor' : 'doctors'} available
                </Text>
            </LinearGradient>
        </View>
    );

    return (
        <LinearGradient
            colors={[Colors.gradientStart, Colors.gradientEnd]}
            style={mainStyles.container}
        >
            <SafeAreaView style={mainStyles.safeArea}>
                <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
                
                {isLoading ? (
                    <View style={mainStyles.loadingContainer}>
                        <ActivityIndicator size="large" color={Colors.accent} />
                        <Text style={mainStyles.loadingText}>Finding available doctors...</Text>
                        <Text style={mainStyles.loadingSubtext}>
                            Connecting you to certified professionals
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={filteredDoctors}
                        renderItem={renderDoctorItem}
                        keyExtractor={(item) => item.id}
                        ListHeaderComponent={renderHeader}
                        contentContainerStyle={mainStyles.listContainer}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={() => (
                            <View style={mainStyles.emptyContainer}>
                                <Icon name="doctor" size={48} color={Colors.textSecondary} />
                                <Text style={mainStyles.emptyText}>No doctors found</Text>
                                <Text style={mainStyles.emptySubtext}>
                                    Try adjusting your search or filters
                                </Text>
                            </View>
                        )}
                    />
                )}
            </SafeAreaView>
        </LinearGradient>
    );
};

const mainStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    headerContainer: {
        marginBottom: 8,
    },
    headerGradient: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 16,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginLeft: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 20,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.searchBackground,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.textPrimary,
        marginLeft: 12,
        marginRight: 8,
    },
    filterContainer: {
        marginBottom: 12,
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginRight: 12,
        borderRadius: 20,
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    activeFilterButton: {
        backgroundColor: Colors.accent,
        borderColor: Colors.accent,
    },
    filterText: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginLeft: 6,
        fontWeight: '500',
    },
    activeFilterText: {
        color: Colors.textPrimary,
        fontWeight: '600',
    },
    resultsCount: {
        fontSize: 13,
        color: Colors.textSecondary,
        textAlign: 'center',
        fontStyle: 'italic',
    },
    listContainer: {
        paddingBottom: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 18,
        color: Colors.textPrimary,
        fontWeight: '600',
    },
    loadingSubtext: {
        marginTop: 8,
        fontSize: 14,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 18,
        color: Colors.textPrimary,
        fontWeight: '600',
        marginTop: 16,
        textAlign: 'center',
    },
    emptySubtext: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 8,
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default ConsultAnonymous;