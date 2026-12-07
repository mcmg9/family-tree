import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../config/firebase";

// Create a new family tree
export const createFamily = async (familyName) => {
  try {
    const familyData = {
      familyName: familyName,
      createdAt: serverTimestamp()
    };

    const docRef = await addDoc(
      collection(db, "families"),
      familyData
    );

    return docRef.id;
  } catch (error) {
    console.error("Error creating family:", error);
    throw error;
  }
};

// Retrieve all family trees
export const getFamilies = async () => {
  try {
    const snapshot = await getDocs(
      collection(db, "families")
    );

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error retrieving families:", error);
    throw error;
  }
};