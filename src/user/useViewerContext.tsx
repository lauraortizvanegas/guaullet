import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY_PREFIX = 'userData:localSettings:';

type LocalSettingKey = 'localSettingExample';

type ViewerContext = Readonly<{
  user: Readonly<{
    id: string;
  }>;
}>;

const [ViewerContext, useViewerContext] = createContextHook(() => {
  const router = useRouter();

  const [viewerContext, setViewerContext] = useState<ViewerContext | null>(null);
  const [settingsCache, setSettingsCache] = useState<Record<string, string>>({});

  const user = viewerContext?.user;
  const storageKey = user?.id ? `${STORAGE_KEY_PREFIX}${user.id}` : null;

  // Hydrate cache from AsyncStorage when user changes
  useEffect(() => {
    if (!storageKey) {
      setSettingsCache({});
      return;
    }
    let cancelled = false;
    AsyncStorage.getItem(storageKey)
      .then((raw) => {
        if (cancelled) return;
        try {
          setSettingsCache((raw && JSON.parse(raw)) || {});
        } catch {
          setSettingsCache({});
        }
      })
      .catch(() => setSettingsCache({}));
    return () => {
      cancelled = true;
    };
  }, [storageKey]);

  const login = useCallback(async () => {
    // Implement your login logic here.
    setViewerContext({
      user: { id: '4' },
    });
    router.replace('/');
  }, [router]);

  const logout = useCallback(async () => {
    // Implement your logout logic here.
    setViewerContext(null);
    router.replace('/');
  }, [router]);

  const getLocalSetting = useCallback(
    (name: LocalSettingKey) => {
      return settingsCache[name] ?? null;
    },
    [settingsCache],
  );

  const setLocalSetting = useCallback(
    (name: LocalSettingKey, value: string | null) => {
      if (!storageKey) return;
      setSettingsCache((prev) => {
        const next = { ...prev };
        if (value == null) {
          delete next[name];
        } else {
          next[name] = value;
        }
        AsyncStorage.setItem(storageKey, JSON.stringify(next)).catch(() => {});
        return next;
      });
    },
    [storageKey],
  );

  return {
    getLocalSetting,
    isAuthenticated: !!user,
    login,
    logout,
    setLocalSetting,
    user,
  };
});

export function useLocalSettings() {
  const { getLocalSetting, setLocalSetting } = useViewerContext();
  return [getLocalSetting, setLocalSetting] as const;
}

export { ViewerContext };
export default useViewerContext;
