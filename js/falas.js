'use strict';
// ===== Falas, vozes e conversas =====
// Para usar gravações de verdade: coloque o arquivo na pasta vozes/ e escreva aqui, por exemplo:
// 'fern-ultimate': 'vozes/fern-ultimate.mp3'
// Arquivo que faltar não atrapalha: a ultimate usa a voz do computador e as outras falas ficam só na legenda.
var GRAVACOES = {};
// falas comuns que podem ter gravação: texto do jogo e nome da gravação
const FALA_GRAVADA = {
  fern: {
    'Equipe, comigo! Hoje sou eu quem comanda.': 'comando', 'Você manda, capitão. Eu abro o caminho.': 'capitao', 'NÃO É SAMAMBAIA!': 'samambaia', 'Bem-vindo ao clube.': 'clube', 'A sua também não te escuta?': 'escuta',
    'Fica atrás de mim, Glilda.': 'glilda', 'Ela me deixou a parte divertida.': 'divertida', 'Espalhem-se e usem a cobertura!': 'cobertura', 'Harry! Lute com a gente.': 'harry', 'Um a menos. Faltam quatro.': 'faltam',
    'Acabou, Zuckie.': 'zuckie', 'O próximo está na torre do Harry. Vamos!': 'torre', 'Ele vai voltar. E nós vamos estar prontos.': 'prontos', 'Quebrem os escudos ou ataquem pelas costas!': 'escudos'
  }
};
// <vozes dos vilões: gerado por monta-pacotes.py>
// texto do jogo: [nome, início, tamanho] dentro de sons/falas-<vilão>.mp3
const FALAS_VILAO = {
  void: {
    'Contemplem o vazio!': ['ultimate', 0, 53299],
    'Agora vocês vão ver o vazio de verdade.': ['vazio-de-verdade', 53299, 71271],
    'Até você usa roxo, irmã. No fundo, somos iguais.': ['roxo-irma', 124570, 96767],
    'De todos os heróis, tinha que ser você, Shurick.': ['tinha-que-ser', 221337, 84228],
    'Então olhe bem. Agora eu estou pronto.': ['olhe-bem', 305565, 72525],
    'Era isso que você tinha medo que eu virasse?': ['tinha-medo', 378090, 63748],
    'Essa magia... Quem te ensinou?': ['essa-magia', 441838, 62494],
    'Eu não me ajoelho para herói nenhum. Muito menos para você!': ['nao-ajoelho', 504332, 85482],
    'Eu te ofereci a energia roxa, e você recusou.': ['energia-roxa', 589814, 78794],
    'Fraca. E era você quem decidia quem podia ser herói?': ['fraca', 668608, 85482],
    'Meia-irmã. Você fez questão de me lembrar disso no dia em que me recusou.': ['meia-irma', 754090, 102200],
    'Não... o portal não me obedece mais!': ['portal-nao', 856290, 66256],
    'O espaço pertence a mim!': ['espaco', 922546, 54553],
    'Se eu cair... esta cidade cai comigo!': ['cidade-cai', 977099, 77541],
    'Todos os poderes... Você devia estar do meu lado.': ['todos-poderes', 1054640, 80466],
    'Você ainda carrega a minha energia, Lix.': ['minha-energia', 1135106, 67510],
    'Você era o meu melhor soldado, Viraka.': ['melhor-soldado', 1202616, 67510],
    'Você não era ninguém sem nós.': ['ninguem-sem-nos', 1270126, 65002],
    'Vocês não desistem, né? É agora que vocês vão morrer.': ['nao-desistem', 1335128, 87990],
    'Vocês não venceram. Só me mostraram o quanto ainda preciso crescer.': ['nao-venceram', 1423118, 103454],
    'Ninguém consegue matar esse idiota.': ['esse-idiota', 1526572, 58314]
  },
  zuckie: {
    'Hora do jantar!': ['ultimate', 0, 58314],
    'Agora eu fiquei com fome de verdade!': ['fome-de-verdade', 58314, 65002],
    'Cadê a sua irmãzinha? Ficou com medo?': ['irmazinha', 123316, 67510],
    'Eu ainda... estou com fome...': ['ainda-com-fome', 190826, 75033],
    'Eu vou engolir vocês inteiros!': ['engolir', 265859, 66256],
    'Os irmãozinhos vieram juntos. Vou devorar os dois de uma vez!': ['irmaozinhos', 332115, 104708],
    'Que cheiro bom... Quatro heróis fresquinhos.': ['cheiro-bom', 436823, 104708],
    'Sem o irmão para te proteger?': ['sem-o-irmao', 541531, 57061],
    'Você cheira a herói agora. Que nojo.': ['que-nojo', 598592, 80466]
  },
  neal: {
    'Pisca, e você já perdeu!': ['ultimate', 0, 54553],
    'Ah... não.': ['ah-nao', 54553, 44522],
    'O Void... vai apagar todos vocês.': ['void-vai-apagar', 99075, 78794],
    'O traidor voltou! Sentiu saudade?': ['traidor', 177869, 77541],
    'Olha só quem apareceu. Ainda correndo de mim?': ['olha-so', 255410, 75033],
    'Você era uma de nós!': ['uma-de-nos', 330443, 44522],
    'Vocês batem forte. Mas ninguém me alcança!': ['batem-forte', 374965, 81720],
    'Vocês demoraram. Eu já dei três voltas na cidade.': ['demoraram', 456685, 72525],
    'Vocês estão me deixando com raiva!': ['com-raiva', 529210, 54553],
    'Void! Me tira daqui!': ['me-tira-daqui', 583763, 49537],
    'Câmera lenta? Para mim isso é velocidade normal!': ['camera-lenta', 633300, 63748]
  },
  arauto: {
    'Fogo à vontade!': ['ultimate', 0, 44522],
    'Quatro heróis? Eu trouxe munição para vinte.': ['municao-para-vinte', 44522, 75033],
    'Desertor. Guardei uma bala com o seu nome.': ['desertor', 119555, 75033],
    'Chega de aquecimento.': ['aquecimento', 194588, 44522],
    'Então levem TUDO de uma vez!': ['levem-tudo', 239110, 54553],
    'Não. Não, não, não...': ['nao-nao', 293663, 55807],
    'Sem... munição.': ['sem-municao', 349470, 57061]
  },
  espectro: {
    'O seu ataque agora é meu.': ['ultimate', 0, 57061],
    'Eu já analisei cada um de vocês. Nenhum passa de um rascunho.': ['rascunho', 57061, 87990],
    'O dono veio pessoalmente. Que eficiente.': ['dono', 145051, 80466],
    'Eu calculei que você nos trairia. Só errei o dia.': ['trairia', 225517, 75033],
    'Recalculando a sua derrota.': ['recalculando', 300550, 58314],
    'Impossível. O cálculo... estava certo.': ['impossivel', 358864, 73779],
    'Quatro escudos. Quatro heróis. O cálculo é simples.': ['quatro-escudos', 432643, 81720],
    'Meu relógio é interno. O seu truque falhou.': ['relogio', 514363, 73779]
  },
  imperador: {
    'Ajoelhem-se diante do maior de todos!': ['ultimate', 0, 68763],
    'Vocês passaram pelos meus guardas. Que gracinha.': ['gracinha', 68763, 81720],
    'Só existe lugar para um Mega Fire. E ele usa coroa.': ['coroa', 150483, 86736],
    'Vocês ousam ferir um imperador?': ['ousam', 237219, 58314],
    'Soldados! Protejam o seu imperador!': ['soldados', 295533, 63748],
    'Chega de brincadeira. Sintam os sete elementos!': ['sete-elementos', 359281, 77541],
    'Cem soldados e nenhum serve para nada. Eu mesmo termino isso.': ['cem-soldados', 436822, 91751],
    'Sete elementos. Um só imperador!': ['um-so', 528573, 70017],
    'Eu não me ajoelho. Eu sou o maior de todos os Mega Fires!': ['nao-ajoelho', 598590, 94259],
    'Casa? Eu sou o maior Mega Fire de todas as dimensões. O resto é cópia.': ['copia', 692849, 128950],
    'Soldados! Todos vocês! Tirem esse lixo da minha arena!': ['lixo', 821799, 87990],
    'E desta vez eu luto junto com eles.': ['luto-junto', 909789, 63748]
  },
  gelc: {
    'Voltem para a era do gelo!': ['ultimate', 0, 57061],
    'Quem deixou você sair da jaula?': ['jaula', 57061, 63748],
    'Eu dormia em paz. Vocês me acordaram num mundo onde não sobrou ninguém.': ['dormia', 120809, 100946],
    'Vocês espantaram o Void. A radiação dele derreteu o meu gelo.': ['espantaram', 221755, 90497],
    'Então vão assistir.': ['assistir', 312252, 52045],
    'Agora só faltam vocês.': ['faltam', 364297, 57061],
    'Vocês lutaram contra o meu disfarce.': ['disfarce', 421358, 58314],
    'Vocês são mais quentes do que eu pensava.': ['quentes', 479672, 62494],
    'Enquanto houver gelo, eu fico de pé.': ['houver-gelo', 542166, 68763],
    'Meus guardiões viraram poça. Então eu mesmo congelo vocês.': ['guardioes', 610929, 94259],
    'Eu sou o fim do mundo!': ['rex-ultimate', 705188, 55807],
    'Eu sobrevivi a um meteoro!': ['rex-meteoro', 760995, 59986],
    'Eu não preciso de ninguém!': ['rex-ninguem', 820981, 52045],
    'De novo... não...': ['rex-de-novo', 873026, 65002]
  }
};
// </vozes dos vilões>
var PRONUNCIA = { 'MEGA FIRE': 'Mega Fáier', 'Mega Fire': 'Mega Fáier', Fraslayer: 'Frésleyer', Hyneon: 'Hineom', Garraveloz: 'Garra Velóz', Shurick: 'Xúrik', Felix: 'Félix', Viraka: 'Viráka', 'Shadow Blade': 'Xédou Bleid', 'Lang Chang': 'Lang Tchang', Peter: 'Píter', Lix: 'Liks', 'Clock Clock': 'Clók Clók', Neal: 'Níal', Zuckie: 'Zâki', Void: 'Vóid', Fern: 'Férn', Max: 'Méks', TROCA: 'troca', ELEMENTAL: 'elementál', Aposto: 'Apósto', SOCO: 'soco', 'ATÔMICO': 'atômico', ISTO: 'isto', FINALMENTE: 'finalmente' };
var VOZES = { megafire: [1.35, 1.15, 0], fern: [.85, 1.05, 0], glilda: [1.15, 1.15, 1], garraveloz: [1.4, 1.3, 0], lang: [.8, .9, 0], shurick: [.95, 1, 1], felix: [1.2, 1.25, 0], max: [.95, 1, 0], viraka: [.75, 1.05, 0], cientista: [1.25, 1.2, 0], fraslayer: [.8, .9, 0], hyneon: [1.45, 1.15, 1], mira: [1.05, 1.05, 1], shadow: [.65, .92, 0], peter: [1.05, 1.02, 0], slicer: [.1, .8, 0], lix: [1, 1.02, 1], clock: [.7, 1, 0], neal: [1.1, 1.3, 0], zuckie: [.4, .95, 0], arauto: [.45, .88, 0], espectro: [.6, .95, 0], void: [.3, .82, 0] };
const NOMES = Object.assign({ slicer: 'Slicer', trovao: 'O Trovão', fogo: 'O Fogo', solar: 'O Solar', planta: 'O Planta', gelo: 'O Gelo', vento: 'O Vento', terra: 'O Terra' }, Object.fromEntries(Object.entries(H).map(([k, v]) => [k, v.nome])), Object.fromEntries(Object.entries(V).map(([k, v]) => [k, v.nome])));
const corDe = id => (H[id] || V[id] || EL[id] || { cor: id === 'slicer' ? '#ffcf1f' : '#ffffff' }).cor;
const Falas = {
  fila: [], at: null, ditas: new Set(), t: 0,
  mostra(o) { this.at = o; o.t = o.d || Math.max(1.7, .9 + o.texto.length * .052); const e = $('#legenda'); e.innerHTML = o.id ? `<b style="color:${corDe(o.id)}">${esc(NOMES[o.id] || o.id)}</b><span>${esc(o.texto)}</span>` : `<span class="dica">${esc(o.texto)}</span>`; e.classList.add('on'); if (o.voz) Voz.fala(o.id, o.texto, o.voz); else { const q = Voz.dono(o.id), w = FALAS_VILAO[q] && FALAS_VILAO[q][o.texto], k = w ? w[0] : FALA_GRAVADA[o.id] && FALA_GRAVADA[o.id][o.texto]; if (k && Voz.grava(q + '-' + k)) o.t = Math.max(o.t, Voz.at.buffer.duration + .2); } },
  diz(id, texto, o = {}) { const f = Object.assign({ id, texto, p: 1 }, o); if (this.at && f.p > this.at.p) { this.mostra(f); } else if (!this.at) this.mostra(f); else if (this.fila.length < 8) this.fila.push(f); },
  seq(L, ch) { if (ch) { if (this.ditas.has(ch)) return false; this.ditas.add(ch); } for (const [id, t] of L) this.diz(id, t); return true; },
  uma(id, t) { return this.seq([[id, t]], id + t); },
  dica(t, ch) { if (ch && this.ditas.has('d' + ch)) return; this.ditas.add('d' + ch); this.diz(null, t, { p: 2, d: 4.5 }); },
  passo(dt) { if (!this.at) { if (this.fila.length) this.mostra(this.fila.shift()); return; } this.at.t -= dt; if (this.at.t <= 0) { this.at = null; if (this.fila.length) this.mostra(this.fila.shift()); else $('#legenda').classList.remove('on'); } },
  limpa(tudo) { this.fila = []; this.at = null; if (tudo) this.ditas.clear(); const e = $('#legenda'); if (e) e.classList.remove('on'); }
};
const tem = (...a) => a.every(id => G.equipe.includes(id));
const emPe = (...a) => a.every(id => G.her.some(h => h.id === id && !h.caido && !h.fora));
const lider = () => tem('megafire') ? 'megafire' : tem('fern') ? 'fern' : G.equipe[3];
// conversas durante a luta: condição e falas
const CONVERSAS = [
  { v: 'neal', c: ['garraveloz'], f: [['garraveloz', 'Pisca não, senão você perde!']] }, { v: 'neal', c: ['viraka'], f: [['neal', 'O traidor voltou! Sentiu saudade?'], ['viraka', 'Vamos direto ao ponto: vocês perdem.']] }, { v: 'neal', c: ['lix'], f: [['neal', 'Você era uma de nós!'], ['lix', 'Pois é. Todo mundo erra.']] },
  { v: 'zuckie', c: ['viraka'], f: [['zuckie', 'Você cheira a herói agora. Que nojo.']] }, { v: 'arauto', c: ['viraka'], f: [['arauto', 'Desertor. Guardei uma bala com o seu nome.']] }, { v: 'espectro', c: ['viraka'], f: [['espectro', 'Eu calculei que você nos trairia. Só errei o dia.']] },
  { v: 'void', c: ['viraka'], f: [['void', 'Você era o meu melhor soldado, Viraka.'], ['viraka', 'E você era o meu pior show.']] }, { v: 'void', c: ['viraka'], f: [['void', 'Eu te ofereci a energia roxa, e você recusou.'], ['viraka', 'Roxo nunca foi a minha cor.']] }, { v: 'void', c: ['lix'], f: [['void', 'Você ainda carrega a minha energia, Lix.'], ['lix', 'Carrego. E vou devolver tudo de uma vez.']] }, { v: 'void', c: ['lix'], f: [['void', 'Você não era ninguém sem nós.'], ['lix', 'Eu fazia o trabalho, e vocês ficavam com a fama.']] },
  { v: 'void', c: ['mira'], f: [['void', 'Todos os poderes... Você devia estar do meu lado.'], ['mira', 'Eu ando com quem eu gosto.']] }, { v: 'void', c: ['shadow'], f: [['void', 'Essa magia... Quem te ensinou?'], ['shadow', 'Alguém melhor que você.']] }, { v: 'void', c: ['shurick'], f: [['void', 'Era isso que você tinha medo que eu virasse?']] }, { v: 'void', c: ['shurick'], f: [['void', 'Até você usa roxo, irmã. No fundo, somos iguais.']] }, { v: 'void', c: ['lang', 'lix'], f: [['void', 'O espaço pertence a mim!'], ['lang', 'Então segura!']] },
  { c: ['fern', 'megafire'], f: [['fern', 'Você manda, capitão. Eu abro o caminho.']] }, { c: ['fern', 'megafire'], el: 'planta', f: [['planta', 'Fern? Igual à samambaia?'], ['fern', 'NÃO É SAMAMBAIA!']] }, { c: ['felix', 'garraveloz'], f: [['garraveloz', 'Felix? … K-pop?'], ['felix', 'NÃO É DE KPOP!']], fim: ['fern', 'Bem-vindo ao clube.'] }, { c: ['felix', 'hyneon'], f: [['hyneon', 'Felix? … K-pop?'], ['felix', 'NÃO É DE KPOP!']], fim: ['fern', 'Bem-vindo ao clube.'] },
  { c: ['fraslayer', 'felix'], f: [['fraslayer', 'Felix, sai da frente da minha mira!'], ['felix', 'Relaxa, eu desvio! Provavelmente!']] }, { c: ['fraslayer', 'felix'], f: [['felix', 'Aposto que você não acerta aquele ali.'], ['fraslayer', 'Está me devendo um lanche.']] }, { c: ['max', 'shurick'], f: [['max', 'Fica tranquila, Shurick. Eu cubro você.'], ['shurick', 'Só não explode o meu traje de novo.']] },
  { c: ['hyneon', 'mira'], f: [['hyneon', 'Mira, você está bem?'], ['mira', 'Estou ótima! Olha lá, um vilão.']] }, { c: ['hyneon', 'mira'], f: [['mira', 'Fica atrás de mim. Não é porque eu me preocupo, é porque você atrapalha.'], ['hyneon', 'Você se preocupa siiim!']] }, { c: ['fern', 'glilda', 'mira', 'hyneon'], f: [['fern', 'A sua também não te escuta?'], ['mira', 'Nunca.']] },
  { c: ['cientista', 'garraveloz'], f: [['garraveloz', 'Mas qual é o seu nome de verdade?'], ['cientista', 'Cientista.'], ['garraveloz', 'E o sobrenome?'], ['cientista', '...O Cientista.']] }, { c: ['cientista', 'megafire'], f: [['cientista', 'Cuidado com o relógio! A garantia não cobre explosão.'], ['megafire', 'Foi você que fez ele explodir da última vez.'], ['cientista', 'Detalhes.']] }, { c: ['cientista'], f: [['cientista', 'Por que o meu jaleco está rasgado de novo?']] }, { c: ['cientista'], f: [['cientista', 'Toma, tem gosto de morango! ...Não garanto os efeitos colaterais.']] },
  { c: ['garraveloz', 'shadow', 'megafire'], f: [['garraveloz', 'Vira dragão e me dá uma carona?'], ['shadow', 'Eu sou um drake, não um táxi.'], ['megafire', 'Foco, vocês dois!']] }, { c: ['megafire', 'shadow'], f: [['megafire', 'Eu vou pela frente.'], ['shadow', 'E eu já estou atrás deles.']] }, { c: ['peter', 'megafire'], f: [['slicer', 'Me solta. Eu acabo com todos.'], ['peter', 'Não. Agora não.'], ['megafire', 'Eu não falei nada...'], ['peter', 'Não foi com você.']] },
  { c: ['lix', 'megafire'], f: [['megafire', 'Boa, Lix! A gente não ia conseguir sem você.'], ['lix', '...Obrigada. Ninguém nunca tinha me dito isso.']] }, { c: ['lix', 'viraka'], f: [['viraka', 'Lembra quando a gente trabalhava para eles?'], ['lix', 'Lembro. O café era horrível.']] }, { c: ['lix', 'felix'], f: [['felix', 'Eu me teleporto com muito mais estilo.'], ['lix', 'E eu levo todo mundo. Tchau!']] }, { c: ['clock', 'viraka'], f: [['viraka', 'Bela sede. Já pensou em vender?'], ['clock', 'Nem nos seus sonhos.']] }, { c: ['clock'], f: [['clock', 'Tempo é dinheiro. Vamos resolver isso rápido.']] }, { c: ['max'], f: [['max', 'Aposto uma carta que eu acerto daqui.']] }, { c: ['hyneon'], f: [['hyneon', 'Essa é para vocês!']] }, { c: ['felix'], f: [['felix', 'Tô aqui! Não, aqui! Errou!']] }
];
const Conv = {
  t: 8, i: 0, usadas: new Set(),
  passo(dt) { this.t -= dt; if (this.t > 0 || Falas.at || Falas.fila.length) return; const L = CONVERSAS.filter((x, i) => !this.usadas.has(i) && (!x.v || x.v === G.vil.id) && emPe(...x.c) && (!x.el || G.her.some(h => h.el === x.el))); if (!L.length) { this.t = 20; return; } const e = L.filter(x => x.v), x = e.length && Math.random() < .6 ? e[0] : pick(L); this.usadas.add(CONVERSAS.indexOf(x)); const f = [...x.f]; if (x.fim && emPe(x.fim[0])) f.push(x.fim); for (const [a, b] of f) Falas.diz(a, b); this.t = rnd(13, 20); }
};
// ===== Cutscenes: [quem, fala] e momentos especiais =====
function roteiroAntes(f) {
  const L = [], l = lider(), v = ORDEM_V[f]; const p = (a, b, enq) => L.push([a, b, enq]);
  if (f === 0) { if (tem('garraveloz')) { p('neal', 'Olha só quem apareceu. Ainda correndo de mim?', 'rosto'); p('garraveloz', 'Eu nunca mais corro de você. Agora eu corro até você.', 'rosto'); } else { p('neal', 'Vocês demoraram. Eu já dei três voltas na cidade.', 'rosto'); } if (tem('fern') && !tem('megafire')) p('fern', 'Equipe, comigo! Hoje sou eu quem comanda.', 'imponente'); else p(l, l === 'megafire' ? 'Equipe, juntos! Ninguém luta sozinho.' : 'Então vai ser a sua última volta.', 'imponente'); }
  if (f === 1) { if (tem('fern', 'glilda')) { p('zuckie', 'Os irmãozinhos vieram juntos. Vou devorar os dois de uma vez!', 'rosto'); p('fern', 'Fica atrás de mim, Glilda.', 'normal'); p('glilda', 'Nem pensar. Esse lagarto é nosso.', 'rosto'); } else if (tem('fern')) { p('zuckie', 'Cadê a sua irmãzinha? Ficou com medo?', 'rosto'); p('fern', 'Ela me deixou a parte divertida.', 'normal'); } else if (tem('glilda')) { p('zuckie', 'Sem o irmão para te proteger?', 'rosto'); p('glilda', 'Quem vai precisar de proteção é você.', 'normal'); } else { p('zuckie', 'Que cheiro bom... Quatro heróis fresquinhos.', 'rosto'); p(l, 'Hoje o jantar foi cancelado.', 'normal'); } }
  if (f === 2) { p('arauto', 'Quatro heróis? Eu trouxe munição para vinte.', 'rosto'); p(l, 'Espalhem-se e usem a cobertura!', 'imponente'); }
  if (f === 3) { p('espectro', 'Eu já analisei cada um de vocês. Nenhum passa de um rascunho.', 'rosto'); if (tem('clock')) { p('clock', 'Você invadiu a minha empresa. Isso vai sair caro.', 'normal'); p('espectro', 'O dono veio pessoalmente. Que eficiente.', 'imponente'); return L; } L.push(['@clock']); p('clock', "Bem-vindos à Harry's Company. Desculpem a bagunça."); if (tem('megafire')) { p('megafire', 'Harry! Precisa de ajuda?', 'normal'); p('clock', 'Preciso. Mas eu cuido do prejuízo depois.', 'normal'); } else { p(l, 'Harry! Lute com a gente.', 'normal'); p('clock', 'Tempo é dinheiro. Vamos resolver isso rápido.', 'normal'); } }
  if (f === 4) { if (tem('shurick')) { L.push(['@irmaos']); p('void', 'De todos os heróis, tinha que ser você, Shurick.', 'normal'); p('shurick', 'Eu não vim como heroína. Vim como sua irmã.', 'normal'); p('void', 'Meia-irmã. Você fez questão de me lembrar disso no dia em que me recusou.', 'rosto'); p('shurick', 'Eu recusei porque você ainda não estava pronto. Não porque não te amava.', 'rosto'); p('void', 'Então olhe bem. Agora eu estou pronto.', 'imponente'); L.push(['@mascara']); } else { p('void', 'Vocês não desistem, né? É agora que vocês vão morrer.', 'rosto'); if (tem('felix')) p('felix', 'Que clima pesado... Alguém trouxe pipoca?', 'normal'); } }
  return L;
}
function roteiroDepois(f) {
  const L = [], l = lider(), p = (a, b, enq) => L.push([a, b, enq]);
  if (f === 0) { if (tem('garraveloz')) p('garraveloz', 'Você era rápido, Neal. Mas nunca foi forte.'); else p(l, 'Um a menos. Faltam quatro.'); p('neal', 'O Void... vai apagar todos vocês.', 'rosto'); }
  if (f === 1) { p('zuckie', 'Eu ainda... estou com fome...', 'rosto'); p(tem('glilda') ? 'glilda' : tem('fern') ? 'fern' : l, tem('glilda') ? 'Fecha a boca e dorme, lagarto.' : 'Acabou, Zuckie.'); }
  if (f === 2) { p('arauto', 'Sem... munição.', 'rosto'); p(tem('lang') ? 'lang' : l, tem('lang') ? 'Respirem. Nós já vencemos.' : tem('clock') ? 'O próximo está na torre da minha empresa. Vamos!' : 'O próximo está na torre do Harry. Vamos!'); }
  if (f === 3) { p('espectro', 'Impossível. O cálculo... estava certo.', 'rosto'); p('clock', 'Alguém anota: comprar vidros novos.'); if (tem('clock')) p('clock', 'A reforma fica para depois. Vamos acabar com isso na Times Square.'); else p('clock', 'Vão. Eu fico para reconstruir a empresa. Acabem com isso na Times Square.'); }
  if (f === 4) { p('void', 'Vocês não venceram. Só me mostraram o quanto ainda preciso crescer.', 'rosto'); L.push(['@portal']); if (tem('shurick')) p('shurick', 'Eu vou te esperar, irmão. O tempo que for.', 'rosto'); else p(l, 'Ele vai voltar. E nós vamos estar prontos.', 'imponente'); }
  return L;
}
