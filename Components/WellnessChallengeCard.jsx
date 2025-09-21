import React from 'react';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const WellnessChallengeCard = ({ title, subtitle, imageSource }) => {
    return (
        <TouchableOpacity style={styles.cardContainer}>
            <ImageBackground source={imageSource} style={styles.cardImage} imageStyle={styles.cardImageStyle}>
                <View style={styles.cardOverlay}>
                    <Text style={styles.cardTitle}>{title}</Text>
                    <Text style={styles.cardSubtitle}>{subtitle}</Text>
                    <View style={styles.startBadge}>
                        <Icon name="play-circle-outline" size={18} color="#FFFFFF" />
                        <Text style={styles.startText}>Start</Text>
                    </View>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        width: '100%',
        height: 200,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    cardImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'flex-end',
    },
    cardImageStyle: {
        borderRadius: 16,
        opacity: 0.7,
    },
    cardOverlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        padding: 16,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
        flexShrink: 1,
    },
    cardSubtitle: {
        fontSize: 14,
        color: '#BDC3C7',
    },
    startBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4CAF50', // A calming green for the "Start" button
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    startText: {
        color: '#FFFFFF',
        marginLeft: 5,
        fontWeight: 'bold',
        fontSize: 14,
    },
});

export default WellnessChallengeCard;