import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import FormInput from "../components/FormInput";
import GradientButton from "../components/GradientButton";
import { COLORS } from "../constants/theme";
import { isValidEmail, validateSignUpForm } from "../utils/validation";

export default function SignUpScreen({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [errors, setErrors] = useState({
    email: "",
    password: "",
    repeatPassword: "",
  });

  const handleEmailChange = (text) => {
    setEmail(text);
    if (errors.email) {
      setErrors((prev) => ({
        ...prev,
        email: isValidEmail(text) ? "" : "Please enter a valid email address",
      }));
    }
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    setErrors((prev) => ({
      ...prev,
      password:
        text.length >= 6 ? "" : "Password must be at least 6 characters",
      repeatPassword:
        repeatPassword && text !== repeatPassword
          ? "Passwords do not match"
          : "",
    }));
  };

  const handleRepeatPasswordChange = (text) => {
    setRepeatPassword(text);
    setErrors((prev) => ({
      ...prev,
      repeatPassword: text !== password ? "Passwords do not match" : "",
    }));
  };

  const handleSignUp = () => {
    const result = validateSignUpForm({ email, password, repeatPassword });
    setErrors(result.errors);

    if (result.isValid) {
      if (onSuccess) {
        onSuccess(email.trim());
      }
    }
  };

  const handleOpenAgreement = () => {
    Alert.alert(
      "User License Agreement",
      "By creating an account, you agree to the Terms of Service and Privacy Policy."
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topSection}>
          <Text style={styles.title}>Sign Up</Text>

          <View style={styles.form}>
            <FormInput
              placeholder="e-mail"
              value={email}
              onChangeText={handleEmailChange}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.email}
            />

            <FormInput
              placeholder="password"
              value={password}
              onChangeText={handlePasswordChange}
              secureTextEntry
              error={errors.password}
            />

            <FormInput
              placeholder="repeat password"
              value={repeatPassword}
              onChangeText={handleRepeatPasswordChange}
              secureTextEntry
              error={errors.repeatPassword}
            />
          </View>
        </View>

        <View style={styles.bottomSection}>
          <GradientButton title="Sign up" onPress={handleSignUp} />

          <TouchableOpacity onPress={handleOpenAgreement}>
            <Text style={styles.agreementText}>
              Read User License Agreement
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onSuccess && onSuccess("")}>
            <Text style={[styles.agreementText, { marginTop: 10 }]}>
              Fetch GitHub API User (Axios) →
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "space-between",
    paddingHorizontal: 32,
    paddingTop: 70,
    paddingBottom: 40,
  },
  topSection: {
    alignItems: "center",
  },
  title: {
    fontSize: 38,
    fontWeight: "800",
    color: COLORS.primary,
    marginBottom: 42,
    letterSpacing: 0.5,
  },
  form: {
    width: "100%",
  },
  bottomSection: {
    alignItems: "center",
    marginTop: 30,
  },
  agreementText: {
    marginTop: 14,
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "600",
  },
});