import React, { useCallback, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { s } from '../../constants/styles';
import CustomBottomSheet from '../../components/CustomBottomSheet';

export default function Extra() {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ["25%", "50%", "75%"], []);

  const handleClosePress = () => {
    bottomSheetRef.current?.close();
  };

  const handleOpenPress = () => {
    bottomSheetRef.current?.expand();
  };

  const snapToIndex = (index) => {
    bottomSheetRef.current?.snapToIndex(index);
  };

  const handleSheetChanges = useCallback((index) => {
    console.log('handleSheetChanges', index);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <Button title="Open" onPress={handleOpenPress} />
        <Button title="Snap to index 1" onPress={() => snapToIndex(1)} />
        <Button title="Snap to index 2" onPress={() => snapToIndex(2)} />
      </View>
      <CustomBottomSheet
        title="Awesome"
        ref={bottomSheetRef}
        onChange={handleSheetChanges}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={BottomSheetBackdrop}
      >
        <BottomSheetView style={styles.contentContainer}>
          <Text style={s.title}>Awesome</Text>
          <Button title="Close" onPress={handleClosePress} />
        </BottomSheetView>
      </CustomBottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding: 16,
    gap: 16,
  },
  contentContainer: {
    flex: 1,
    padding: 36,
    alignItems: 'center',
  },
});
