// Config opcional: preencha para sincronizar o histórico com o Supabase (setup no README)
const SUPABASE_URL = 'https://fsiitdyznwylnaqzvalv.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ZypJKb0ESooq5A39U4a4LA_ovPChmLM';

// Fase 2 da OLISP, Nível 1 (6º e 7º anos): 20 questões em 1h20, feita on-line na escola.
const DATA_PROVA = new Date(2026, 7, 27);
const MINUTOS_PROVA = 80;

const GEN_LABEL = {
  noticia:'📰 Notícia', anuncio:'📣 Anúncio', fabula:'📖 Fábula',
  reportagem:'🗞️ Reportagem', tirinha:'🗯️ Tirinha', poema:'🪶 Poema',
  cronica:'✒️ Crônica', infografico:'📊 Infográfico', carta:'✉️ Carta do leitor',
  artigo:'🗣️ Artigo de opinião', verbete:'📚 Verbete', regulamento:'📋 Regulamento'
};

const MODOS = {
  treino: { id:'treino', nome:'Treino rápido', icone:'💪', tempoLimite:null,  feedbackNaHora:true  },
  prova:  { id:'prova',  nome:'Modo Prova',    icone:'🚀', tempoLimite:MINUTOS_PROVA*60, feedbackNaHora:false }
};

// O Modo Prova abre quando o treino já virou rotina: sem isso, o formato completo assusta.
const REGRA_DESBLOQUEIO = { treinos:5, media:8 };

// Aparece no fim da tela inicial. Troque à vontade; {nome} vira o nome salvo.
// O afeto fica aqui: o rodapé logo abaixo é só o aviso técnico, pra um não repetir o outro.
const RECADO_DO_TIO = '{nome}, a gente tem um orgulho enorme de você. ' +
  'E guarda bem isso: quando você foca e se concentra, você conquista o que quiser na vida. ' +
  'Essa prova aqui é só o começo.';

// Medalhas calculadas do histórico dela. As duas últimas só saem no Modo Prova, de propósito.
const CONQUISTAS = [
  { icone:'🌱', nome:'Primeiro treino', comoGanha:'Fazer o primeiro treino',        ganhou:d => d.treinos >= 1 },
  { icone:'🔥', nome:'5 treinos',       comoGanha:'Chegar a 5 treinos',             ganhou:d => d.treinos >= 5 },
  { icone:'💯', nome:'Nota cheia',      comoGanha:'Acertar um treino inteiro',      ganhou:d => d.perfeitos >= 1 },
  { icone:'📈', nome:'Média 8+',        comoGanha:'Manter média 8',                 ganhou:d => d.media >= 8 },
  { icone:'⚡', nome:'Raio',            comoGanha:'Treino em 1 min',                ganhou:d => d.melhorTempo !== null && d.melhorTempo < 60 },
  { icone:'🚀', nome:'Prova completa',  comoGanha:'Fazer uma prova',                ganhou:d => d.provas >= 1 },
  { icone:'🏅', nome:'Nível medalha',   comoGanha:'18+ na prova',                   ganhou:d => d.melhorProva >= 18 }
];

// Tentativas que a Maria Eduarda já fez e ficaram salvas no Supabase. Ficam aqui para o
// histórico e as conquistas dela aparecerem em qualquer aparelho, já que a página grava
// no banco mas não lê de volta (não existe policy de leitura para o anon, de propósito).
const HISTORICO_SEMENTE = [
  { data:'2026-08-01T19:14:27Z', modo:'treino', acertos:8,  total:10, tempoSegundos:166, porGenero:{ noticia:{acertos:3,total:3}, anuncio:{acertos:2,total:3}, fabula:{acertos:3,total:4} } },
  { data:'2026-08-08T19:38:59Z', modo:'treino', acertos:9,  total:10, tempoSegundos:94,  porGenero:{ noticia:{acertos:3,total:3}, anuncio:{acertos:3,total:3}, fabula:{acertos:3,total:4} } },
  { data:'2026-08-09T21:55:00Z', modo:'treino', acertos:7,  total:10, tempoSegundos:78,  porGenero:{ noticia:{acertos:2,total:3}, anuncio:{acertos:3,total:3}, fabula:{acertos:2,total:4} } },
  { data:'2026-08-09T21:56:19Z', modo:'treino', acertos:8,  total:10, tempoSegundos:54,  porGenero:{ noticia:{acertos:2,total:3}, anuncio:{acertos:2,total:3}, fabula:{acertos:4,total:4} } },
  { data:'2026-08-09T21:58:00Z', modo:'treino', acertos:9,  total:10, tempoSegundos:92,  porGenero:{ noticia:{acertos:3,total:3}, anuncio:{acertos:2,total:3}, fabula:{acertos:4,total:4} } },
  { data:'2026-08-09T21:59:52Z', modo:'treino', acertos:8,  total:10, tempoSegundos:64,  porGenero:{ noticia:{acertos:2,total:3}, anuncio:{acertos:3,total:3}, fabula:{acertos:3,total:4} } },
  { data:'2026-08-09T22:00:37Z', modo:'treino', acertos:10, total:10, tempoSegundos:39,  porGenero:{ noticia:{acertos:3,total:3}, anuncio:{acertos:3,total:3}, fabula:{acertos:4,total:4} } },
  { data:'2026-08-12T02:02:24Z', modo:'treino', acertos:9,  total:10, tempoSegundos:101, porGenero:{ noticia:{acertos:2,total:3}, anuncio:{acertos:3,total:3}, fabula:{acertos:4,total:4} } }
];

const state = {
  screen:'inicio',
  modo:'treino',
  current:0,
  marcadas:[],
  perguntas:[],
  textosAtuais:[],
  inicio:null,
  fim:null,
  encerradaPorTempo:false,
  salva:false,
  nomeTemp:''
};

const HIST_KEY = 'olisp_treino_historico_v1';
const NOME_KEY = 'olisp_nome';

/* ------------------------------------------------------------------ histórico */

