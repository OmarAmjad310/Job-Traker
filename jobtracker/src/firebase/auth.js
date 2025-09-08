// src/firebase/auth.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  getAuth,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { db } from "./firebaseConfig"; // ← Add this
import { doc, setDoc } from "firebase/firestore"; // ← Add Firestore methods

const auth = getAuth();
export const registerUser = async (email, password,name) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

     // ✅ Safely handle name (default to empty string if undefined)
    const cleanName = name ? name.trim() : "";

    // ✅ Optional: Validate name
    if (!cleanName) {
      throw new Error("Name is required");
    }

    // ✅ Save user to Firestore (users collection)
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name: cleanName,
      email: user.email,
      role: "user", // default role
      createdAt: new Date(),
    });

    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Login User
export const loginUser = async(email,password) =>{
  try{
     
  const userCredential = await signInWithEmailAndPassword(auth,email, password);
  return {success: true, user: userCredential.user}
  }catch(error){
    return {success: false, error: error.message}
  }
};

// Logout
export const logoutUser = async() =>{
    try{
     await signOut(auth)
      return {success: true };
    }catch(error){
        return{success: false, error: error.message };
    }
};

// Listen for auth state changes (used in AuthContext)
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback); // ✅ Returns unsubscribe
};