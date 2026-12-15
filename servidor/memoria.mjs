// Usado apenas em testes e no servidor de desenvolvimento.
export function memoria() {
  const registros = new Map();
  return {
    limitar(id, segundos) {
      let limite = registros.get(id);
      if (!limite || limite.expira < Date.now()) {
        limite = { expira: Date.now() + segundos * 1000, n: 0 };
        registros.set(id, limite);
      }
      return ++limite.n;
    },
    ler(tabela, id) {
      const r = registros.get(tabela + id);
      return r && Date.parse(r.expira) > Date.now() ? r : null;
    },
    salvar(tabela, linha) {
      const anterior = this.ler(tabela, linha.chave);
      if (linha.versao && (anterior?.versao || 0) !== linha.versao - 1) return false;
      registros.set(tabela + linha.chave, linha);
      return true;
    },
    apagar(tabela, id) {
      registros.delete(tabela + id);
    },
  };
}
