import { useState } from "react";
import { View, TextInput, Text, Pressable } from "react-native";
import { router } from "expo-router";
import { s } from "../../constants/styles";
import { useI18n } from "../../i18n";
import CustomBottomSheetModal from "../../components/CustomBottomSheetModal";
import { useRef } from "react";





export default function Home() {
  const [code, setCode] = useState("");

  const bottomSheetRef = useRef(null);

  const { t } = useI18n();

  const join = () => {
    if (!code.trim()) return;
    router.push(`/audio/${code.trim().toLowerCase()}`);
  
  };

  const openBottomSheet = () => {
    bottomSheetRef.current?.present();
  };
  const closeBottomSheet = () => {
    bottomSheetRef.current?.dismiss();
  };

  return (

    <View style={s.container}>
      <Text style={s.title}>{t("home.title")}</Text>
      <Text style={s.subtitle}>{t("home.subtitle")}</Text>
      <TextInput
        placeholder={t("home.placeholder")}  
        value={code}
        onChangeText={setCode}
        style={s.input}
      />
      <Pressable style={s.buttonDark} onPress={join}>
        <Text style={s.buttonText}>{t("home.button")}</Text>
      </Pressable>
  
    </View>
  );
}