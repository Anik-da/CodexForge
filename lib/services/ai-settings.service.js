const SETTINGS_KEY = 'codexforge_ai_settings';

const DEFAULT_SETTINGS = {
  provider: 'openrouter',
  openRouterApiKey: '',
  huggingFaceToken: ''
};

function canUseSessionStorage() {
  return typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined';
}

export const AISettingsService = {
  getSettings() {
    if (!canUseSessionStorage()) return { ...DEFAULT_SETTINGS };

    try {
      const stored = window.sessionStorage.getItem(SETTINGS_KEY);
      const parsed = stored ? JSON.parse(stored) : {};
      return { ...DEFAULT_SETTINGS, ...parsed };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  },

  saveSettings(settings) {
    const nextSettings = { ...DEFAULT_SETTINGS, ...settings };

    if (canUseSessionStorage()) {
      window.sessionStorage.setItem(SETTINGS_KEY, JSON.stringify(nextSettings));
    }

    return nextSettings;
  },

  getOpenRouterApiKey() {
    const storedKey = this.getSettings().openRouterApiKey?.trim();
    return (
      storedKey ||
      process.env.NEXT_PUBLIC_OPENROUTER_API_KEY ||
      ''
    );
  },

  getHuggingFaceToken() {
    const storedToken = this.getSettings().huggingFaceToken?.trim();
    return (
      storedToken ||
      process.env.NEXT_PUBLIC_HUGGINGFACE_TOKEN ||
      process.env.HUGGINGFACE_TOKEN ||
      ''
    );
  }
};
