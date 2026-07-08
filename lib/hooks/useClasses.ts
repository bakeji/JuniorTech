import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase.config";
import type { ClassSession } from "@/lib/data";

const COLLECTION = "classes";

export function useClasses() {
  const [data, setData] = useState<ClassSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTION), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        setData(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as ClassSession));
        setLoading(false);
      },
      (err) => {
        console.error("useClasses error:", err);
        setError(err.message);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  async function add(session: Omit<ClassSession, "id">) {
    await addDoc(collection(db, COLLECTION), {
      ...session,
      createdAt: serverTimestamp(),
    });
  }

  async function update(id: string, changes: Partial<ClassSession>) {
    await updateDoc(doc(db, COLLECTION, id), changes);
  }

  async function remove(id: string) {
    await deleteDoc(doc(db, COLLECTION, id));
  }

  return { data, loading, error, add, update, remove };
}