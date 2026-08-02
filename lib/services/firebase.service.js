import { doc, getDoc, setDoc, arrayUnion } from 'firebase/firestore';
import { ref, update, push } from 'firebase/database';
import { db, rtdb } from '../firebase/client';

/**
 * Domain service for managing Firestore project documents and real-time state.
 */
export class FirebaseService {
  /**
   * Updates project document attributes directly in Firestore and Realtime Database with merge support.
   */
  static async updateProject(projectId, updateData) {
    if (!projectId) return;

    // 1. Sync to Cloud Firestore
    if (db) {
      try {
        const projectRef = doc(db, 'projects', projectId);
        const payload = { ...updateData, updatedAt: new Date().toISOString() };
        delete payload.projectId;

        if (payload.log) {
          const logEntry = payload.log;
          delete payload.log;
          await setDoc(projectRef, {
            ...payload,
            logs: arrayUnion(logEntry)
          }, { merge: true });
        } else {
          await setDoc(projectRef, payload, { merge: true });
        }
      } catch (err) {
        console.warn('[FirebaseService] Firestore update failed:', err.message);
      }
    }

    // 2. Sync to Realtime Database
    if (rtdb) {
      try {
        const projectRef = ref(rtdb, `projects/${projectId}`);
        const payload = { ...updateData, updatedAt: new Date().toISOString() };
        delete payload.projectId;

        if (payload.log) {
          const logEntry = payload.log;
          delete payload.log;
          await update(projectRef, payload);
          const logsRef = ref(rtdb, `projects/${projectId}/logs`);
          await push(logsRef, logEntry);
        } else {
          await update(projectRef, payload);
        }
      } catch (err) {
        console.warn('[FirebaseService] RTDB update failed:', err.message);
      }
    }
  }

  /**
   * Fetches a project by its unique ID.
   */
  static async getProject(projectId) {
    if (!db || !projectId) return null;
    try {
      const projectRef = doc(db, 'projects', projectId);
      const snapshot = await getDoc(projectRef);
      if (!snapshot.exists()) return null;
      return { id: snapshot.id, ...snapshot.data() };
    } catch {
      return null;
    }
  }

  /**
   * Adds a structured log message to a project's log array.
   */
  static async addLog(projectId, agent, message) {
    await this.updateProject(projectId, {
      log: {
        timestamp: new Date().toISOString(),
        agent,
        message
      }
    });
  }
}
