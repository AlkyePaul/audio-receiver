// index.js (root)

import "react-native-gesture-handler";   // MUST BE FIRST
import "react-native-reanimated";        // MUST BE SECOND

import { registerGlobals } from "@livekit/react-native";
registerGlobals();                       // MUST RUN AFTER reanimated loads

import "expo-router/entry";              // MUST BE LAST
