import { useLocalStorage } from "@vueuse/core";
import { defineStore, skipHydrate } from "pinia";
import { computed, watch } from "vue";

import {
  DEFAULT_FRAMEWORK,
  DEFAULT_THEME,
  FRAMEWORK_KEY,
  FRAMEWORKS,
  THEME_KEY,
  applyTheme,
  frameworkOf,
  type FrameworkId,
  type Theme,
} from "@docs/model";

export const usePreferencesStore = defineStore("docs/preferences", () => {
  const options = { initOnMounted: true, mergeDefaults: true };
  const theme = useLocalStorage<Theme>(
    THEME_KEY,
    { ...DEFAULT_THEME },
    options,
  );
  const stored = useLocalStorage<FrameworkId>(
    FRAMEWORK_KEY,
    DEFAULT_FRAMEWORK,
    {
      initOnMounted: true,
    },
  );

  const framework = computed(() =>
    FRAMEWORKS.some((f) => f.id === stored.value)
      ? stored.value
      : DEFAULT_FRAMEWORK,
  );
  const current = computed(() => frameworkOf(framework.value));

  const setFramework = (id: FrameworkId) => {
    stored.value = id;
  };

  const setTheme = (next: Partial<Theme>) => {
    theme.value = { ...theme.value, ...next };
  };

  const resetTheme = () => {
    theme.value = { ...DEFAULT_THEME };
  };

  if (import.meta.client) {
    watch(theme, (next) => applyTheme(document.documentElement, next), {
      deep: true,
    });
  }

  return {
    theme: skipHydrate(theme),
    framework,
    current,
    setFramework,
    setTheme,
    resetTheme,
  };
});
