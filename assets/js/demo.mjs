import { alterar } from './cardapio.mjs';

export async function abrirDemo(projeto, originais) {
  const chave = 'demo-v1:' + projeto;
  const ler = (sufixo) => sessionStorage.getItem(chave + sufixo);
  const salvar = (sufixo, valor) => sessionStorage.setItem(chave + sufixo, valor);
  let token = ler(':id');
  let remoto = !!document.querySelector('meta[name="portfolio-api"]');
  let estado = originais;
  let fila = Promise.resolve();
  let versao = 0;
  if (!token) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (n) =>
      n.toString(16).padStart(2, '0')
    ).join('');
    salvar(':id', token);
  }

  async function solicitar(mudanca) {
    const r = await fetch('/api/demo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projeto, token, versao, mudanca }),
      signal: AbortSignal.timeout(8000),
    });
    const json = await r.json();
    if (json.local) throw new Error('Modo local');
    if (!r.ok) throw new Error(json.erro || 'Não foi possível salvar. Tente novamente.');
    versao = json.versao;
    return json.estado ?? originais;
  }

  if (ler(':local')) remoto = false;
  if (remoto && ler(':remoto')) {
    try {
      estado = await solicitar();
      if (versao === 0) {
        sessionStorage.removeItem(chave + ':id');
        sessionStorage.removeItem(chave + ':remoto');
        return abrirDemo(projeto, originais);
      }
    } catch {
      remoto = false;
    }
  }
  if (!remoto || !ler(':remoto')) estado = JSON.parse(ler(':local') || 'null') || originais;

  function informar() {
    for (const aviso of document.querySelectorAll('[data-demo]')) {
      aviso.textContent = remoto
        ? 'Demonstração · Sessão temporária. Fotos só nesta aba. Use dados fictícios.'
        : 'Demonstração local · Dados e fotos só nesta aba. Use dados fictícios.';
    }
  }
  informar();

  // Sair do painel para o cardápio e recarregar preservam a mesma sessão.
  const pasta = new URL('./', location.href).href;
  window.navigation?.addEventListener('navigate', (evento) => {
    if (evento.downloadRequest != null || evento.destination.url.startsWith(pasta)) return;
    if (ler(':id') !== token) return;
    if (remoto && ler(':remoto')) {
      fetch('/api/demo', {
        method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projeto, token, mudanca: { acao: 'restaurar' } }),
      }).catch(() => {});
    }
    for (const k of Object.keys(sessionStorage))
      if (k.startsWith(chave + ':')) sessionStorage.removeItem(k);
  });

  function mudar(mudanca) {
    const proxima = fila.then(async () => {
      const novo = alterar(estado, projeto, mudanca);
      if (remoto) {
        try {
          estado = await solicitar(mudanca);
          salvar(':remoto', '1');
          return;
        } catch (erro) {
          if (ler(':remoto') || erro.message !== 'Modo local') throw erro;
          remoto = false;
          informar();
        }
      }
      salvar(':local', JSON.stringify(novo));
      estado = novo;
    });
    fila = proxima.catch(() => {});
    return proxima;
  }

  async function restaurar() {
    if (!confirm('Restaurar o cardápio original e descartar suas alterações nesta demonstração?')) return;
    await fila;
    try {
      if (remoto && ler(':remoto')) await solicitar({ acao: 'restaurar' });
      for (const k of Object.keys(sessionStorage))
        if (k.startsWith(chave + ':')) sessionStorage.removeItem(k);
      location.reload();
    } catch (e) {
      alert(e.message);
    }
  }
  document.querySelector('[data-restaurar]')?.addEventListener('click', restaurar);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) location.reload();
  });

  async function foto(arquivo) {
    if (!/^image\/(jpeg|webp|png)$/i.test(arquivo.type) || arquivo.size > 8 * 1024 ** 2)
      throw new Error('Escolha uma foto JPG, PNG ou WebP de até 8 MB.');
    const bitmap = await createImageBitmap(arquivo);
    const escala = Math.min(1, 1000 / Math.max(bitmap.width, bitmap.height));
    const tela = document.createElement('canvas');
    tela.width = Math.max(1, Math.round(bitmap.width * escala));
    tela.height = Math.max(1, Math.round(bitmap.height * escala));
    tela.getContext('2d').drawImage(bitmap, 0, 0, tela.width, tela.height);
    bitmap.close();
    const id = 'foto-' + crypto.randomUUID();
    try {
      salvar(':' + id, tela.toDataURL('image/webp', 0.8));
    } catch {
      throw new Error('Espaço insuficiente. Restaure a demonstração para adicionar fotos.');
    }
    return id;
  }

  function imagem(id) {
    return id?.startsWith('foto-') ? ler(':' + id) || '' : id;
  }
  return {
    get dados() {
      return structuredClone(estado);
    },
    mudar,
    foto,
    imagem,
    restaurar,
  };
}
