import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { 
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "firebase/firestore";
import React, { useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth, db } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const saveUser = async (user: any) => {
    // Implementasi save user jika diperlukan
    console.log("User saved:", user.uid);
  };

  const login = async () => {
    if (!email || !password) {
      alert("Email dan password harus diisi!");
      return;
    }

    setLoading(true);

    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      const uid = res.user.uid;

      // Ambil data mahasiswa
      const snap = await getDoc(doc(db, "mahasiswa", uid));

      if (!snap.exists()) {
        // buat dokumen awal lalu arahkan user untuk melengkapi data
        await setDoc(doc(db, "mahasiswa", uid), {
          nama: "",
          nim: "",
          jurusan: "",
          email,
          createdAt: serverTimestamp(),
        });
        return router.replace("./lengkapi-data");
      }

      const data = snap.data();

      // Cek apakah data lengkap
      const isComplete =
        data?.nama?.trim() !== "" &&
        data?.nim?.trim() !== "" &&
        data?.jurusan?.trim() !== "";

      if (!isComplete) {
        // Pergi ke halaman lengkapi data
        return router.replace("./lengkapi-data");
      }

      // Kalau lengkap → masuk profile
      await saveUser(res.user);
      router.replace("./profile");

    } catch (e: any) {
      console.error("Login error:", e?.code, e?.message);
      alert("Login gagal. Periksa email dan password Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Masuk</Text>
          <Text style={styles.subtitle}>Login untuk melanjutkan</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="nama@email.com"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="Masukkan password"
              placeholderTextColor="#999"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles.input}
            />

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={login}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Masuk</Text>
              )}
            </TouchableOpacity>

            <View style={styles.bottomText}>
              <Text style={{ color: "#666" }}>Belum punya akun? </Text>
              <TouchableOpacity onPress={() => router.push("./register")}>
                <Text style={{ color: "#6366f1", fontWeight: "bold" }}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6366f1",
  },
  keyboardView: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 32,
    color: "#333",
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 24,
  },
  form: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: "#333",
  },
  button: {
    backgroundColor: "#6366f1",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonDisabled: {
    backgroundColor: "#a5b4fc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  bottomText: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
  },
});
