export function banco(env) {
  const url = env.PORTFOLIO_SUPABASE_URL?.replace(/\/$/, '');
  const chave = env.PORTFOLIO_SUPABASE_SECRET;
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || !chave?.startsWith('sb_secret_')) return null;

  // A URL, as tabelas e os filtros são definidos no servidor. Nunca encaminhar a consulta do navegador.
  async function rest(caminho, method = 'GET', body, prefer) {
    const headers = { apikey: chave, 'Content-Type': 'application/json' };
    if (prefer) headers.Prefer = prefer;
    const r = await fetch(url + '/rest/v1/' + caminho, {
      method,
      headers,
      body: JSON.stringify(body),
      redirect: 'error',
      signal: AbortSignal.timeout(6000),
    });
    if (r.status === 409 && caminho === 'portfolio_demos') return [];
    if (!r.ok) throw new Error('Falha na persistência (' + r.status + ')');
    const texto = await r.text();
    return texto ? JSON.parse(texto) : null;
  }
  const registro = (tabela, id) => 'portfolio_' + tabela + '?chave=eq.' + id;
  return {
    limitar: (id, segundos) => rest('rpc/portfolio_limitar', 'POST', { p_chave: id, p_segundos: segundos }),
    async ler(tabela, id) {
      const [linha] = await rest(registro(tabela, id));
      return linha && Date.parse(linha.expira) > Date.now() ? linha : null;
    },
    apagar: (tabela, id) => rest(registro(tabela, id), 'DELETE'),
    async salvar(tabela, linha) {
      const versao = linha.versao;
      const resultado =
        versao > 1
          ? await rest(
              registro(tabela, linha.chave) + '&versao=eq.' + (versao - 1),
              'PATCH',
              linha,
              'return=representation'
            )
          : await rest('portfolio_' + tabela, 'POST', linha, 'return=representation');
      return !!resultado.length;
    },
  };
}
