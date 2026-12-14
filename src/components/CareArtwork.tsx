import { useEffect } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { forest } from '../theme';
import { PharmacyCross } from './brand';
import { duration, timing, useAnimatedNumber, useReducedMotion } from './motion';

/** A code-drawn pharmacy still life. A single, gentle drift settles within five seconds. */
export function CareArtwork({ small = false }: { small?: boolean }) {
  const reduce = useReducedMotion();
  const drift = useAnimatedNumber(0);
  useEffect(() => {
    drift.setValue(0);
    if (reduce) return;
    const animation = Animated.sequence([
      timing(drift, 1, { duration: duration.drift, easing: Easing.inOut(Easing.sin) }),
      timing(drift, 0, { duration: duration.drift, easing: Easing.inOut(Easing.sin) }),
    ]);
    animation.start();
    return () => animation.stop();
  }, [drift, reduce]);

  return (
    <View style={[styles.frame, small && styles.small]} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
      <View style={[styles.orbit, small && styles.orbitSmall]} />
      <View style={[styles.orbit, styles.orbitInner, small && styles.orbitInnerSmall]} />
      <View style={styles.orbitDot} />
      <Animated.View style={[styles.scene, small && styles.sceneSmall, { transform: [{ translateY: drift.interpolate({ inputRange: [0, 1], outputRange: [0, -12] }) }, { rotate: '-22deg' }] }]}>
        <View style={styles.capsule}>
          <View style={styles.capsuleTop}><View style={styles.shine} /></View>
          <View style={styles.capsuleBottom}><View style={styles.capsuleLine} /></View>
        </View>
      </Animated.View>
      <Animated.View style={[styles.tablet, small && styles.tabletSmall, { transform: [{ translateY: drift.interpolate({ inputRange: [0, 1], outputRange: [0, 8] }) }, { rotate: '24deg' }] }]}>
        <View style={styles.tabletScore} />
      </Animated.View>
      <View style={[styles.cross, small && styles.crossSmall]}><PharmacyCross size={small ? 20 : 29} color={forest.accent} /></View>
      <View style={styles.spark} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { width: '100%', height: 300, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  small: { width: 230, height: 166 },
  orbit: { position: 'absolute', width: 320, height: 260, borderRadius: 160, borderWidth: 1, borderColor: '#FFFFFF18', transform: [{ rotate: '-25deg' }] },
  orbitSmall: { width: 218, height: 150 },
  orbitInner: { width: 240, height: 190, borderColor: '#FFFFFF12' },
  orbitInnerSmall: { width: 155, height: 102 },
  orbitDot: { position: 'absolute', top: '18%', right: '22%', width: 8, height: 8, borderRadius: 4, backgroundColor: forest.accent },
  scene: { width: 105, height: 216, marginTop: -8 },
  sceneSmall: { width: 62, height: 125, marginTop: 4 },
  capsule: { flex: 1, borderRadius: 60, overflow: 'hidden', borderWidth: 1, borderColor: '#C0CBFF', backgroundColor: '#6378F0', shadowColor: '#00051E', shadowOpacity: 0.25, shadowOffset: { width: 15, height: 20 }, shadowRadius: 18, elevation: 5 },
  capsuleTop: { flex: 1, backgroundColor: '#D5F68A', padding: 14 },
  capsuleBottom: { flex: 1, backgroundColor: '#7386F7', borderTopWidth: 3, borderTopColor: '#475BCC', alignItems: 'flex-end', paddingRight: 11, paddingTop: 12 },
  shine: { width: 8, height: '70%', backgroundColor: '#FFFFFF85', borderRadius: 5 },
  capsuleLine: { width: 6, height: '68%', backgroundColor: '#FFFFFF33', borderRadius: 5 },
  tablet: { position: 'absolute', left: '18%', bottom: 34, width: 85, height: 60, borderRadius: 40, backgroundColor: '#F0F3FF', borderBottomWidth: 8, borderBottomColor: '#B4C0E5', alignItems: 'center', justifyContent: 'center' },
  tabletSmall: { left: 20, bottom: 25, width: 48, height: 35, borderBottomWidth: 5 },
  tabletScore: { width: '65%', height: 3, borderRadius: 2, backgroundColor: '#B4C0E5' },
  cross: { position: 'absolute', right: '14%', bottom: 47, width: 60, height: 60, borderRadius: 18, borderWidth: 1, borderColor: '#FFFFFF30', backgroundColor: '#FFFFFF0D', alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '12deg' }] },
  crossSmall: { right: 15, bottom: 20, width: 40, height: 40, borderRadius: 12 },
  spark: { position: 'absolute', left: '22%', top: '23%', width: 5, height: 5, borderRadius: 3, backgroundColor: '#95A5FF' },
});
