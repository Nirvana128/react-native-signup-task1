import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import GradientButton from "../components/GradientButton";
import UserProfileCard from "../components/UserProfileCard";
import { COLORS } from "../constants/theme";
import { getGithubUser } from "../services/githubApi";

export default function UserProfileScreen({ registeredEmail, onBack }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUserData = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getGithubUser();
      setUserData(data);
    } catch (err) {
      setError(err.message || "Failed to fetch user data from GitHub API");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>← Back to Sign Up</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>GitHub User API</Text>

      {registeredEmail ? (
        <Text style={styles.subtitle}>Signed in as: {registeredEmail}</Text>
      ) : (
        <Text style={styles.subtitle}>GET https://api.github.com/users/1</Text>
      )}

      <View style={styles.content}>
        {loading ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Fetching user data...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : (
          <UserProfileCard user={userData} />
        )}
      </View>

      <View style={styles.footer}>
        <GradientButton title="Refresh API Data" onPress={fetchUserData} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 28,
    paddingTop: 55,
    paddingBottom: 40,
    justifyContent: "space-between",
  },
  header: {
    alignItems: "flex-start",
    marginBottom: 12,
  },
  backText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "700",
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: COLORS.primary,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: "center",
    marginTop: 6,
    marginBottom: 24,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  centerBox: {
    alignItems: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    color: COLORS.textMuted,
    fontSize: 14,
  },
  errorBox: {
    width: "100%",
    backgroundColor: COLORS.errorBg,
    borderColor: COLORS.error,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  errorText: {
    color: COLORS.error,
    textAlign: "center",
    fontWeight: "600",
  },
  footer: {
    marginTop: 24,
  },
});