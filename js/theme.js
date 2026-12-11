(() => {
  const storageKey = 'portfolio-theme';
  const root = document.documentElement;
  let theme = 'dark';

  try {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') theme = savedTheme;
  } catch (error) {
    console.warn('Preferensi tema tidak dapat dibaca dari penyimpanan browser.', error);
  }

  root.dataset.theme = theme;

  const updateToggle = button => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const english = root.lang === 'en';
    const label = english
      ? (nextTheme === 'light' ? 'light mode' : 'dark mode')
      : (nextTheme === 'light' ? 'mode terang' : 'mode gelap');
    button.setAttribute('aria-label', `${english ? 'Enable' : 'Aktifkan'} ${label}`);
    button.setAttribute('aria-pressed', theme === 'light');
    button.title = `${english ? 'Enable' : 'Aktifkan'} ${label}`;
  };

  const syncSpotifyTheme = () => {
    const spotifyFrame = document.querySelector('#music iframe');
    if (!spotifyFrame) return;

    const spotifyUrl = new URL(spotifyFrame.src);
    const spotifyTheme = '0';
    if (spotifyUrl.searchParams.get('theme') === spotifyTheme) return;

    spotifyUrl.searchParams.set('theme', spotifyTheme);
    spotifyFrame.src = spotifyUrl.toString();
  };

  document.addEventListener('DOMContentLoaded', () => {
    syncSpotifyTheme();

    const button = document.querySelector('#theme-toggle');
    if (!button) return;

    updateToggle(button);
    button.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = theme;
      updateToggle(button);
      syncSpotifyTheme();

      try {
        localStorage.setItem(storageKey, theme);
      } catch (error) {
        console.error('Preferensi tema tidak dapat disimpan di browser.', error);
      }
    });
  }, { once: true });
})();
