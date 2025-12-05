import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { auth } from "../firebase";

export default function Home() {
  useEffect(() => {
    const timer = setTimeout(() => {
      const user = auth.currentUser;
      if (!user) {
        router.replace("/login");
      } else {
        router.replace("/profile");
      }
    }, 500); // Delay 500ms untuk memastikan layout sudah siap

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#6366f1" />
      <Text style={{ marginTop: 10, color: "#666" }}>Loading...</Text>
    </View>
  );
}
