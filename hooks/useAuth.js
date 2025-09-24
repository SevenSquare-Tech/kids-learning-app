import { View, Text } from "react-native";
import React, { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebase";

export default function useAuth() {
  const [user, setUser] = useState(null);
  // const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unSub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
    });
    return unSub;
  }, []);

  return (
    <View>
      <Text>useAuth</Text>
    </View>
  );
}
