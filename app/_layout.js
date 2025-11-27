import "react-native-gesture-handler";
import "react-native-reanimated";


import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";
import { GlobalBottomSheetProvider } from "../components/GlobalBottomSheetProvider";
import { SafeAreaProvider } from "react-native-safe-area-context";
import TopNav from "../components/TopNav";
import { I18nProvider } from "../i18n";

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <I18nProvider>
        <SafeAreaProvider>
          <BottomSheetModalProvider>
            <GlobalBottomSheetProvider>
              <TopNav />
              <Stack screenOptions={{ headerShown: false }} />
              <StatusBar style="auto" />
            </GlobalBottomSheetProvider>
          </BottomSheetModalProvider>
        </SafeAreaProvider>
      </I18nProvider>
    </GestureHandlerRootView>
  );
}
