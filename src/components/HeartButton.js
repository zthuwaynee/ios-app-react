import React, { useState, useRef } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HeartButton({ initialState = false, onPress, size = 24, color = '#ef4444' }) {
    const [isLiked, setIsLiked] = useState(initialState);
    const [showText, setShowText] = useState(false);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const heartScale = useRef(new Animated.Value(1)).current;

    const handlePress = () => {
        const newState = !isLiked;
        setIsLiked(newState);
        if (onPress) onPress(newState);

        if (newState) {
            // Animate Heart Pop
            Animated.sequence([
                Animated.timing(heartScale, { toValue: 1.2, duration: 100, useNativeDriver: true }),
                Animated.timing(heartScale, { toValue: 1, duration: 100, useNativeDriver: true }),
            ]).start();


        }
    };

    return (
        <View style={styles.container}>

            <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
                <Animated.View style={{ transform: [{ scale: heartScale }] }}>
                    <Ionicons
                        name={isLiked ? "heart" : "heart-outline"}
                        size={size}
                        color={isLiked ? color : "#1A1A1A"}
                    />
                </Animated.View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    bookmarkedText: {
        position: 'absolute',
        top: -25,
        backgroundColor: 'rgba(0,0,0,0.7)',
        color: '#fff',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        fontSize: 10,
        fontWeight: 'bold',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
    },
});
