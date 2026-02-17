import React, { forwardRef, useCallback } from 'react';
import { Text, StyleSheet, Button } from 'react-native';
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { s } from '../constants/styles';

const CustomBottomSheet = forwardRef((props, ref) => {
  const handleClosePress = () => {
    ref.current?.close();
  };

  const handleSheetChanges = useCallback((index) => {
    console.log('handleSheetChanges', index);
  }, []);

  return (
    <BottomSheet
      ref={ref}
      onChange={handleSheetChanges}
      index={-1}
      snapPoints={props.snapPoints}
      enablePanDownToClose
      backdropComponent={BottomSheetBackdrop}
    >
      <BottomSheetView style={styles.contentContainer}>
        <Text style={s.title}>{props.title}</Text>
        <Button title="Close" onPress={handleClosePress} />
      </BottomSheetView>
    </BottomSheet>
  );
});

export default CustomBottomSheet;

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    padding: 36,
    alignItems: 'center',
  },
});
