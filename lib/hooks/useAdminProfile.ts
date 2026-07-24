import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from "firebase/auth";
import { doc, onSnapshot, updateDoc } from "firebase/firestore";
import { app, db } from "@/lib/firebase.config";

export type AdminProfile = {
  uid: string;
  email: string;
  name: string;
};

export function useAdminProfile() {
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const auth = getAuth(app);

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setProfile(null);
        setLoading(false);
        return;
      }

      const unsubscribeSnapshot = onSnapshot(
        doc(db, "admins", user.uid),
        (snap) => {
          if (!snap.exists()) {
            setProfile(null);
            setLoading(false);
            return;
          }
          const data = snap.data();
          setProfile({ uid: user.uid, email: data.email, name: data.name ?? "" });
          setLoading(false);
        },
        (err) => {
          console.error("useAdminProfile error:", err);
          setError(err.message);
          setLoading(false);
        }
      );

      return unsubscribeSnapshot;
    });

    return unsubscribeAuth;
  }, []);

  async function updateName(name: string) {
    const auth = getAuth(app);
    if (!auth.currentUser) throw new Error("Not signed in");
    await updateDoc(doc(db, "admins", auth.currentUser.uid), { name });
  }

  async function changePassword(currentPassword: string, newPassword: string) {
    const auth = getAuth(app);
    const user = auth.currentUser;
    if (!user || !user.email) throw new Error("Not signed in");

    // Firebase requires a recent sign-in before allowing a password change
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    await reauthenticateWithCredential(user, credential);
    await updatePassword(user, newPassword);
  }

  return { profile, loading, error, updateName, changePassword };
}