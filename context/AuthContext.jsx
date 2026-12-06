"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  GoogleAuthProvider,
  GithubAuthProvider,
  TwitterAuthProvider,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import FullScreenLoader from "@/components/FullScreenLoader";

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [transitionMessage, setTransitionMessage] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const token = await currentUser.getIdToken();
        localStorage.setItem("daxwatch_token", token);
      } else {
        localStorage.removeItem("daxwatch_token");
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    setTransitionMessage("");
  }, [pathname]);

  const showTransitionIfLeavingAuth = (message) => {
    if (window.location.pathname !== "/dashboard") {
      setTransitionMessage(message);
    }
  };

  const loginWithEmail = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    showTransitionIfLeavingAuth("Iniciando sesión...");
    return credential;
  };

  const registerWithEmail = async (username, email, password) => {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    showTransitionIfLeavingAuth("Creando tu cuenta...");
    try {
      await updateProfile(credential.user, { displayName: username });
    } finally {
      if (window.location.pathname === "/dashboard") {
        setTransitionMessage("");
      }
    }
    return credential;
  };

  const resetPassword = (email) => sendPasswordResetEmail(auth, email);

  const loginWithGoogle = async () => {
    const credential = await signInWithPopup(auth, new GoogleAuthProvider());
    showTransitionIfLeavingAuth("Iniciando sesión...");
    return credential;
  };

  const loginWithGithub = async () => {
    const credential = await signInWithPopup(auth, new GithubAuthProvider());
    showTransitionIfLeavingAuth("Iniciando sesión...");
    return credential;
  };

  const loginWithTwitter = async () => {
    const credential = await signInWithPopup(auth, new TwitterAuthProvider());
    showTransitionIfLeavingAuth("Iniciando sesión...");
    return credential;
  };

  const logout = async () => {
    setTransitionMessage("Cerrando sesión...");
    try {
      await signOut(auth);
    } catch (error) {
      setTransitionMessage("");
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginWithEmail,
        registerWithEmail,
        resetPassword,
        loginWithGoogle,
        loginWithGithub,
        loginWithTwitter,
        logout,
      }}
    >
      {children}
      {transitionMessage && <FullScreenLoader message={transitionMessage} />}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
