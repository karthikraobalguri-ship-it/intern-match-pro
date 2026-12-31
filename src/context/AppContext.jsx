import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { isProfileCreated } from '@/utils/matching';

const STORAGE_KEY = 'internmatch_state_v1';

const DEFAULT_USER = {
  id: 'demo-user-1',
  name: 'Alex Student',
  email: 'alex.student@example.com',
};

const defaultState = {
  user: null,
  profile: null,
  savedIds: [],
  applications: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      user: parsed.user ?? null,
      profile: parsed.profile ?? null,
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
    };
  } catch {
    return defaultState;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const login = ({ email, name }) => {
    const displayName =
      name?.trim() ||
      (email
        ? email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase())
        : DEFAULT_USER.name);

    setState((prev) => ({
      ...prev,
      user: {
        id: 'user-' + Date.now(),
        name: displayName,
        email: email?.trim() || DEFAULT_USER.email,
      },
    }));
  };

  const loginWithGoogle = () => {
    setState((prev) => ({
      ...prev,
      user: prev.user || DEFAULT_USER,
    }));
  };

  const register = ({ name, email }) => {
    setState((prev) => ({
      ...prev,
      user: {
        id: 'user-' + Date.now(),
        name: name?.trim() || DEFAULT_USER.name,
        email: email?.trim() || DEFAULT_USER.email,
      },
      profile: null,
    }));
  };

  const logout = () => {
    setState((prev) => ({
      ...prev,
      user: null,
    }));
  };

  const saveProfile = (profileData) => {
    setState((prev) => ({
      ...prev,
      user: prev.user
        ? {
            ...prev.user,
            name: profileData.name?.trim() || prev.user.name,
            email: profileData.email?.trim() || prev.user.email,
          }
        : prev.user,
      profile: {
        ...profileData,
        completed: true,
        updatedAt: new Date().toISOString(),
      },
    }));
  };

  const toggleSaved = (internshipId) => {
    setState((prev) => {
      const exists = prev.savedIds.includes(internshipId);
      return {
        ...prev,
        savedIds: exists
          ? prev.savedIds.filter((id) => id !== internshipId)
          : [internshipId, ...prev.savedIds],
      };
    });
  };

  const recordApplication = (internship) => {
    setState((prev) => {
      const already = prev.applications.find((a) => a.internshipId === internship.id);
      if (already) return prev;
      return {
        ...prev,
        applications: [
          {
            id: 'app-' + Date.now(),
            internshipId: internship.id,
            status: 'Applied',
            appliedAt: new Date().toISOString(),
            notes: '',
          },
          ...prev.applications,
        ],
      };
    });
  };

  const updateApplicationStatus = (internshipId, status) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((app) =>
        app.internshipId === internshipId ? { ...app, status } : app
      ),
    }));
  };

  const updateApplicationNotes = (internshipId, notes) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((app) =>
        app.internshipId === internshipId ? { ...app, notes } : app
      ),
    }));
  };

  const removeApplication = (internshipId) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.filter((app) => app.internshipId !== internshipId),
    }));
  };

  const hasProfile = useMemo(() => isProfileCreated(state.profile), [state.profile]);

  const value = {
    user: state.user,
    profile: state.profile,
    hasProfile,
    savedIds: state.savedIds,
    applications: state.applications,
    login,
    loginWithGoogle,
    register,
    logout,
    saveProfile,
    toggleSaved,
    recordApplication,
    updateApplicationStatus,
    updateApplicationNotes,
    removeApplication,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
