// Guarda os dados no próprio navegador (localStorage). Nada é enviado pela internet.
(() => {
  const CHAVE = 'meus-gastos-v1';
  const ouvintes = [];
  const ler = () => JSON.parse(localStorage.getItem(CHAVE) || '{}');
  const salvar = (dados) => {
    localStorage.setItem(CHAVE, JSON.stringify(dados));
    ouvintes.forEach((f) => f());
  };
  const ouvir = (f) => { ouvintes.push(f); f(); };
  // Outra aba aberta salvou: atualiza esta também.
  addEventListener('storage', (e) => { if (e.key === CHAVE) ouvintes.forEach((f) => f()); });

  const banco = {
    doc: (caminho) => ({
      set: async (valor) => { const d = ler(); d[caminho] = valor; salvar(d); },
      delete: async () => { const d = ler(); delete d[caminho]; salvar(d); },
      onSnapshot: (f) => ouvir(() => { const d = ler(); f({ exists: caminho in d, data: () => d[caminho] }); }),
    }),
    collection: (nome) => ({
      onSnapshot: (f) => ouvir(() => {
        const d = ler();
        f({ docs: Object.keys(d).filter((k) => k.startsWith(nome + '/'))
          .map((k) => ({ id: k.slice(nome.length + 1), data: () => d[k] })) });
      }),
    }),
  };
  window.claude = {
    use: async () => {
      try { localStorage.setItem(CHAVE + '-teste', '1'); localStorage.removeItem(CHAVE + '-teste'); return banco; }
      catch { return null; }
    },
  };
})();
