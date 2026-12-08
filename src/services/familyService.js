import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "../config/firebase";
import { createFamilyModel } from "../models/family";

// Create a new family tree
export const createFamily = async (familyName, description = "") => {
  try {
    // Create a family object using our model
    const familyData = createFamilyModel({
      familyName,
      description
    });

    // Save the family to Firestore
    const docRef = await addDoc(
      collection(db, "families"),
      {
        ...familyData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      }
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

// Add an existing person to a family tree
export const addPersonToFamily = async (familyId, personId) => {
  try {
    // Check that the family exists
    const familyRef = doc(db, "families", familyId);
    const familySnapshot = await getDoc(familyRef);

    if (!familySnapshot.exists()) {
      throw new Error("Family does not exist");
    }

    // Check that the person exists
    const personRef = doc(db, "people", personId);
    const personSnapshot = await getDoc(personRef);

    if (!personSnapshot.exists()) {
      throw new Error("Person does not exist");
    }

    // Reference the person's membership document
    const memberRef = doc(
      db,
      "families",
      familyId,
      "members",
      personId
    );

    // Check if the person is already a member
    const memberSnapshot = await getDoc(memberRef);

    if (memberSnapshot.exists()) {
      throw new Error("Person already belongs to this family");
    }

    // Add person to family
    await setDoc(memberRef, {
      personId: personId,
      addedAt: serverTimestamp()
    });

    return true;

  } catch (error) {
    console.error("Error adding person to family:", error);
    throw error;
  }
};


// Retrieve all people belonging to a family
export const getFamilyMembers = async (familyId) => {
  try {
    // Get all membership documents
    const membersRef = collection(
      db,
      "families",
      familyId,
      "members"
    );

    const membersSnapshot = await getDocs(membersRef);

    // Retrieve the actual person documents
    const peoplePromises = membersSnapshot.docs.map(
      async (memberDoc) => {
        const personId = memberDoc.id;

        const personRef = doc(db, "people", personId);
        const personSnapshot = await getDoc(personRef);

        if (!personSnapshot.exists()) {
          return null;
        }

        return {
          id: personSnapshot.id,
          ...personSnapshot.data()
        };
      }
    );

    const people = await Promise.all(peoplePromises);

    // Remove any missing person documents
    return people.filter((person) => person !== null);

  } catch (error) {
    console.error("Error retrieving family members:", error);
    throw error;
  }
};


// Remove a person from a family tree
export const removePersonFromFamily = async (familyId, personId) => {
  try {
    const memberRef = doc(
      db,
      "families",
      familyId,
      "members",
      personId
    );

    const memberSnapshot = await getDoc(memberRef);

    if (!memberSnapshot.exists()) {
      throw new Error("Person is not a member of this family");
    }

    await deleteDoc(memberRef);

    return true;

  } catch (error) {
    console.error("Error removing person from family:", error);
    throw error;
  }
};
