/* Autenticação local provisória. Não protege arquivos públicos do GitHub Pages. */
(() => {
  'use strict';
  const key = 'predix-portal-session-v8';
  const accounts = [
    {user:'manutencaoJJ',password:'manut123',customer:'jj-thomazi'},
    {user:'Demonstracao',password:'demo123',customer:'demonstracao'}
  ];
  function customer() {
    try {
      const c=sessionStorage.getItem(key);
      return accounts.some(a=>a.customer===c)?c:null;
    } catch {return null;}
  }
  window.PredixDemoAuth = {
    customer,
    active(expected) {const c=customer();return !!c&&(!expected||c===expected);},
    target() {const c=customer();return c?c+'/index.html':null;},
    login(u,p) {
      const match=accounts.find(a=>String(u).trim()===a.user&&p===a.password);
      if(!match)return false;
      sessionStorage.setItem(key,match.customer);
      return true;
    },
    logout() {sessionStorage.removeItem(key);sessionStorage.removeItem('predix-demo-jj-session-v7');}
  };
})();
