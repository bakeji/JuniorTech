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
import type { Resource } from "@/lib/data";

const COLLECTION = "resources";

export function useResources() {
  const [data, setData] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTION), orderBy("uploadedDate", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        setData(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Resource));
        setLoading(false);
      },
      (err) => {
        console.error("useResources error:", err);
        setError(err.message);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  async function add(resource: Omit<Resource, "id">) {
    await addDoc(collection(db, COLLECTION), {
      ...resource,
      createdAt: serverTimestamp(),
    });
  }

  async function update(id: string, changes: Partial<Resource>) {
    await updateDoc(doc(db, COLLECTION, id), changes);
  }

  async function remove(id: string) {
    await deleteDoc(doc(db, COLLECTION, id));
  }

  return { data, loading, error, add, update, remove };
}