/* Somente demonstração: não protege arquivos publicados nem dados. */
(() => {
  const key = 'predix-demo-jj-session-v7';
  const user = 'manutencaoJJ';
  const password = 'manut123';
  window.PredixDemoAuth = {
    active() {
      try { return sessionStorage.getItem(key) === 'yes'; } catch { return false; }
    },
    login(u,p) {
      if (u.trim() !== user || p !== password) return false;
      sessionStorage.setItem(key,'yes');
      return true;
    },
    logout() { sessionStorage.removeItem(key); }
  };
})();
