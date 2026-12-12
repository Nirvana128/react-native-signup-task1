import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import SignUpScreen from "./src/screens/SignUpScreen";
import UserProfileScreen from "./src/screens/UserProfileScreen";

export default function App() {
  const [activeScreen, setActiveScreen] = useState("signup");
  const [userEmail, setUserEmail] = useState("");

  const handleSignUpSuccess = (email) => {
    setUserEmail(email);
    setActiveScreen("profile");
  };

  return (
    <>
      <StatusBar style="dark" />
      {activeScreen === "signup" ? (
        <SignUpScreen onSuccess={handleSignUpSuccess} />
      ) : (
        <UserProfileScreen
          registeredEmail={userEmail}
          onBack={() => setActiveScreen("signup")}
        />
      )}
    </>
  );
}