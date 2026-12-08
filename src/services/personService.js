import {
  collection,
  addDoc,
  getDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../config/firebase";
import { createPersonModel } from "../models/person";


// CREATE PERSON
export const createPerson = async (personData) => {
  try {
    // Create person using our model
    const person = createPersonModel(personData);

    // Save person to Firestore
    const docRef = await addDoc(
      collection(db, "people"),
      {
        ...person,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }
    );

    return docRef.id;

  } catch (error) {
    console.error("Error creating person:", error);
    throw error;
  }
};


// GET ONE PERSON
export const getPerson = async (personId) => {
  try {
    const docRef = doc(db, "people", personId);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
      return null;
    }

    return {
      id: snapshot.id,
      ...snapshot.data()
    };

  } catch (error) {
    console.error("Error retrieving person:", error);
    throw error;
  }
};


// GET ALL PEOPLE
export const getPeople = async () => {
  try {
    const snapshot = await getDocs(
      collection(db, "people")
    );

    return snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data()
    }));

  } catch (error) {
    console.error("Error retrieving people:", error);
    throw error;
  }
};


// UPDATE PERSON
export const updatePerson = async (personId, updates) => {
  try {
    const docRef = doc(db, "people", personId);

    await updateDoc(docRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });

  } catch (error) {
    console.error("Error updating person:", error);
    throw error;
  }
};


// DELETE PERSON
export const deletePerson = async (personId) => {
  try {
    const docRef = doc(db, "people", personId);

    await deleteDoc(docRef);

  } catch (error) {
    console.error("Error deleting person:", error);
    throw error;
  }
};