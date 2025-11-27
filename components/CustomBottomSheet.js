import React, {forwardRef, useCallback, useMemo } from 'react';
import {  Text, StyleSheet, Button } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { s } from '../constants/styles';
import { BottomSheetBackdrop } from '@gorhom/bottom-sheet';

const CustomBottomSheet = forwardRef((props, ref) => {
  // ref
const snapPoints = useMemo(() => ["25%", "50%", "75%"], []);

const handleClosePress = () => {
  ref.current?.close();
}

  // callbacks
  const handleSheetChanges = useCallback((index) => {
    console.log('handleSheetChanges', index);
  }, []);

  // renders
  return (
      <BottomSheet
        ref={ref}
        onChange={handleSheetChanges}
        index={-1}
        snapPoints={snapPoints}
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
  container: {
    flex: 1,
    backgroundColor: 'grey',
    
    padding: 16,
    gap: 16,
    backgroundColor : 'black',
  },
  contentContainer: {
    flex: 1,
    padding: 36,
    alignItems: 'center',
  },
});


