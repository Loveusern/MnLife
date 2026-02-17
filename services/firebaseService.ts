
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, onValue, update, get } from "firebase/database";
import { User } from "../types";

const firebaseConfig = {
  apiKey: "AIzaSyDVb2f4wKrJbox752z5uBUz9IUz0-KXL6k",
  authDomain: "kingocheatmod.firebaseapp.com",
  databaseURL: "https://kingocheatmod-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kingocheatmod",
  storageBucket: "kingocheatmod.firebasestorage.app",
  messagingSenderId: "527539428232",
  appId: "1:527539428232:web:d25dd023ae49fbf5d4383d",
  measurementId: "G-LYQSYX0X21"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Sanitize phone for path
const safePhone = (phone: string) => phone.replace(/[^0-9]/g, '');

export const saveUser = async (user: User) => {
  const phone = safePhone(user.phone);
  await set(ref(db, `users/${phone}`), user);
};

export const syncUser = (phone: string, callback: (user: User) => void) => {
  const phoneKey = safePhone(phone);
  const userRef = ref(db, `users/${phoneKey}`);
  return onValue(userRef, (snapshot) => {
    const data = snapshot.val();
    if (data) callback(data);
  });
};

export const updateUserDB = async (phone: string, updates: Partial<User>) => {
  const phoneKey = safePhone(phone);
  await update(ref(db, `users/${phoneKey}`), updates);
};

export const getUserOnce = async (phone: string): Promise<User | null> => {
  const phoneKey = safePhone(phone);
  const snapshot = await get(ref(db, `users/${phoneKey}`));
  return snapshot.exists() ? (snapshot.val() as User) : null;
};
