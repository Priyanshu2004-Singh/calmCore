import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, ActivityIndicator, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LinearGradient from 'react-native-linear-gradient';
import CrisisButton from '../Components/CrisisButton';
import WellnessChallengeCard from '../Components/WellnessChallengeCard';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation

// Custom component for the featured cards
const FeaturedCard = ({ imageSource, title, subtitle, onPress }) => (
    <TouchableOpacity style={styles.featuredCard} onPress={onPress}>
        <Image
            source={imageSource}
            style={styles.featuredCardImage}
            resizeMode="cover"
        />
        <View style={styles.featuredCardOverlay}>
            <Text style={styles.featuredCardTitle}>{title}</Text>
            <Text style={styles.featuredCardSubtitle}>{subtitle}</Text>
        </View>
    </TouchableOpacity>
);

const Home = () => {
    const navigation = useNavigation(); // Get the navigation object
    const [heroImage, setHeroImage] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRandomHeroImage = async () => {
            try {
                // The API endpoint URL should be valid and accessible
                // const response = await axios.get("http://10.0.2.2:8000/api/randomImage");
                // setHeroImage(response.data.imageUrl);

                // Using a placeholder image for demonstration
                setHeroImage(require('../assets/images/home_hero.jpg'));

            } catch (error) {
                console.error("Error fetching hero image:", error);
                setHeroImage(require('../assets/images/home_hero.jpg'));
            } finally {
                setLoading(false);
            }
        };

        fetchRandomHeroImage();
    }, []);

    return (
        <LinearGradient
            colors={['#121212', '#1E1E1E', '#121212']}
            style={styles.gradientContainer}
        >
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header Section with Greeting */}
                <View style={styles.header}>
                    <Text style={styles.greeting}>Hello, User!</Text>
                    <Text style={styles.headerText}>Ready for a moment of calm? ✨</Text>
                </View>

                {/* Hero Section */}
                <View style={styles.heroContainer}>
                    {loading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color="#BB86FC" />
                        </View>
                    ) : (
                        <Image
                            // The source property for a network image should be an object with a 'uri' key
                            source={typeof heroImage === 'string' ? { uri: heroImage } : heroImage}
                            style={styles.heroImage}
                            resizeMode="cover"
                        />
                    )}
                    <View style={styles.heroOverlay}>
                        <Text style={styles.heroTitle}>Today's Mindful Moment</Text>
                        <Text style={styles.heroSubtitle}>Take a deep breath and center yourself.</Text>
                    </View>
                </View>

                {/* Categories Section */}
                <View style={styles.categoriesContainer}>
                    <Text style={styles.sectionTitle}>Features</Text>
                    <View style={styles.row}>
                        <FeaturedCard
                            imageSource={require('../assets/images/aichat.jpg')}
                            title="AI Chat Box"
                            subtitle="Your personalised AI "
                            onPress={() => {
                                navigation.navigate("AIWelcome")
                            }} // Add a placeholder onPress for other cards
                        />
                        <FeaturedCard
                            imageSource={require('../assets/images/consult.png')}
                            title="Consult Anonymously"
                            subtitle="Ideal Before Bed"
                            onPress={() => {
                                navigation.navigate("ConsultAnonymous")
                            }}
                        />
                    </View>
                    <View style={styles.row}>
                        <FeaturedCard
                            imageSource={require('../assets/images/breathing.jpg')}
                            title="Breathing Exercises"
                            subtitle="Sharpen Concentration"
                            onPress={() => navigation.navigate("BreathingPage")} // Add the navigation action here
                        />
                        <FeaturedCard
                            imageSource={require('../assets/images/journals.jpg')}
                            title="Journals"
                            subtitle="Read Journals of Professionals"
                            onPress={() => {
                                navigation.navigate('JournalsPage')
                            }}
                        />
                    </View>
                </View>

                {/* Wellness Challenges Section */}
                <View style={styles.challengesContainer}>
                    <Text style={styles.sectionTitle}>Challenges</Text>
                    <WellnessChallengeCard
                        title="7-Day Mindfulness"
                        subtitle="Start your journey to inner peace."
                        imageSource={require('../assets/images/breathin1.jpeg')}
                    />
                    <WellnessChallengeCard
                        title="30-Day Gratitude"
                        subtitle="Cultivate positivity and joy."
                        imageSource={require('../assets/images/journals.jpg')}
                    />
                </View>

                {/* Crisis and Helpline Section */}
                <CrisisButton />
            </ScrollView>
        </LinearGradient>
    );
};

export default Home;

const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 20,
    },
    header: {
        padding: 24,
        paddingTop: 60,
    },
    greeting: {
        fontSize: 32,
        fontWeight: '900',
        color: '#ECF0F1',
        marginBottom: 4,
        textAlign: "center"
    },
    headerText: {
        fontSize: 18,
        color: '#BDC3C7',
        textAlign: "center"
    },
    heroContainer: {
        height: 280,
        marginHorizontal: 16,
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 30,
        shadowColor: '#1F2B3E',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#34495E',
        height: '100%',
        width: '100%',
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
        padding: 20,
    },
    heroTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ECF0F1',
        marginBottom: 5,
    },
    heroSubtitle: {
        fontSize: 16,
        color: '#BDC3C7',
    },
    categoriesContainer: {
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#ECF0F1',
        marginBottom: 20,
        marginLeft: 10,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    featuredCard: {
        width: '48%',
        height: 180,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        elevation: 8,
    },
    featuredCardImage: {
        width: '100%',
        height: '100%',
    },
    featuredCardOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        padding: 10,
    },
    featuredCardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
    },
    featuredCardSubtitle: {
        fontSize: 12,
        color: '#e2e9edff',
    },
    challengesContainer: {
        paddingHorizontal: 16,
        marginBottom: 20,
    }
});