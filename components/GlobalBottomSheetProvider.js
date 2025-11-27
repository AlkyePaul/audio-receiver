import React, { createContext, useContext, useRef, useState, useCallback, useMemo } from "react";
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from "@gorhom/bottom-sheet";
import { View, StyleSheet } from "react-native";

const GlobalBottomSheetContext = createContext(null);

export function GlobalBottomSheetProvider({ children }) {
  const sheetRef = useRef(null);
  const [content, setContent] = useState(null);

  const snapPoints = useMemo(() => ["25%", "50%"], []);

  const open = useCallback((node) => {
    setContent(node);
    sheetRef.current?.expand(); // open the sheet
  }, []);

  const close = useCallback(() => {
    sheetRef.current?.close();
  }, []);

  return (
    <GlobalBottomSheetContext.Provider value={{ open, close }}>
      {children}

      {/* GLOBAL BOTTOM SHEET */}
      <BottomSheet
        ref={sheetRef}
        snapPoints={snapPoints}
        index={-1}
        enablePanDownToClose
        backdropComponent={(props) => (
          <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />
        )}
      >
        <BottomSheetView style={styles.sheet}>
          {content}
        </BottomSheetView>
      </BottomSheet>
    </GlobalBottomSheetContext.Provider>
  );
}

export function useGlobalBottomSheet() {
  return useContext(GlobalBottomSheetContext);
}

const styles = StyleSheet.create({
  sheet: {
    flex: 1,
    flexGrow: 1,
    padding: 20,
  },
});
