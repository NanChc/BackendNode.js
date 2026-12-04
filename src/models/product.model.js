import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../config/firebase.js";
import { HttpError } from "../utils/HttpError.js";

// Referencia a la colección "products" de Firestore
const productsCollection = collection(db, "products");

// Si Firestore falla (sin conexión, permisos, etc.) devolvemos un 500 claro
const dbError = (error) => {
  console.error("Error de Firestore:", error.message);
  return new HttpError(500, "No se pudo comunicar con la base de datos");
};

export const ProductModel = {
  async findAll() {
    try {
      const snapshot = await getDocs(productsCollection);
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (error) {
      throw dbError(error);
    }
  },

  async findById(id) {
    try {
      const snapshot = await getDoc(doc(productsCollection, id));
      return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
    } catch (error) {
      throw dbError(error);
    }
  },

  async create(data) {
    try {
      const ref = await addDoc(productsCollection, data);
      return { id: ref.id, ...data };
    } catch (error) {
      throw dbError(error);
    }
  },

  async update(id, data) {
    try {
      await updateDoc(doc(productsCollection, id), data);
      return { id, ...data };
    } catch (error) {
      throw dbError(error);
    }
  },

  async remove(id) {
    try {
      await deleteDoc(doc(productsCollection, id));
    } catch (error) {
      throw dbError(error);
    }
  },
};
