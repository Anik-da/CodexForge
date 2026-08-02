import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/client';

/**
 * Domain service for managing user profile documents and settings in Firestore.
 */
export class UserService {
  /**
   * Ensures user profile document exists in `users/{userId}` collection.
   */
  static async syncUserProfile(user) {
    if (!user || !user.uid) return null;

    const userRef = doc(db, 'users', user.uid);
    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      const newUserProfile = {
        uid: user.uid,
        email: user.email || 'guest@codexforge.io',
        displayName: user.displayName || user.email?.split('@')[0] || 'Engineer',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        role: 'Enterprise Member',
        settings: {
          theme: 'dark',
          notificationsEnabled: true,
          defaultModel: 'huggingface'
        }
      };
      await setDoc(userRef, newUserProfile);
      return newUserProfile;
    } else {
      await setDoc(userRef, { updatedAt: serverTimestamp() }, { merge: true });
      return snapshot.data();
    }
  }

  /**
   * Updates user settings in Firestore.
   */
  static async updateUserSettings(userId, settingsData) {
    if (!userId) return;
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
      settings: settingsData,
      updatedAt: serverTimestamp()
    }, { merge: true });
  }
}
