/**
 * MongoDB Database Service for CodexForge.
 * Manages project collections, user document persistence, and real-time state.
 */

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://anikda9945_db_user:vFXtQ79Ws5bvtHCj@cluster0.mongodb.net/codexforge?retryWrites=true&w=majority';

export class MongoDBService {
  static getUri() {
    return MONGODB_URI;
  }

  /**
   * Persists project document to MongoDB Database via API bridge or direct driver.
   */
  static async saveProject(projectId, projectData) {
    if (!projectId) return;

    try {
      if (typeof window !== 'undefined') {
        // Client-side API sync
        await fetch('/api/projects/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ projectId, ...projectData })
        }).catch(() => {});
      }
    } catch (err) {
      console.warn('[MongoDBService] Background sync warning:', err.message);
    }
  }

  /**
   * Appends log entry to MongoDB project logs collection.
   */
  static async addLog(projectId, agent, message) {
    if (!projectId) return;
    try {
      const logEntry = {
        agent,
        message,
        timestamp: new Date().toISOString()
      };

      if (typeof window !== 'undefined') {
        await fetch('/api/projects/log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ projectId, log: logEntry })
        }).catch(() => {});
      }
    } catch (err) {
      console.warn('[MongoDBService] Log sync warning:', err.message);
    }
  }
}
