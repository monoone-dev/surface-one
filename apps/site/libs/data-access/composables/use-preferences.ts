import { storeToRefs } from "pinia";

import { usePreferencesStore } from "../stores/preferences.store";

export const usePreferences = () => {
  const store = usePreferencesStore();
  const { theme, framework, current } = storeToRefs(store);

  return {
    theme,
    framework,
    current,
    setFramework: store.setFramework,
    setTheme: store.setTheme,
    resetTheme: store.resetTheme,
  };
};
