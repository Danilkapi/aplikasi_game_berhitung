import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ZooColors } from '../constants/colors';

interface ZooBackgroundProps {
  children: React.ReactNode;
  showDecorations?: boolean;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export function ZooBackground({ children, showDecorations = true }: ZooBackgroundProps) {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[ZooColors.biruCerah, ZooColors.putih, ZooColors.hijauCerah]}
        locations={[0, 0.4, 1]}
        style={styles.gradient}
      >
        {showDecorations && (
          <>
            <View style={styles.sun} />
            <View style={[styles.cloud, styles.cloud1]} />
            <View style={[styles.cloud, styles.cloud2]} />
            <View style={[styles.cloud, styles.cloud3]} />
            <View style={styles.ground} />
            {renderTrees()}
            {renderFlowers()}
          </>
        )}
        <View style={styles.content}>{children}</View>
      </LinearGradient>
    </View>
  );
}

function renderTrees() {
  const trees = [
    { left: 20, bottom: 60 },
    { left: SCREEN_WIDTH - 70, bottom: 70 },
    { left: 50, bottom: 120 },
  ];
  return trees.map((tree, i) => (
    <View key={`tree-${i}`} style={[styles.tree, { left: tree.left, bottom: tree.bottom }]}>
      <View style={styles.treeTrunk} />
      <View style={styles.treeTop} />
      <View style={[styles.treeTop, styles.treeTopInner]} />
    </View>
  ));
}

function renderFlowers() {
  const flowers = [
    { left: 60, bottom: 0 },
    { left: 120, bottom: 5 },
    { left: 200, bottom: 0 },
    { left: 280, bottom: 8 },
    { left: SCREEN_WIDTH - 150, bottom: 3 },
    { left: SCREEN_WIDTH - 80, bottom: 0 },
  ];
  return flowers.map((f, i) => (
    <View key={`flower-${i}`} style={[styles.flower, { left: f.left, bottom: f.bottom }]}>
      <View style={styles.flowerStem} />
      <View style={styles.flowerHead} />
    </View>
  ));
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  content: { flex: 1, zIndex: 10 },
  sun: {
    position: 'absolute',
    top: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: ZooColors.kuningCerah,
    shadowColor: ZooColors.kuningCerah,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 5,
  },
  cloud: {
    position: 'absolute',
    width: 80,
    height: 30,
    borderRadius: 15,
    backgroundColor: ZooColors.putih,
    opacity: 0.8,
  },
  cloud1: { top: 50, left: 40, width: 100 },
  cloud2: { top: 80, left: SCREEN_WIDTH - 160, width: 120 },
  cloud3: { top: 30, left: SCREEN_WIDTH / 3, width: 90 },
  ground: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SCREEN_HEIGHT * 0.15,
    backgroundColor: ZooColors.hijauMuda,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  tree: { position: 'absolute' },
  treeTrunk: {
    width: 16,
    height: 40,
    backgroundColor: ZooColors.cokelatKayu,
    borderRadius: 4,
    alignSelf: 'center',
  },
  treeTop: {
    width: 50,
    height: 40,
    borderRadius: 25,
    backgroundColor: ZooColors.hijauDaun,
    position: 'absolute',
    top: -20,
    left: -17,
  },
  treeTopInner: {
    width: 40,
    height: 30,
    backgroundColor: ZooColors.hijauMuda,
    top: -10,
    left: -12,
  },
  flower: { position: 'absolute' },
  flowerStem: {
    width: 3,
    height: 25,
    backgroundColor: ZooColors.hijauDaun,
    alignSelf: 'center',
  },
  flowerHead: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: ZooColors.merahCeria,
    position: 'absolute',
    top: -6,
    left: -4,
  },
});
