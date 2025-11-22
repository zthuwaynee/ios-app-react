import React, { useState, useRef, useEffect } from 'react';
import { TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HeartButton({ isLiked, onToggle, size = 24, style }) {
    // Use internal state for immediate feedback, but sync with prop
    const [liked, setLiked] = useState(isLiked);
    const heartScale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        setLiked(isLiked);
    }, [isLiked]);

    const handlePress = () => {
        const newState = !liked;
        setLiked(newState);
        if (onToggle) {
            onToggle(newState);
        }

        // Animate
        Animated.sequence([
            Animated.timing(heartScale, { toValue: 1.2, duration: 100, useNativeDriver: true }),
            Animated.timing(heartScale, { toValue: 1, duration: 100, useNativeDriver: true }),
        ]).start();
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            activeOpacity={0.7}
            style={[styles.container, style]}
        >
            <Animated.View style={{ transform: [{ scale: heartScale }] }}>
                <Ionicons
                    name={liked ? "heart" : "heart-outline"}
                    size={size}
                    color={liked ? "#EF4444" : "#FFFFFF"} // Red if liked, White if not (with shadow/border for visibility)
                    style={!liked ? styles.unlikedHeart : undefined}
                />
            </Animated.View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        // Container styles if needed
    },
    unlikedHeart: {
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
        // Dark grey outline for visibility on light backgrounds, 
        // but since we can't easily detect background, we use white with shadow 
        // OR we can default to a dark grey if we assume it's mostly on white cards.
        // However, the requirement said "Outlined heart icon with visible border".
        // Let's use a dark grey color #1A1A1A as it contrasts well on white.
        // If it's on an image, the user might need to pass a style or we rely on the shadow.
        // For now, let's stick to the previous decision of dark grey for unliked.
        color: '#1A1A1A'
    }
});
