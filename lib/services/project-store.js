import { FirebaseService } from './firebase.service';
import { MongoDBService } from './mongodb.service';

/**
 * Client-side project store with localStorage persistence and reactive updates.
 */

const STORAGE_KEY = 'codexforge_projects';
const projectListeners = new Map();
const allProjectListeners = new Set();

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function loadFromStorage() {
  if (!canUseStorage()) return {};

  try {
    const data = window.localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

let saveTimeout = null;

function saveToStorage(nextProjects) {
  if (!canUseStorage()) return;

  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }

  saveTimeout = setTimeout(() => {
    try {
      // Prune old projects if total projects exceed 20 to prevent localStorage quota crash
      const keys = Object.keys(nextProjects);
      if (keys.length > 20) {
        const sortedKeys = keys.sort((a, b) => new Date(nextProjects[a]?.createdAt || 0) - new Date(nextProjects[b]?.createdAt || 0));
        while (sortedKeys.length > 20) {
          const oldestKey = sortedKeys.shift();
          delete nextProjects[oldestKey];
        }
      }

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProjects));
    } catch (error) {
      console.warn('[ProjectStore] Storage quota warning, auto-pruning local storage.', error);
      try {
        // Fallback: prune to 5 projects on quota error
        const keys = Object.keys(nextProjects);
        if (keys.length > 5) {
          const sortedKeys = keys.sort((a, b) => new Date(nextProjects[a]?.createdAt || 0) - new Date(nextProjects[b]?.createdAt || 0));
          while (sortedKeys.length > 5) {
            delete nextProjects[sortedKeys.shift()];
          }
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProjects));
        }
      } catch (e) {
        console.error('[ProjectStore] LocalStorage write bypass:', e);
      }
    }
  }, 150);
}

function cloneProject(id, project) {
  if (!project) return null;

  return {
    id,
    ...project,
    logs: [...(project.logs || []).slice(-100)],
    agentResults: { ...(project.agentResults || {}) },
    interAgentMessages: [...(project.interAgentMessages || [])]
  };
}

function getProjectsForUser(userId) {
  return Object.entries(projects)
    .filter(([, project]) => project && (!userId || project.userId === userId))
    .map(([id, project]) => cloneProject(id, project))
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

function notifyListeners(projectId) {
  const project = cloneProject(projectId, projects[projectId]);
  const subscribers = projectListeners.get(projectId) || new Set();

  subscribers.forEach((callback) => {
    try {
      callback(project);
    } catch (error) {
      console.error('[ProjectStore] Project listener failed.', error);
    }
  });

  allProjectListeners.forEach(({ userId, callback }) => {
    try {
      callback(getProjectsForUser(userId));
    } catch (error) {
      console.error('[ProjectStore] Project list listener failed.', error);
    }
  });
}

let projects = loadFromStorage();

export const ProjectStore = {
  createProject(data) {
    const id = `proj_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const timestamp = new Date().toISOString();

    const newProject = {
      ...data,
      createdAt: timestamp,
      updatedAt: timestamp,
      agentResults: {},
      logs: [],
      currentAgent: null,
      evaluation: null,
      interAgentMessages: [],
      status: 'initializing'
    };

    projects[id] = newProject;

    saveToStorage(projects);
    notifyListeners(id);

    // Sync to Cloud Firestore & MongoDB Database
    FirebaseService.updateProject(id, newProject).catch(() => {});
    MongoDBService.saveProject(id, newProject).catch(() => {});

    return id;
  },

  updateProject(projectId, updateData) {
    if (!projectId) return null;

    if (!projects[projectId]) {
      projects[projectId] = {
        id: projectId,
        prompt: 'Autonomous AI Web Application Workspace',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        agentResults: {},
        logs: [],
        currentAgent: null,
        evaluation: null,
        interAgentMessages: [],
        status: 'initializing'
      };
    }

    projects[projectId] = {
      ...projects[projectId],
      ...updateData,
      updatedAt: new Date().toISOString()
    };

    saveToStorage(projects);
    notifyListeners(projectId);

    // Sync updates to Cloud Firestore & MongoDB Database
    FirebaseService.updateProject(projectId, updateData).catch(() => {});
    MongoDBService.saveProject(projectId, updateData).catch(() => {});

    return this.getProject(projectId);
  },

  addLog(projectId, agent, message) {
    const project = projects[projectId];
    if (!project) return null;

    const updatedLogs = [
      ...(project.logs || []),
      { timestamp: new Date().toISOString(), agent, message }
    ].slice(-100);

    projects[projectId] = {
      ...project,
      logs: updatedLogs,
      updatedAt: new Date().toISOString()
    };

    saveToStorage(projects);
    notifyListeners(projectId);
    return this.getProject(projectId);
  },

  getProject(projectId) {
    return projectId ? cloneProject(projectId, projects[projectId]) : null;
  },

  getProjectsByUser(userId) {
    return getProjectsForUser(userId);
  },

  onProject(projectId, callback) {
    if (!projectId || typeof callback !== 'function') return () => {};

    if (!projectListeners.has(projectId)) projectListeners.set(projectId, new Set());
    projectListeners.get(projectId).add(callback);
    callback(this.getProject(projectId));

    return () => {
      const subscribers = projectListeners.get(projectId);
      subscribers?.delete(callback);
      if (subscribers?.size === 0) projectListeners.delete(projectId);
    };
  },

  onAllProjects(userIdOrCallback, possibleCallback) {
    const userId = typeof userIdOrCallback === 'string' ? userIdOrCallback : undefined;
    const callback = typeof userIdOrCallback === 'function' ? userIdOrCallback : possibleCallback;
    if (typeof callback !== 'function') return () => {};

    const subscription = { userId, callback };
    allProjectListeners.add(subscription);
    callback(getProjectsForUser(userId));

    return () => allProjectListeners.delete(subscription);
  },

  deleteProject(projectId) {
    if (!projectId || !projects[projectId]) return false;

    delete projects[projectId];
    saveToStorage(projects);
    notifyListeners(projectId);
    return true;
  }
};
