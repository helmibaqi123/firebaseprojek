  import { router } from "expo-router";
  import { updateDoc } from "firebase/firestore";
  import { 
    doc,
    getDoc,
    setDoc,
    serverTimestamp
  } from "firebase/firestore";
  import React, { useEffect, useState } from "react";
  import { ActivityIndicator, Button, Text, TextInput, View } from "react-native";
  import { auth, db } from "../firebase";

  export default function LengkapiData() {
    const [nama, setNama] = useState("");
    const [nim, setNim] = useState("");
    const [jurusan, setJurusan] = useState("");
    const [loading, setLoading] = useState(false);

    const uid = auth.currentUser?.uid;

    useEffect(() => {
      if (uid) {
        loadExisting();
      }
    }, [uid]);

    const loadExisting = async () => {
      try {
        if (!uid) return;
        const snap = await getDoc(doc(db, "mahasiswa", uid));
        if (snap.exists()) {
          const d = snap.data();
          setNama(d?.nama || "");
          setNim(d?.nim || "");
          setJurusan(d?.jurusan || "");
        }
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };

    const save = async () => {
      if (!uid) {
        alert("User tidak ditemukan!");
        return;
      }
      
      setLoading(true);
      try {
        await updateDoc(doc(db, "mahasiswa", uid), {
          nama,
          nim,
          jurusan
        });
        alert("Data berhasil disimpan!");
        router.replace("/");
      } catch (error) {
        console.error("Error saving data:", error);
        alert("Gagal menyimpan data. Coba lagi.");
      } finally {
        setLoading(false);
      }
    };

    if (!uid) {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" />
        </View>
      );
    }

    return (
      <View style={{ padding: 20, marginTop: 60 }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 20 }}>
          Lengkapi Data Mahasiswa
        </Text>

        <Text>Nama</Text>
        <TextInput 
          value={nama} 
          onChangeText={setNama} 
          placeholder="Masukkan nama"
          style={{ borderWidth: 1, padding: 8, marginBottom: 15 }} 
        />

        <Text>NIM</Text>
        <TextInput 
          value={nim} 
          onChangeText={setNim} 
          placeholder="Masukkan NIM"
          style={{ borderWidth: 1, padding: 8, marginBottom: 15 }} 
        />

        <Text>Jurusan</Text>
        <TextInput 
          value={jurusan} 
          onChangeText={setJurusan} 
          placeholder="Masukkan jurusan"
          style={{ borderWidth: 1, padding: 8, marginBottom: 15 }} 
        />

        <Button title={loading ? "Menyimpan..." : "Simpan"} onPress={save} disabled={loading} />
      </View>
    );
  }
