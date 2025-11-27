import React, { useCallback, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Button } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { s } from '../../constants/styles';
import { BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import CustomBottomSheet from '../../components/CustomBottomSheet';

export default function Extra() {
  // ref
  const bottomSheetRef = useRef(null);
const snapPoints = useMemo(() => ["25%", "50%", "75%"], []);

const handleClosePress = () => {
  bottomSheetRef.current?.close();
}
const handleOpenPress = () => {
  bottomSheetRef.current?.expand();
}

const snapToIndex = (index) => {
  bottomSheetRef.current?.snapToIndex(index);
}
  // callbacks
  const handleSheetChanges = useCallback((index) => {
    console.log('handleSheetChanges', index);
  }, []);

  // renders
  return (
    <GestureHandlerRootView>
     <View style={styles.container}>
     <Button title="Open" onPress={handleOpenPress} />
      <Button title="Snap to index 1" onPress={() => snapToIndex(1)} />
      <Button title="Snap to index 2" onPress={() => snapToIndex(2)} />
      <Button title="Snap to index 3" onPress={() => snapToIndex(3)} />
   

        </View>
      <CustomBottomSheet title="Awesome 🎉" ref={bottomSheetRef} onChange={handleSheetChanges} index={0} snapPoints={snapPoints} enablePanDownToClose
        backdropComponent={BottomSheetBackdrop}
      >
        <BottomSheetView style={styles.contentContainer}>
          <Text style={s.title}>Awesome 🎉</Text>
        
            <Button title="Close" onPress={handleClosePress} />

     
        </BottomSheetView>
      </CustomBottomSheet>
    </GestureHandlerRootView>
  );
};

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