async function sincronizarSupabase(registro){
  if(!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return;
  const base = {
    nome: registro.nome,
    acertos: registro.acertos,
    total: registro.total,
    tempo_segundos: registro.tempoSegundos,
    por_genero: registro.porGenero
  };
  // chaves sb_publishable_ não são JWT; só o header apikey, Authorization é rejeitado
  const enviar = corpo => fetch(SUPABASE_URL + '/rest/v1/tentativas', {
    method:'POST',
    headers:{
      'Content-Type':'application/json',
      'apikey': SUPABASE_PUBLISHABLE_KEY,
      'Prefer':'return=minimal'
    },
    body: JSON.stringify(corpo)
  });
  try{
    const res = await enviar({ ...base, modo: registro.modo });
    // sem a coluna `modo` na tabela o Postgrest devolve 400: reenvia no formato antigo
    if(!res.ok) await enviar(base);
  }catch(e){ /* falha silenciosa: sincronização é bônus, não pode travar o treino */ }
}
function salvarHistorico(registro){
  try{
    const atual = JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
    atual.push(registro);
    localStorage.setItem(HIST_KEY, JSON.stringify(atual));
  }catch(e){ /* navegador pode bloquear localStorage; segue sem quebrar o treino */ }
  sincronizarSupabase(registro);
}
function lerHistorico(){
  try{ return JSON.parse(localStorage.getItem(HIST_KEY) || '[]'); }
  catch(e){ return []; }
}
// mesma tentativa gravada aqui e no Supabase: mesma hora, mesmo placar, mesma duração
function chaveTentativa(r){ return (r.data||'').slice(0,13) + '|' + r.acertos + '|' + r.tempoSegundos; }

function historicoCompleto(){
  const locais = lerHistorico() || [];
  const jaTem = new Set(locais.map(chaveTentativa));
  return HISTORICO_SEMENTE.filter(r => !jaTem.has(chaveTentativa(r)))
    .concat(locais)
    .map(r => ({ modo:'treino', ...r }))
    .sort((a,b) => new Date(a.data) - new Date(b.data));
}
function resumoDesempenho(){
  const h = historicoCompleto();
  const acertos  = h.reduce((s,r) => s + r.acertos, 0);
  const questoes = h.reduce((s,r) => s + r.total, 0);
  const treinos  = h.filter(r => r.modo !== 'prova');
  const provas   = h.filter(r => r.modo === 'prova');
  const tempos   = treinos.map(r => r.tempoSegundos).filter(t => typeof t === 'number');
  return {
    treinos: h.length,
    acertos, questoes,
    media: questoes ? (acertos / questoes) * 10 : 0,
    perfeitos: h.filter(r => r.acertos === r.total).length,
    provas: provas.length,
    melhorTempo: tempos.length ? Math.min(...tempos) : null,
    melhorProva: provas.length ? Math.max(...provas.map(r => r.acertos)) : 0
  };
}
function saudacao(){
  const h = new Date().getHours();
  if(h < 12) return 'Bom dia';
  if(h < 18) return 'Boa tarde';
  return 'Boa noite';
}
// mantém nome composto inteiro ("Maria Eduarda"), encurta só se for comprido demais
function nomeCurto(){
  const n = (lerNome() || '').trim();
  if(!n) return 'Campeã';
  return n.length <= 18 ? n : n.split(/\s+/)[0];
}
function provaDesbloqueada(){
  const d = resumoDesempenho();
  return d.treinos >= REGRA_DESBLOQUEIO.treinos && d.media >= REGRA_DESBLOQUEIO.media;
}

function lerNome(){ try{ return localStorage.getItem(NOME_KEY) || ''; }catch(e){ return ''; } }
function salvarNome(n){ try{ localStorage.setItem(NOME_KEY, n); }catch(e){} }

/* --------------------------------------------------------------------- utils */

function escapeHtml(str){
  return String(str).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function embaralhar(lista){
  const a = [...lista];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}
function formatarTempo(segundos){
  const m = Math.floor(segundos/60);
  const s = segundos % 60;
  return m + 'min ' + String(s).padStart(2,'0') + 's';
}
function formatarCronometro(segundos){
  const h = Math.floor(segundos/3600);
  const m = Math.floor((segundos%3600)/60);
  const s = segundos % 60;
  const mm = String(m).padStart(2,'0'), ss = String(s).padStart(2,'0');
  return h > 0 ? h + ':' + mm + ':' + ss : mm + ':' + ss;
}
function numeroBonito(n){ return n.toFixed(1).replace('.', ','); }
function diasParaProva(){
  const agora = new Date();
  const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
  return Math.round((DATA_PROVA - hoje) / 86400000);
}
function letraOpcao(i){ return String.fromCharCode(65 + i); }

/* ------------------------------------------------------------ montagem da prova */

function montarPerguntas(texto, textoIndex, limite){
  const lista = limite ? texto.perguntas.slice(0, limite) : texto.perguntas;
  return lista.map(p => {
    const ordem = embaralhar(p.opcoes.map((_,i) => i));
    return {
      enunciado:p.enunciado,
      opcoes: ordem.map(i => p.opcoes[i]),
      correta: ordem.indexOf(p.correta),
      certo:p.certo, errado:p.errado, comentario:p.comentario,
      habilidade:p.habilidade, textoIndex, genero:texto.genero
    };
  });
}
function sortear(pool){ return pool[Math.floor(Math.random()*pool.length)]; }

function novoTreino(){
  const generos = embaralhar(['noticia','anuncio','fabula']);
  const textos = generos.map(g => sortear(BANCO[g]));
  state.textosAtuais = textos;
  state.perguntas = textos.flatMap((t,i) => montarPerguntas(t, i));
}
function novaProva(){
  const blocos = embaralhar(BLUEPRINT_PROVA);
  const textos = blocos.map(b => sortear(BANCO_PROVA[b.pool]));
  state.textosAtuais = textos;
  state.perguntas = textos.flatMap((t,i) => montarPerguntas(t, i, blocos[i].questoes));
  if(state.perguntas.length !== TOTAL_PROVA){
    console.warn('Prova montada com ' + state.perguntas.length + ' questões, esperado ' + TOTAL_PROVA);
  }
}

/* ---------------------------------------------------------------- cronômetro */

let cronometroId = null;

function segundosRestantes(){
  const limite = MODOS[state.modo].tempoLimite;
  if(!limite || !state.inicio) return 0;
  return Math.max(0, limite - Math.floor((Date.now() - state.inicio)/1000));
}
function pintarCronometro(){
  const el = document.getElementById('cronometro');
  if(!el) return;
  const s = segundosRestantes();
  el.textContent = '⏱️ ' + formatarCronometro(s);
  el.className = 'cronometro' + (s <= 120 ? ' urgente' : (s <= 600 ? ' atencao' : ''));
}
function pararCronometro(){
  if(cronometroId){ clearInterval(cronometroId); cronometroId = null; }
}
function iniciarCronometro(){
  pararCronometro();
  cronometroId = setInterval(()=>{
    pintarCronometro();
    if(segundosRestantes() <= 0){ encerrar(true); render(); }
  }, 1000);
}

/* ------------------------------------------------------------------ resultado */

function calcularResultado(){
  const total = state.perguntas.length;
  let acertos = 0;
  const porGenero = {}, porHabilidade = {};
  const contar = (mapa, chave, ok) => {
    if(!chave) return;
    if(!mapa[chave]) mapa[chave] = { acertos:0, total:0 };
    mapa[chave].total++;
    if(ok) mapa[chave].acertos++;
  };
  state.perguntas.forEach((q,i) => {
    const ok = state.marcadas[i] !== null && state.marcadas[i] === q.correta;
    if(ok) acertos++;
    contar(porGenero, q.genero, ok);
    contar(porHabilidade, q.habilidade, ok);
  });
  return { total, acertos, porGenero, porHabilidade };
}
function mensagemPorDesempenho(acertos, total, modo){
  const pct = acertos/total;
  if(modo === 'prova'){
    if(pct >= 0.9) return {emoji:'🌟', texto:'Isso é desempenho de quem chega na prova sem susto. Você leu com calma e ainda sobrou tempo pra conferir.'};
    if(pct >= 0.75) return {emoji:'🚀', texto:'Muito bom pro formato completo! O que separa você do topo agora são duas ou três questões de detalhe.'};
    if(pct >= 0.6) return {emoji:'👏', texto:'Resultado sólido numa prova longa. Olha o relatório de habilidades aqui embaixo: ele mostra exatamente onde treinar.'};
    return {emoji:'💪', texto:'Prova completa cansa mais mesmo, e a primeira sempre pesa. O gabarito comentado abaixo vale mais que a nota: dá uma lida com calma.'};
  }
  if(pct >= 0.9) return {emoji:'🌟', texto:'Nossa, mandou muito bem! Você já está pronta pra prova de verdade.'};
  if(pct >= 0.7) return {emoji:'👏', texto:'Muito bem! Você já pegou o jeito da coisa, só faltam uns ajustes finos nos próximos treinos.'};
  if(pct >= 0.5) return {emoji:'🙂', texto:'Bom treino! Você já entendeu como funciona. Agora é treinar a releitura com calma pra pegar os detalhes que passam batido.'};
  return {emoji:'💪', texto:'Esse foi só o primeiro contato com o formato, e tá tudo bem começar assim. Cada treino vai ficar mais fácil a partir de agora.'};
}
function textoCompartilhar(acertos, total, modo){
  if(modo === 'prova'){
    return 'Fiz o simulado completo da OLISP: ' + acertos + ' de ' + total + ' questões, no formato da Fase 2. 🚀';
  }
  return 'Terminei um treino da OLISP! 🎉 Acertei ' + acertos + ' de ' + total + ' questões. Bora treinar o próximo comigo?';
}

function encerrar(porTempo){
  if(state.salva) return;
  pararCronometro();
  state.fim = Date.now();
  state.encerradaPorTempo = !!porTempo;
  state.salva = true;
  const r = calcularResultado();
  // compara com as tentativas anteriores do mesmo modo, antes de gravar esta
  const anteriores = historicoCompleto().filter(h => (h.modo || 'treino') === state.modo);
  state.recorde = anteriores.length > 0 &&
    (r.acertos / r.total) > Math.max(...anteriores.map(h => h.acertos / h.total));
  salvarHistorico({
    nome: lerNome(),
    modo: state.modo,
    data: new Date().toISOString(),
    acertos: r.acertos,
    total: r.total,
    tempoSegundos: Math.max(0, Math.round((state.fim - state.inicio)/1000)),
    porGenero: r.porGenero
  });
  state.screen = 'resultado';
}
function iniciar(modo){
  state.modo = modo;
  if(modo === 'prova') novaProva(); else novoTreino();
  state.current = 0;
  state.marcadas = new Array(state.perguntas.length).fill(null);
  state.inicio = Date.now();
  state.fim = null;
  state.encerradaPorTempo = false;
  state.salva = false;
  state.screen = 'quiz';
  if(MODOS[modo].tempoLimite) iniciarCronometro();
}
function voltarParaInicio(){
  pararCronometro();
  state.screen = 'inicio';
  state.current = 0;
  state.marcadas = [];
  state.inicio = null;
  state.fim = null;
  state.salva = false;
}

/* --------------------------------------------------------------- cartão share */

function renderCartaoShare(nome, acertos, total, porGenero, msg, modoLabel){
  const breakdownHtml = Object.entries(porGenero).map(([g,v])=>`
    <div class="cartao-share-item"><span>${GEN_LABEL[g]||g}</span><strong>${v.acertos}/${v.total}</strong></div>
  `).join('');
  return `
    <div id="cartao-share" class="cartao-share">
      <p class="cartao-share-eyebrow">${modoLabel}</p>
      <p class="cartao-share-emoji">${msg.emoji}</p>
      <h1 class="cartao-share-titulo">Acertei ${acertos} de ${total}!</h1>
      <p class="cartao-share-nome">${escapeHtml(nome)}</p>
      <div class="cartao-share-breakdown">${breakdownHtml}</div>
      <p class="cartao-share-rodape">Treino de leitura · Fase 2 da OLISP</p>
    </div>`;
}
async function compartilharImagem(){
  const {acertos, total} = calcularResultado();
  const cartaoEl = document.getElementById('cartao-share');
  const statusEl = document.getElementById('compartilhar-status');
  if(typeof html2canvas === 'undefined' || !cartaoEl){
    if(statusEl) statusEl.textContent = 'Não foi possível gerar a imagem agora.';
    return;
  }
  if(statusEl) statusEl.textContent = 'Gerando imagem...';
  try{
    const canvas = await html2canvas(cartaoEl, { backgroundColor:'#F7F5FB', scale:2 });
    const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
    const arquivo = new File([blob], 'treino-olisp.png', { type:'image/png' });
    if(navigator.canShare && navigator.canShare({ files:[arquivo] })){
      if(statusEl) statusEl.textContent = '';
      await navigator.share({ files:[arquivo], title:'Treino OLISP', text: textoCompartilhar(acertos, total, state.modo) });
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'treino-olisp.png';
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      if(statusEl) statusEl.textContent = 'Imagem salva! Agora é só anexar no app que preferir.';
    }
  }catch(e){
    if(statusEl) statusEl.textContent = (e && e.name === 'AbortError') ? '' : 'Não foi possível compartilhar a imagem agora.';
  }
}

/* ------------------------------------------------------------------- telas */

const app = document.getElementById('app');

function renderPersonalizar(){
  return `
    <div class="tela tela-simples">
      <p class="eyebrow">Antes de começar</p>
      <h1>Como posso te chamar? 😊</h1>
      <input type="text" id="input-nome" class="input-nome" value="${escapeHtml(state.nomeTemp)}" placeholder="Seu nome ou apelido" maxlength="30">
      <button class="btn btn-primary" data-action="salvar-personalizacao" style="margin-top:10px">Continuar →</button>
    </div>`;
}

function renderContagem(){
  const dias = diasParaProva();
  if(dias < 0) return '';
  if(dias === 0) return `<div class="contagem">🍀 <strong>É hoje!</strong> Respira fundo, você treinou pra isso.</div>`;
  if(dias === 1) return `<div class="contagem">📅 <strong>Falta 1 dia</strong> para a prova de verdade · 27/08</div>`;
  return `<div class="contagem">📅 <strong>Faltam ${dias} dias</strong> para a prova de verdade · 27/08</div>`;
}

function renderProgresso(historico){
  if(!historico.length) return '';
  const d = resumoDesempenho();
  const ultimo = historico[historico.length-1];
  const barras = historico.slice(-8).map(r => {
    const pct = Math.round(r.acertos / r.total * 100);
    // escala a partir de 50%: entre 70 e 100 de acerto a diferença some numa escala de 0 a 100
    const altura = Math.min(100, Math.max(14, (pct - 50) * 2));
    const data = new Date(r.data).toLocaleDateString('pt-BR');
    return `<span class="spark-barra${pct === 100 ? ' cheia' : ''}" style="height:${altura}%"
      title="${data} · ${r.acertos}/${r.total}"></span>`;
  }).join('');

  return `
    <div class="progresso">
      <div class="progresso-topo">
        <span class="progresso-label">Seus últimos resultados</span>
        <span class="progresso-media">média ${numeroBonito(d.media)}</span>
      </div>
      <div class="spark">${barras}</div>
      <p class="progresso-nota">Da última vez você fez <strong>${ultimo.acertos}/${ultimo.total}</strong>${ultimo.modo === 'prova' ? ' no Modo Prova' : ''}.</p>
    </div>`;
}

function renderConquistas(){
  const d = resumoDesempenho();
  const ganhas = CONQUISTAS.filter(c => c.ganhou(d));
  if(!ganhas.length) return '';
  const itens = CONQUISTAS.map(c => {
    const tem = c.ganhou(d);
    return `
      <div class="conquista${tem ? ' ganha' : ''}" title="${tem ? c.nome : c.comoGanha}">
        <span class="conquista-icone">${tem ? c.icone : '🔒'}</span>
        <span class="conquista-nome">${tem ? c.nome : c.comoGanha}</span>
      </div>`;
  }).join('');
  const faltam = CONQUISTAS.length - ganhas.length;

  return `
    <div class="painel">
      <p class="painel-titulo">SUAS CONQUISTAS · ${ganhas.length} DE ${CONQUISTAS.length}</p>
      <p class="painel-nota">${faltam ? (faltam === 1 ? 'Falta 1, e ela está no Modo Prova.' : `Faltam ${faltam}, e elas estão no Modo Prova.`) : 'Você pegou todas. 👑'}</p>
      <div class="conquistas">${itens}</div>
    </div>`;
}

function renderCardProva(){
  const d = resumoDesempenho();
  const specs = `
    <ul class="modo-specs">
      <li>📝 20 questões de múltipla escolha, resposta única</li>
      <li>⏱️ 1h20 de cronômetro, igual à prova real</li>
      <li>📚 7 gêneros: reportagem, tirinha, poema, crônica, infográfico, texto de opinião e verbete</li>
      <li>📊 Gabarito comentado e relatório de habilidades no fim</li>
    </ul>`;

  if(!provaDesbloqueada()){
    const faltamTreinos = Math.max(0, REGRA_DESBLOQUEIO.treinos - d.treinos);
    return `
      <div class="modo-card bloqueado">
        <p class="modo-selo">🔒 Próximo nível</p>
        <h2 class="modo-nome">Modo Prova</h2>
        <p class="modo-descricao">O simulado completo, no formato da Fase 2.</p>
        ${specs}
        <div class="desbloqueio">
          <p class="desbloqueio-titulo">COMO DESBLOQUEAR</p>
          <p class="desbloqueio-texto">${REGRA_DESBLOQUEIO.treinos} treinos rápidos com média ${REGRA_DESBLOQUEIO.media}.
          Você tem <strong>${d.treinos}</strong> ${d.treinos === 1 ? 'treino' : 'treinos'} e média <strong>${numeroBonito(d.media)}</strong>${faltamTreinos ? `, faltam ${faltamTreinos}` : ''}.</p>
        </div>
      </div>`;
  }

  return `
    <div class="modo-card destaque">
      <p class="modo-selo">🚀 Novo nível desbloqueado</p>
      <h2 class="modo-nome">Modo Prova</h2>
      <p class="modo-descricao">O simulado completo, no formato da Fase 2: textos mais longos, questões de inferência e nenhuma dica na hora. As respostas só aparecem no fim, uma a uma, comentadas.</p>
      ${specs}
      <div class="desbloqueio">
        <p class="desbloqueio-titulo">POR QUE DESBLOQUEOU</p>
        <p class="desbloqueio-texto">Porque você está arrasando: <strong>${d.treinos} treinos</strong> feitos, média <strong>${numeroBonito(d.media)}</strong> e
        ${d.perfeitos > 0 ? `<strong>${d.perfeitos} ${d.perfeitos === 1 ? 'treino perfeito' : 'treinos perfeitos'}</strong>` : `<strong>${d.acertos} de ${d.questoes} acertos</strong>`}.
        O nível abre com ${REGRA_DESBLOQUEIO.treinos} treinos e média ${REGRA_DESBLOQUEIO.media}: você passou dos dois. 🚀</p>
      </div>
      <button class="btn btn-primary" data-action="briefing-prova">Encarar o Modo Prova 🚀</button>
    </div>`;
}

function renderInicio(){
  const nome = escapeHtml(lerNome() || 'Campeã');
  const historico = historicoCompleto();
  const ultimo = historico[historico.length-1];
  // a apresentação volta a aparecer em aparelho novo, mas a saudação segue o histórico completo
  const primeiraVez = (lerHistorico() || []).length === 0;
  const estreante = historico.length === 0;

  const boasVindas = primeiraVez
    ? `<p class="lead">Que orgulho! Chegar até a Fase 2 já mostra o quanto você entende de leitura. Esse treino foi feito especialmente pra você, com carinho do seu tio.</p>`
    : '';

  const progressoHtml = renderProgresso(historico);
  const conquistasHtml = renderConquistas();

  const dicasHtml = primeiraVez ? `
    <div class="dicas-compactas">
      <p class="dicas-titulo">Antes de começar, um resuminho de estratégia:</p>
      <ul class="dicas-lista-compacta">
        ${DICAS_CURTAS.map(d => `<li>${d}</li>`).join('')}
      </ul>
    </div>` : '';

  return `
    <div class="tela">
      <p class="eyebrow">Treino OLISP · Nível 1 · 6º e 7º anos</p>
      <h1>${estreante ? 'Oi' : saudacao()}, ${nome}! 👋</h1>
      ${boasVindas}
      ${renderContagem()}
      ${progressoHtml}
      ${conquistasHtml}

      ${renderCardProva()}

      <div class="modo-card">
        <h2 class="modo-nome">💪 Treino rápido</h2>
        <p class="modo-descricao">3 textos, 10 questões e uma explicação logo depois de cada resposta. Bom pra aquecer, revisar um gênero ou treinar sem pressa.</p>
        <button class="btn btn-secondary" data-action="iniciar-treino">Fazer um treino rápido</button>
      </div>

      ${dicasHtml}
      <button class="link-editar" data-action="ir-dicas">🧠 ${primeiraVez ? 'Ver as dicas com calma' : 'Rever as dicas rapidinho'}</button>
      <button class="link-editar" data-action="editar-personalizacao">✏️ Trocar nome</button>

      <div class="recado">
        <span class="recado-icone">💜</span>
        <p class="recado-texto">${RECADO_DO_TIO.replace('{nome}', escapeHtml(nomeCurto()))}</p>
      </div>
      <p class="rodape-nota">Textos originais, escritos para treinar. Sem relação oficial com a SEDUC-SP.</p>
    </div>`;
}

function renderDicas(){
  return `
    <div class="tela tela-simples">
      <p class="eyebrow">Revisão rápida</p>
      <h1>Relembrando a estratégia 🧠</h1>
      <div class="lista-dicas">
        ${DICAS.map(d => `
          <div class="dica-item">
            <span class="dica-icone">${d.icone}</span>
            <span class="dica-texto">${d.texto}</span>
          </div>`).join('')}
      </div>
      <button class="btn btn-primary" data-action="iniciar-treino">Pronta! Vamos praticar 💪</button>
      <button class="link-editar" data-action="voltar-inicio">← Voltar</button>
    </div>`;
}

function renderBriefing(){
  return `
    <div class="tela tela-simples">
      <p class="eyebrow">Modo Prova · Nível 1</p>
      <h1>Como funciona 🚀</h1>
      <p class="lead">Daqui pra frente é igualzinho ao dia 27. Lê as regras com calma antes de começar.</p>
      <div class="info-box">
        <p class="info-box-titulo">AS REGRAS DESTE MODO</p>
        <ul class="info-lista">
          <li>📝 ${TOTAL_PROVA} questões, uma de cada vez</li>
          <li>⏱️ 1h20 no cronômetro. Quando zerar, a prova é entregue do jeito que estiver</li>
          <li>🤫 Sem dica na hora: você marca e segue</li>
          <li>↩️ Dá pra voltar e trocar qualquer resposta antes de entregar</li>
          <li>📊 No fim: gabarito comentado e o seu desempenho por habilidade</li>
        </ul>
      </div>
      <div class="dicas-compactas">
        <p class="dicas-titulo">Uma estratégia que vale ouro:</p>
        <ul class="dicas-lista-compacta">
          <li>⏳ Não trave numa questão. Marca a mais provável, segue em frente e volta depois</li>
          <li>🔍 Leia o enunciado antes de reler o texto: você já sabe o que procurar</li>
          <li>✂️ Elimine as alternativas absurdas primeiro, sobram duas pra decidir</li>
        </ul>
      </div>
      <button class="btn btn-primary" data-action="iniciar-prova">Começar a prova ⏱️</button>
      <button class="link-editar" data-action="voltar-inicio">← Agora não, voltar</button>
    </div>`;
}

function renderTextoCard(texto){
  const corpo = texto.html
    ? texto.html
    : `<div class="text-corpo">${texto.corpo.map(p => `<p>${p}</p>`).join('')}</div>`;
  const fonte = texto.fonte ? `<p class="text-fonte">${texto.fonte}</p>` : '';
  return `
    <div class="text-card genero-${texto.genero}">
      <p class="kicker">${texto.icone} ${texto.generoLabel.toUpperCase()}</p>
      <h2 class="text-titulo">${texto.titulo}</h2>
      ${corpo}
      ${fonte}
    </div>`;
}

function renderQuizTreino(){
  const q = state.perguntas[state.current];
  const texto = state.textosAtuais[q.textoIndex];
  const marcada = state.marcadas[state.current];
  const respondida = marcada !== null;
  const pct = Math.round((state.current / state.perguntas.length) * 100);

  const opcoesHtml = q.opcoes.map((op,i)=>{
    let classe = 'opcao';
    if(respondida){
      if(i === q.correta) classe += ' correta';
      else if(i === marcada) classe += ' incorreta-selecionada';
      else classe += ' neutra';
    }
    return `<button class="${classe}" data-action="responder" data-index="${i}" ${respondida?'disabled':''}>
      <span class="letra">${letraOpcao(i)}</span><span>${op}</span>
    </button>`;
  }).join('');

  const acertou = marcada === q.correta;

  return `
    <div class="tela">
      <div class="progress-wrap">
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <p class="progress-label">Questão ${state.current+1} de ${state.perguntas.length}</p>
      </div>

      ${renderTextoCard(texto)}

      <div class="pergunta-box">
        ${renderContextoPergunta()}
        <p class="pergunta-enunciado">${q.enunciado}</p>
        <div class="opcoes">${opcoesHtml}</div>

        ${respondida ? `
          <div class="feedback ${acertou?'ok':'tente'}" aria-live="polite">
            <p style="margin:0">${acertou ? '✅ ' + q.certo : '💭 ' + q.errado}</p>
          </div>
          <button class="btn btn-primary" data-action="proxima">
            ${state.current === state.perguntas.length-1 ? 'Ver resultado 🎉' : 'Próxima pergunta →'}
          </button>` : ''}
      </div>
    </div>`;
}

// explica por que o mesmo texto reaparece: são várias perguntas sobre ele
function renderContextoPergunta(){
  const alvo = state.perguntas[state.current].textoIndex;
  const doTexto = state.perguntas.filter(q => q.textoIndex === alvo);
  if(doTexto.length < 2) return '';
  const posicao = doTexto.indexOf(state.perguntas[state.current]) + 1;
  return `<p class="pergunta-contexto">Pergunta ${posicao} de ${doTexto.length} sobre este texto</p>`;
}

function renderGradeQuestoes(){
  return `<div class="grade">${state.perguntas.map((_,i)=>{
    const feita = state.marcadas[i] !== null;
    const classe = 'grade-num' + (feita ? ' feita' : '') + (i === state.current ? ' atual' : '');
    return `<button class="${classe}" data-action="ir-questao" data-index="${i}"
      aria-label="Questão ${i+1}${feita ? ', respondida' : ', em branco'}">${i+1}</button>`;
  }).join('')}</div>`;
}

function renderQuizProva(){
  const q = state.perguntas[state.current];
  const texto = state.textosAtuais[q.textoIndex];
  const marcada = state.marcadas[state.current];
  const total = state.perguntas.length;
  const respondidas = state.marcadas.filter(m => m !== null).length;
  const ultima = state.current === total-1;

  const opcoesHtml = q.opcoes.map((op,i)=>`
    <button class="opcao${i === marcada ? ' escolhida' : ''}" data-action="marcar" data-index="${i}"
      aria-pressed="${i === marcada}">
      <span class="letra">${letraOpcao(i)}</span><span>${op}</span>
    </button>`).join('');

  return `
    <div class="tela">
      <div class="prova-topo">
        <span class="prova-tag">🚀 Modo Prova</span>
        <span id="cronometro" class="cronometro">⏱️ ${formatarCronometro(segundosRestantes())}</span>
      </div>

      <div class="progress-wrap">
        <div class="progress-track"><div class="progress-fill" style="width:${Math.round(respondidas/total*100)}%"></div></div>
        <p class="progress-label">Questão ${state.current+1} de ${total} · ${respondidas} respondida${respondidas === 1 ? '' : 's'}</p>
      </div>

      <details class="navegador">
        <summary>Ir para outra questão</summary>
        ${renderGradeQuestoes()}
        <button class="btn btn-secondary" data-action="pedir-entrega">Revisar e entregar ✓</button>
      </details>

      ${renderTextoCard(texto)}

      <div class="pergunta-box">
        ${renderContextoPergunta()}
        <p class="pergunta-enunciado">${q.enunciado}</p>
        <div class="opcoes">${opcoesHtml}</div>
      </div>

      <div class="prova-nav">
        <button class="btn btn-secondary" data-action="anterior" ${state.current === 0 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn btn-primary" data-action="${ultima ? 'pedir-entrega' : 'proxima'}">${ultima ? 'Revisar e entregar ✓' : 'Próxima →'}</button>
      </div>
    </div>`;
}

function renderConfirmarEntrega(){
  const total = state.perguntas.length;
  const emBranco = state.marcadas.map((m,i) => m === null ? i : -1).filter(i => i >= 0);
  const respondidas = total - emBranco.length;

  const alerta = emBranco.length ? `
    <div class="feedback tente">
      <p style="margin:0 0 10px">Ainda dá tempo: ${emBranco.length === 1 ? 'falta 1 questão' : 'faltam ' + emBranco.length + ' questões'} em branco.
      Em prova de múltipla escolha, chutar é sempre melhor que deixar vazio.</p>
      <div class="grade">${emBranco.map(i =>
        `<button class="grade-num" data-action="ir-questao" data-index="${i}">${i+1}</button>`).join('')}</div>
    </div>`
    : `<div class="feedback ok"><p style="margin:0">✅ Você respondeu todas as ${total} questões. Pode entregar tranquila.</p></div>`;

  return `
    <div class="tela tela-simples">
      <div class="prova-topo">
        <span class="prova-tag">🚀 Modo Prova</span>
        <span id="cronometro" class="cronometro">⏱️ ${formatarCronometro(segundosRestantes())}</span>
      </div>
      <p class="eyebrow">Última conferida</p>
      <h1>Entregar a prova?</h1>
      <p class="lead">Você respondeu <strong>${respondidas} de ${total}</strong> questões.</p>
      ${alerta}
      <div class="acoes">
        <button class="btn btn-primary" data-action="entregar">Entregar agora ✓</button>
        <button class="btn btn-secondary" data-action="voltar-prova">← Voltar para a prova</button>
      </div>
    </div>`;
}

function renderRelatorioHabilidades(porHabilidade){
  const itens = Object.entries(porHabilidade)
    .sort((a,b) => (a[1].acertos/a[1].total) - (b[1].acertos/b[1].total))
    .map(([chave,v])=>{
      const pct = Math.round(v.acertos/v.total*100);
      const faixa = pct >= 70 ? 'bom' : (pct >= 50 ? 'medio' : 'fraco');
      return `
        <div class="hab-item">
          <div class="hab-topo"><span>${HABILIDADES[chave]||chave}</span><strong>${v.acertos}/${v.total}</strong></div>
          <div class="hab-track"><div class="hab-fill ${faixa}" style="width:${pct}%"></div></div>
        </div>`;
    }).join('');

  return `
    <div class="painel">
      <p class="painel-titulo">SEU DESEMPENHO POR HABILIDADE</p>
      <p class="painel-nota">Do que mais precisa de treino, no topo, para o que já está no ponto.</p>
      ${itens}
    </div>`;
}

function renderGabarito(){
  const itens = state.perguntas.map((q,i)=>{
    const marcada = state.marcadas[i];
    const ok = marcada === q.correta;
    const suaResposta = marcada === null
      ? '<em>em branco</em>'
      : letraOpcao(marcada) + ') ' + q.opcoes[marcada];
    return `
      <details class="gab-item ${ok ? 'gab-ok' : 'gab-erro'}">
        <summary>
          <span class="gab-num">${i+1}</span>
          <span class="gab-status">${ok ? '✅' : '❌'}</span>
          <span class="gab-hab">${HABILIDADES[q.habilidade] || GEN_LABEL[q.genero] || ''}</span>
        </summary>
        <p class="gab-enunciado">${q.enunciado}</p>
        <p class="gab-linha">Você marcou: ${suaResposta}</p>
        ${ok ? '' : `<p class="gab-linha gab-certa">Resposta certa: ${letraOpcao(q.correta)}) ${q.opcoes[q.correta]}</p>`}
        <p class="gab-comentario">${q.comentario || q.certo || ''}</p>
      </details>`;
  }).join('');

  const erros = state.perguntas.filter((q,i) => state.marcadas[i] !== q.correta).length;

  return `
    <div class="painel">
      <p class="painel-titulo">GABARITO COMENTADO</p>
      <p class="painel-nota">Toca em cada questão pra abrir a explicação. Vale mais que a nota.</p>
      ${erros ? `<button class="btn btn-secondary btn-menor" data-action="abrir-erros">Abrir só o que errei (${erros})</button>` : ''}
      ${itens}
    </div>`;
}

function renderResultado(){
  const {total, acertos, porGenero, porHabilidade} = calcularResultado();
  const ehProva = state.modo === 'prova';
  const msg = mensagemPorDesempenho(acertos, total, state.modo);
  const segundos = Math.max(0, Math.round((state.fim - state.inicio)/1000));
  const historico = historicoCompleto();
  const nome = lerNome() || 'Campeã';
  const modoLabel = ehProva ? 'Modo Prova · OLISP' : 'Treino OLISP';

  const breakdownHtml = Object.entries(porGenero).map(([g,v])=>`
    <div class="genero-item"><span>${GEN_LABEL[g]||g}</span><strong>${v.acertos}/${v.total}</strong></div>
  `).join('');

  const tempoHtml = ehProva
    ? `<p class="tempo-total">⏱️ Você usou ${formatarTempo(segundos)} de 1h20${state.encerradaPorTempo ? ' · o tempo acabou antes de você entregar' : ''}</p>`
    : `<p class="tempo-total">⏱️ Tempo total: ${formatarTempo(segundos)}</p>`;

  const historicoHtml = historico.length > 1 ? `
    <div class="historico-box">
      <p class="historico-titulo">SEU HISTÓRICO</p>
      ${historico.slice(-6).reverse().map(h=>`<p class="historico-item">${new Date(h.data).toLocaleDateString('pt-BR')} · ${h.acertos}/${h.total} acertos${h.modo === 'prova' ? ' · Modo Prova' : ''}</p>`).join('')}
    </div>` : '';

  const recordeHtml = state.recorde
    ? `<div class="recorde">🏆 <strong>Recorde novo!</strong> Você nunca tinha ido tão bem${ehProva ? ' no Modo Prova' : ''}.</div>`
    : '';

  return `
    <div class="tela">
      <p class="eyebrow">${ehProva ? 'Resultado do Modo Prova' : 'Resultado'}</p>
      <h1>${msg.emoji} ${escapeHtml(nomeCurto())}, você acertou ${acertos} de ${total}!</h1>
      <p class="lead">${msg.texto}</p>
      ${recordeHtml}

      <div class="genero-breakdown">${breakdownHtml}</div>
      ${tempoHtml}
      ${ehProva ? renderRelatorioHabilidades(porHabilidade) : ''}
      ${historicoHtml}
      ${ehProva ? renderGabarito() : ''}

      <div class="acoes">
        <button class="btn btn-primary" data-action="compartilhar-imagem">📤 Compartilhar resultado</button>
        <p class="copiar-msg" id="compartilhar-status"></p>
        <button class="btn btn-secondary" data-action="copiar">📋 Copiar resultado</button>
        <p class="copiar-msg" id="copiar-msg"></p>
        <button class="btn btn-secondary" data-action="voltar-inicio">🔄 Voltar para o início</button>
      </div>

      ${renderCartaoShare(nome, acertos, total, porGenero, msg, modoLabel)}
    </div>`;
}

/* ------------------------------------------------------------------- runtime */

let chaveTela = '';
let textoAnterior = null;

function render(){
  if(state.screen === 'personalizar')   app.innerHTML = renderPersonalizar();
  else if(state.screen === 'inicio')    app.innerHTML = renderInicio();
  else if(state.screen === 'dicas')     app.innerHTML = renderDicas();
  else if(state.screen === 'briefing')  app.innerHTML = renderBriefing();
  else if(state.screen === 'confirmar') app.innerHTML = renderConfirmarEntrega();
  else if(state.screen === 'resultado') app.innerHTML = renderResultado();
  else if(state.screen === 'quiz')      app.innerHTML = MODOS[state.modo].feedbackNaHora ? renderQuizTreino() : renderQuizProva();

  // rola pro topo só quando muda de tela ou de questão: marcar resposta não deve mexer na página
  const chave = state.screen + '|' + state.current;
  if(chave !== chaveTela){
    const q = state.screen === 'quiz' ? state.perguntas[state.current] : null;
    const alvo = q && textoAnterior === q.textoIndex ? document.querySelector('.pergunta-box') : null;
    // texto repetido: leva direto à pergunta, sem obrigar a rolar o texto todo de novo
    // (posição calculada na mão porque o cronômetro fixo cobriria o topo da pergunta)
    const destino = alvo ? Math.max(0, alvo.getBoundingClientRect().top + window.scrollY - 76) : 0;
    window.scrollTo({top:destino, behavior:'smooth'});
    chaveTela = chave;
    textoAnterior = q ? q.textoIndex : null;
  }
}

app.addEventListener('input', (e)=>{
  if(e.target.id === 'input-nome') state.nomeTemp = e.target.value;
});

app.addEventListener('click', (e)=>{
  const el = e.target.closest('[data-action]');
  if(!el) return;
  const action = el.dataset.action;

  if(action === 'recarregar'){
    // a query nova força o navegador a buscar o index.html em vez de servir o do cache
    location.replace(location.pathname + '?atualizado=' + Date.now());
    return;
  } else if(action === 'iniciar-treino'){
    iniciar('treino');
  } else if(action === 'briefing-prova'){
    state.screen = 'briefing';
  } else if(action === 'iniciar-prova'){
    iniciar('prova');
  } else if(action === 'responder'){
    if(state.marcadas[state.current] !== null) return;
    state.marcadas[state.current] = parseInt(el.dataset.index, 10);
  } else if(action === 'marcar'){
    state.marcadas[state.current] = parseInt(el.dataset.index, 10);
  } else if(action === 'proxima'){
    if(state.current < state.perguntas.length-1) state.current++;
    else encerrar(false);
  } else if(action === 'anterior'){
    if(state.current > 0) state.current--;
  } else if(action === 'ir-questao'){
    state.current = parseInt(el.dataset.index, 10);
    state.screen = 'quiz';
  } else if(action === 'pedir-entrega'){
    state.screen = 'confirmar';
  } else if(action === 'voltar-prova'){
    state.screen = 'quiz';
  } else if(action === 'entregar'){
    encerrar(false);
  } else if(action === 'ir-dicas'){
    state.screen = 'dicas';
  } else if(action === 'voltar-inicio'){
    voltarParaInicio();
  } else if(action === 'editar-personalizacao'){
    state.nomeTemp = lerNome() || 'Maria Eduarda';
    state.screen = 'personalizar';
  } else if(action === 'salvar-personalizacao'){
    salvarNome((state.nomeTemp || '').trim() || 'Campeã');
    state.screen = 'inicio';
  } else if(action === 'abrir-erros'){
    const abrindo = el.dataset.estado !== 'aberto';
    document.querySelectorAll('.gab-item').forEach(item => {
      item.open = abrindo && item.classList.contains('gab-erro');
    });
    el.dataset.estado = abrindo ? 'aberto' : 'fechado';
    el.textContent = abrindo ? 'Fechar as explicações' : 'Abrir só o que errei';
    return;
  } else if(action === 'compartilhar-imagem'){
    compartilharImagem();
    return;
  } else if(action === 'copiar'){
    const {acertos, total} = calcularResultado();
    const msgEl = document.getElementById('copiar-msg');
    try{
      navigator.clipboard.writeText(textoCompartilhar(acertos, total, state.modo)).then(()=>{
        if(msgEl) msgEl.textContent = 'Copiado! ✓';
      }).catch(()=>{ if(msgEl) msgEl.textContent = 'Não foi possível copiar automaticamente.'; });
    }catch(err){ if(msgEl) msgEl.textContent = 'Não foi possível copiar automaticamente.'; }
    return;
  }
  render();
});

// O index.html pode vir do cache sem os <script> dos bancos, se o navegador tiver uma
// cópia antiga dele. Aí o app carregaria pela metade e falharia calado no primeiro clique.
function bancosCarregados(){
  return typeof BANCO !== 'undefined' && typeof DICAS !== 'undefined' &&
         typeof BANCO_PROVA !== 'undefined' && typeof BLUEPRINT_PROVA !== 'undefined';
}
function renderRecarregar(){
  return `
    <div class="tela tela-simples">
      <p class="eyebrow">Quase lá</p>
      <h1>Precisa atualizar a página 🔄</h1>
      <p class="lead">Seu navegador guardou uma versão antiga do treino e faltou carregar uma parte.
      É só atualizar que tudo volta ao normal. Seu histórico continua salvo. 😉</p>
      <button class="btn btn-primary" data-action="recarregar">Atualizar agora</button>
    </div>`;
}

function iniciarApp(){
  if(!bancosCarregados()){
    app.innerHTML = renderRecarregar();
    return;
  }
  if(!lerNome()){
    state.nomeTemp = 'Maria Eduarda';
    state.screen = 'personalizar';
  } else {
    state.screen = 'inicio';
  }
  render();
}
iniciarApp();
