import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, PanResponder, Animated } from 'react-native';
import { Plane } from 'lucide-react-native';

const BUTTON_HEIGHT = 60;
const BUTTON_WIDTH = Dimensions.get('window').width - 48; // Padding 24 * 2
const SWIPE_RANGE = BUTTON_WIDTH - BUTTON_HEIGHT;

export default function SwipeButton({ onSwipeSuccess }) {
    const pan = useRef(new Animated.ValueXY()).current;
    const [swiped, setSwiped] = useState(false);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderMove: (_, gestureState) => {
                if (swiped) return;
                let newValue = gestureState.dx;
                if (newValue < 0) newValue = 0;
                if (newValue > SWIPE_RANGE) newValue = SWIPE_RANGE;
                pan.setValue({ x: newValue, y: 0 });
            },
            onPanResponderRelease: (_, gestureState) => {
                if (swiped) return;
                if (gestureState.dx > SWIPE_RANGE * 0.8) {
                    setSwiped(true);
                    Animated.spring(pan, {
                        toValue: { x: SWIPE_RANGE, y: 0 },
                        useNativeDriver: false,
                    }).start(() => {
                        if (onSwipeSuccess) onSwipeSuccess();
                    });
                } else {
                    Animated.spring(pan, {
                        toValue: { x: 0, y: 0 },
                        useNativeDriver: false,
                    }).start();
                }
            },
        })
    ).current;

    const animatedStyle = {
        transform: [{ translateX: pan.x }],
    };

    const textOpacity = pan.x.interpolate({
        inputRange: [0, SWIPE_RANGE / 2],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    return (
        <View style={styles.container}>
            <View style={styles.track}>
                <Animated.Text style={[styles.text, { opacity: textOpacity }]}>
                    Start Planning
                </Animated.Text>
                <Animated.View
                    style={[styles.thumb, animatedStyle]}
                    {...panResponder.panHandlers}
                >
                    <Plane color="#1A1A1A" size={24} style={{ transform: [{ rotate: '45deg' }] }} />
                </Animated.View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: BUTTON_WIDTH,
        height: BUTTON_HEIGHT,
        justifyContent: 'center',
        alignItems: 'center',
    },
    track: {
        width: '100%',
        height: '100%',
        backgroundColor: '#F3F4F6', // Gray 100 background
        borderRadius: BUTTON_HEIGHT / 2,
        justifyContent: 'center',
        padding: 4, // Tiny distance between borders
        position: 'relative',
    },
    thumb: {
        width: BUTTON_HEIGHT - 8,
        height: BUTTON_HEIGHT - 8,
        borderRadius: (BUTTON_HEIGHT - 8) / 2,
        backgroundColor: '#FACC15', // Yellow
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        left: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    text: {
        position: 'absolute',
        width: '100%',
        textAlign: 'center',
        color: '#9CA3AF',
        fontSize: 18,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
});
