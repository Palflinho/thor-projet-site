/* Thor Project: site do jogo. Sem dependencias; abre direto do disco ou de qualquer servidor estatico.
   Dados: data/data.js (gerado por tools/gen_site_data.py) e data/media.js (midias, edite a mao). */
(function () {
	'use strict';
	var TAL = window.THOR_TALENTS || [];
	var PRO = window.THOR_PROFS || { professions: [], points: 25, gates: [] };
	var MEDIA = window.THOR_MEDIA || { videos: [], comparacoes: [], galeria: [] };
	var app = document.getElementById('app');

	/* ---------- utilidades ---------- */
	function h(tag, attrs, kids) {
		var e = document.createElement(tag);
		if (attrs) for (var k in attrs) {
			if (k === 'class') e.className = attrs[k];
			else if (k === 'html') e.innerHTML = attrs[k];
			else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), attrs[k]);
			else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
		}
		(kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
		return e;
	}
	function html(s) { var d = document.createElement('div'); d.innerHTML = s; return d; }
	function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
	function page(cls) { var w = h('div', { class: 'wrap page' + (cls ? ' ' + cls : '') }); app.innerHTML = ''; app.appendChild(w); return w; }
	function fullpage() { app.innerHTML = ''; return app; }

	/* ---------- visualizador de imagem ---------- */
	var lb = h('div', { class: 'lightbox', onclick: function () { lb.classList.remove('on'); } }, [h('img')]);
	document.body.appendChild(lb);
	function zoom(src) { lb.firstChild.src = src; lb.classList.add('on'); }

	/* ---------- midia com "em breve" se o arquivo nao existe ---------- */
	function soon(txt) { return h('div', { class: 'soonbox' }, [h('div', null, [h('span', { html: '&#127916;' }), 'Em breve', h('div', { class: 'mute' }, [txt || ''])])]); }
	function mediaEl(m) {
		var holder = h('div');
		function fail() { holder.innerHTML = ''; holder.appendChild(soon(m.titulo)); }
		var el;
		if (m.tipo === 'video') {
			el = h('video', { controls: 'controls', preload: 'metadata', playsinline: 'playsinline' });
			el.addEventListener('error', fail); el.src = m.arq;
			el.addEventListener('loadedmetadata', function () { /* ok */ });
		} else {
			el = h('img', { alt: m.titulo || '', loading: 'lazy' });
			el.addEventListener('error', fail); el.src = m.arq;
			if (m.tipo !== 'gif') el.addEventListener('click', function () { zoom(m.arq); });
		}
		holder.appendChild(el);
		return holder;
	}
	function mediaCard(m) {
		return h('figure', null, [mediaEl(m), h('figcaption', null, [h('b', null, [m.titulo || '']), m.texto || ''])]);
	}

	/* ---------- comparador antes/depois ---------- */
	function compare(c) {
		var box = h('div', { class: 'cmp' });
		var thor = h('img', { alt: 'Thor', src: c.thor });
		var orig = h('img', { class: 'top', alt: 'RO original', src: c.orig });
		var bar = h('div', { class: 'bar' });
		box.appendChild(thor); box.appendChild(orig); box.appendChild(bar);
		box.appendChild(h('span', { class: 'lbl l' }, ['RO original']));
		box.appendChild(h('span', { class: 'lbl r' }, ['Thor']));
		orig.addEventListener('error', function () { // sem a imagem do original: mostra so o Thor
			box.classList.add('solo'); orig.remove(); bar.remove();
			box.querySelector('.lbl.l').textContent = 'Original: em breve';
			thor.style.cursor = 'zoom-in'; thor.style.pointerEvents = 'auto'; thor.onclick = function () { zoom(c.thor); };
		});
		function set(x) {
			var r = box.getBoundingClientRect(); var p = Math.max(0, Math.min(1, (x - r.left) / r.width));
			orig.style.clipPath = 'inset(0 ' + ((1 - p) * 100) + '% 0 0)'; bar.style.left = (p * 100) + '%';
		}
		var drag = false;
		box.addEventListener('pointerdown', function (e) { if (box.classList.contains('solo')) return; drag = true; box.setPointerCapture(e.pointerId); set(e.clientX); });
		box.addEventListener('pointermove', function (e) { if (drag) set(e.clientX); });
		box.addEventListener('pointerup', function () { drag = false; });
		return h('figure', null, [box, h('figcaption', null, [h('b', null, [c.titulo]), c.texto || ''])]);
	}

	/* ---------- paginas ---------- */
	function Home() {
		var root = fullpage();
		var hero = h('section', { class: 'hero' });
		hero.innerHTML =
			'<div class="wrap"><div>' +
			'<h1>O Ragnarok que você conhece,<br>em <span>HD-2D</span>.</h1>' +
			'<p class="lead">Thor Project é um remake do Ragnarok Online feito na Unreal Engine 5, com servidor próprio, visual novo, interface nova e sistemas que o RO nunca teve: árvores de talento, profissões, Códice de Mímir e muito mais.</p>' +
			'<div class="btns"><a class="btn main" href="#/instalar">Como instalar</a><a class="btn" href="#/conta">Criar minha conta</a><a class="btn" href="#/talentos">Ver os talentos</a><a class="btn" href="https://www.youtube.com/channel/UCmr88ij8mF-lviHi0ru9C0g" target="_blank" rel="noopener">Canal no YouTube</a></div>' +
			'<div class="badges"><span class="badge">Open Beta <b>EXP 45x</b></span><span class="badge">Renewal até <b>transclasse</b></span><span class="badge"><b>18</b> árvores de talento</span><span class="badge"><b>5</b> profissões</span><span class="badge">Interface em inglês</span></div>' +
			'</div><img class="logo" src="img/avatar_thor_400.png" alt="Logo do Thor Project"></div>';
		// chamada do Open Beta (data fixa: 11/12/2026)
		var dias = Math.ceil((new Date(2026, 11, 11) - new Date(new Date().setHours(0, 0, 0, 0))) / 86400000);
		var msg = dias > 1 ? 'Faltam <b>' + dias + ' dias</b>' : dias === 1 ? '<b>É amanhã!</b>' : dias === 0 ? '<b>É hoje!</b>' : '<b>O Open Beta já começou!</b>';
		root.appendChild(h('div', { class: 'betabar' }, [h('div', { class: 'wrap', html:
			'<span class="pulse"></span><span><b>OPEN BETA dia 11/12</b> · ' + msg + ' · EXP 45x · <a href="#/instalar">instale agora</a> e <a href="#/conta">crie a sua conta</a> pelo Discord</span>' })]));
		root.appendChild(hero);

		var w = h('div', { class: 'wrap' });
		var shots = h('div', { class: 'shots' });
		(MEDIA.galeria || []).slice(0, 3).forEach(function (g) {
			var im = h('img', { src: g.arq, alt: '', loading: 'lazy', onclick: function () { zoom(g.arq); } });
			shots.appendChild(h('figure', null, [im, h('figcaption', null, [g.legenda])]));
		});
		w.appendChild(shots);

		var nav = h('div', { class: 'grid g3 blk' });
		[['#/diferencas', 'O que muda do RO', 'Visual HD-2D, sistemas novos e a comparação lado a lado com o original.'],
		['#/talentos', 'Árvores de talento', 'Explore os talentos de cada uma das 18 classes, camada por camada.'],
		['#/profissoes', 'Profissões', 'Escudeiro, Domador, Encantador, Explorador e Escriba, com árvore e marcos.'],
		['#/midia', 'Vídeos e imagens', 'O jogo em movimento: trailer, GIFs e galeria.'],
		['#/instalar', 'Como instalar', 'Passo a passo, do Ragnarok original ao primeiro login.'],
		['#/conta', 'Criar conta', 'A conta é criada pelo Discord, em um minuto.']].forEach(function (c) {
			nav.appendChild(h('a', { class: 'card', href: c[0] }, [h('h3', null, [c[1]]), h('p', null, [c[2]])]));
		});
		w.appendChild(nav);

		var srv = h('section', { class: 'blk' });
		srv.innerHTML = '<h2>O servidor</h2><p class="sub">Servidor rAthena em modo <b>Renewal</b>. Tudo que o jogo tem de próprio é decidido pelo servidor: o cliente só mostra.</p>' +
			'<div class="grid g2"><div class="box"><table><tr><th colspan="2">Ficha técnica</th></tr>' +
			'<tr><td>Nome</td><td class="num">Thor Project</td></tr><tr><td>Modo</td><td>Renewal</td></tr>' +
			'<tr><td>Nível máximo</td><td class="num">Base 125 / Classe 70</td></tr><tr><td>Atributos máximos</td><td class="num">110</td></tr>' +
			'<tr><td>Classes</td><td>Até a transclasse, com as expandidas (Ninja, Pistoleiro, Taekwon e afins). Sem 3ª classe e sem Doram.</td></tr>' +
			'<tr><td>Guerra do Emperium / PvP</td><td>Fora por enquanto</td></tr><tr><td>Cliente</td><td>Unreal Engine 5 (Windows)</td></tr></table></div>' +
			'<div class="box"><table><tr><th>Taxas</th><th>Open Beta</th><th>Dia a dia</th></tr>' +
			'<tr><td>EXP de base, classe e quest</td><td class="num">45x</td><td class="num">20x</td></tr>' +
			'<tr><td>Drops comuns</td><td class="num">20x</td><td class="num">1x</td></tr>' +
			'<tr><td>Drops de MVP</td><td class="num">20x</td><td class="num">20x</td></tr>' +
			'<tr><td>Cartas de MVP</td><td class="num">1x</td><td class="num">1x</td></tr></table></div></div>' +
			'<p class="note">As taxas do Open Beta valem só durante o beta. Qualquer mudança é avisada no Discord.</p>';
		w.appendChild(srv);
		root.appendChild(w);
	}

	function Novidades() {
		var w = page();
		w.innerHTML = '<h1>Novidades</h1><p class="sub">O que chegou nas últimas versões. O launcher baixa só o que mudou.</p>' +
			'<h3>Versão 0.9.1</h3><div class="grid g2" style="margin-bottom:26px">' +
			'<div class="card"><span class="tag new">NOVO</span><b>Salão das profissões</b><p>Os cinco mestres das profissões agora ficam juntos na sala dos bancos da casa do ferreiro, em Prontera. O Austri (refino) e o Juan foram para a sala ao lado.</p></div>' +
			'<div class="card"><span class="tag fix">MELHORIA</span><b>Portais redesenhados</b><p>Os portais viraram uma coluna de luz azul, mais suave. O letreiro do mapa não aparece mais toda vez que você troca de sala dentro da mesma cidade, e o reflexo estranho dos portais na chuva foi removido.</p></div>' +
			'<div class="card"><span class="tag new">NOVO</span><b>Conta pelo Discord</b><p>As contas passaram a ser criadas pelo bot do Discord, com formulário privado. Veja <a href="#/conta">Criar conta</a>.</p></div>' +
			'<div class="card"><span class="tag new">NOVO</span><b>Gênero por personagem</b><p>Na criação do personagem você escolhe o gênero. Cada personagem da mesma conta pode ter o seu.</p></div></div>' +
			'<h3>Versão 0.9.0</h3><div class="grid g2">' +
			'<div class="card"><span class="tag new">NOVO</span><b>Sistema de profissões completo</b><p>Escudeiro, Domador, Encantador, Explorador e Escriba, cada um com árvore própria, marcos e ferramentas. Veja <a href="#/profissoes">Profissões</a>.</p></div>' +
			'<div class="card"><span class="tag new">NOVO</span><b>Livro de Pergaminhos</b><p>O Escriba cria pergaminhos de skill. Dá para colar páginas num livro, conjurar páginas guardadas e ler em voz alta para encurtar o tempo de conjuração.</p></div>' +
			'<div class="card"><span class="tag new">NOVO</span><b>Pesquisa e Mapa do Tesouro</b><p>O Explorador transforma o caderno de campo em Pergaminhos de Pesquisa (que somam abates ao Códice de Mímir) e vende Mapas do Tesouro que levam a escavações em Prontera.</p></div>' +
			'<div class="card"><span class="tag fix">CORREÇÃO</span><b>Menus de item</b><p>Itens que abrem menus (Pena do Escriba, Bolsa, bancadas) passaram a responder à sua escolha.</p></div></div>' +
			'<p class="note">Anúncios de cada versão ficam no canal de anúncios do Discord.</p>';
	}

	function Diferencas() {
		var w = page();
		w.appendChild(h('h1', null, ['O que o Thor tem de diferente']));
		w.appendChild(h('p', { class: 'sub' }, ['O RO é a base: sprites, mapas, skills e monstros. Em cima dele, o Thor tem desenho próprio. Arraste a barra para comparar o original com o Thor.']));
		var cm = h('div', { class: 'media' });
		(MEDIA.comparacoes || []).forEach(function (c) { cm.appendChild(compare(c)); });
		w.appendChild(cm);

		var s = h('section', { class: 'blk' });
		s.innerHTML = '<h2>Sistemas novos</h2><div class="grid g3">' +
			'<div class="card"><h3>Visual HD-2D</h3><p>Sprites 2D em cenário 3D, com iluminação dinâmica, sombras, profundidade de campo, clima e ciclo de dia e noite controlados pelo servidor.</p></div>' +
			'<div class="card"><h3>Animações novas</h3><p>As skills das classes principais ganharam animações novas, feitas uma a uma e testadas de dia e de noite.</p></div>' +
			'<div class="card"><h3>Talentos por classe</h3><p>Cada classe tem uma árvore de talentos própria, que muda e reforça skills sem substituir o RO que você conhece. <a href="#/talentos">Ver as árvores</a>.</p></div>' +
			'<div class="card"><h3>Profissões</h3><p>Cinco profissões que qualquer classe pode escolher, com árvore própria, marcos e banca de serviços. <a href="#/profissoes">Ver as profissões</a>.</p></div>' +
			'<div class="card"><h3>Síntese e Grade</h3><p>Equipamentos podem receber atributos aleatórios (Síntese) e subir de Grau. A Síntese usa pedras que vêm de monstros raros e MVPs.</p></div>' +
			'<div class="card"><h3>Monstros Raros</h3><p>Todo monstro comum tem uma pequena chance de nascer como Elite, mais forte e com drops especiais. O servidor anuncia quando um aparece.</p></div>' +
			'<div class="card"><h3>Códice de Mímir</h3><p>Um livro de monstros e itens da sua conta. Cada espécie derrotada abre fichas, revela dados e rende Pontos de Conhecimento.</p></div>' +
			'<div class="card"><h3>Pets são mercenários</h3><p>Seu pet luta ao seu lado com quatro skills próprias, ganha lealdade e evolui.</p></div>' +
			'<div class="card"><h3>Interface nova</h3><p>HUD redesenhada com a arte do cliente original, janelas modernas, minimapa redondo, comparador de equipamentos e marcadores de grupo.</p></div>' +
			'<div class="card"><h3>Controle e WASD</h3><p>Jogue com mouse, WASD ou controle. O jogo tem suporte a gamepad.</p></div>' +
			'<div class="card"><h3>Campo de Treinamento</h3><p>Todo personagem novo começa em um tutorial de 5 fases. Para voltar depois, use <code>@treino</code>.</p></div>' +
			'<div class="card"><span class="tag soon">EM BREVE</span><h3>Shaman e Dark Knight</h3><p>Duas classes novas a caminho. Os sprites já foram testados no cliente; faltam skills e efeitos.</p></div></div>';
		w.appendChild(s);
		w.appendChild(h('div', { class: 'btns' }, [h('a', { class: 'btn main', href: '#/midia' }, ['Ver vídeos e GIFs'])]));
	}

	function Midia() {
		var w = page();
		w.appendChild(h('h1', null, ['Vídeos e imagens']));
		w.appendChild(h('p', { class: 'sub', html: 'O jogo em movimento. Clique nas imagens para ampliar. Mais vídeos e novidades no nosso <a href="https://www.youtube.com/channel/UCmr88ij8mF-lviHi0ru9C0g" target="_blank" rel="noopener">canal no YouTube</a>.' }));
		var m = h('div', { class: 'media' });
		(MEDIA.videos || []).forEach(function (v) { m.appendChild(mediaCard(v)); });
		w.appendChild(m);
		w.appendChild(h('h2', { style: 'margin-top:44px' }, ['Galeria']));
		var g = h('div', { class: 'shots' });
		(MEDIA.galeria || []).forEach(function (it) {
			g.appendChild(h('figure', null, [h('img', { src: it.arq, alt: '', loading: 'lazy', onclick: function () { zoom(it.arq); } }), h('figcaption', null, [it.legenda])]));
		});
		w.appendChild(g);
	}

	/* ---------- arvores de talento ---------- */
	function nodeEl(n, q) {
		var cls = 'node' + (n.c ? ' cap' : '');
		if (q) cls += (norm(n.n + ' ' + n.d).indexOf(q) >= 0) ? ' hit' : ' dim';
		var kids = [h('span', { class: 'rk' }, ['0/' + n.m]), h('b', null, [n.n]), h('p', null, [n.d])];
		if (n.r && n.r !== 'nenhum') kids.push(h('div', { class: 'rq' }, ['Requer: ' + n.r]));
		return h('div', { class: cls }, kids);
	}
	function layersView(nodes, q, gates) {
		var by = {};
		nodes.forEach(function (n) { (by[n.l] = by[n.l] || []).push(n); });
		var box = h('div', { class: 'layers' });
		Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).forEach(function (l) {
			var ln = h('div', { class: 'ln' }, ['Camada ' + l]);
			if (gates && gates[l - 1] != null) ln.appendChild(h('small', null, ['nível ' + gates[l - 1]]));
			var row = h('div', { class: 'nodes' });
			by[l].forEach(function (n) { row.appendChild(nodeEl(n, q)); });
			box.appendChild(h('div', { class: 'layer' }, [ln, row]));
		});
		return box;
	}
	function classTotal(c) { return c.trees.reduce(function (a, t) { return a + t.nodes.length; }, 0); }

	function Talentos(key, ti) {
		var w = page();
		if (!key) {
			w.appendChild(h('h1', null, ['Árvores de talento']));
			w.appendChild(h('p', { class: 'sub', html: 'Cada classe tem quatro ou cinco árvores de talento. Os talentos mudam e reforçam as skills que você já conhece, sem substituí-las. Os de camada final, marcados como <b>MESTRE</b>, trocam o efeito de uma skill. Escolha uma classe ou busque por um talento ou skill.' }));
			var out = h('div');
			var inp = h('input', { class: 'search', type: 'search', placeholder: 'Buscar talento ou skill (ex.: Pierce, cura, veneno)...' });
			w.appendChild(h('div', { class: 'tools' }, [inp]));
			w.appendChild(out);
			function draw() {
				var q = norm(inp.value.trim());
				out.innerHTML = '';
				if (q.length < 2) {
					var g = h('div', { class: 'grid g3' });
					TAL.forEach(function (c) {
						g.appendChild(h('a', { class: 'card classcard', href: '#/talentos/' + c.key }, [h('h3', null, [c.name]),
							h('div', { class: 'meta' }, [c.trees.map(function (t) { return t.name; }).join(' · ')]),
							h('p', null, [classTotal(c) + ' talentos em ' + c.trees.length + ' árvores'])]));
					});
					out.appendChild(g); return;
				}
				var found = 0, list = h('div', { class: 'grid g3' });
				TAL.forEach(function (c) {
					c.trees.forEach(function (t, i) {
						t.nodes.forEach(function (n) {
							if (norm(n.n + ' ' + n.d).indexOf(q) >= 0 && found < 90) {
								found++;
								var el = nodeEl(n, '');
								var a = h('a', { href: '#/talentos/' + c.key + '/' + i, style: 'color:inherit' }, [h('div', { class: 'mute', style: 'font-size:.78rem;margin-bottom:3px' }, [c.name + ' › ' + t.name + ' › camada ' + n.l]), el]);
								list.appendChild(a);
							}
						});
					});
				});
				out.appendChild(h('p', { class: 'mute' }, [found + (found >= 90 ? '+ resultados (mostrando os primeiros 90)' : ' resultado(s)')]));
				out.appendChild(list);
			}
			inp.addEventListener('input', draw); draw();
			return;
		}
		var c = TAL.filter(function (x) { return x.key === key; })[0];
		if (!c) { w.appendChild(h('p', null, ['Classe não encontrada.'])); return; }
		ti = Math.min(Math.max(parseInt(ti || '0', 10) || 0, 0), c.trees.length - 1);
		var tr = c.trees[ti];
		w.appendChild(h('a', { class: 'back', href: '#/talentos' }, ['‹ Todas as classes']));
		w.appendChild(h('h1', null, [c.name]));
		var chips = h('div', { class: 'chips', style: 'margin-bottom:10px' });
		TAL.forEach(function (x) { chips.appendChild(h('a', { class: 'chip' + (x.key === key ? ' on' : ''), href: '#/talentos/' + x.key }, [x.name])); });
		w.appendChild(chips);
		var tabs = h('div', { class: 'treetabs' });
		c.trees.forEach(function (t, i) { tabs.appendChild(h('a', { class: 'chip' + (i === ti ? ' on' : ''), href: '#/talentos/' + key + '/' + i }, [t.name + ' (' + t.nodes.length + ')'])); });
		w.appendChild(tabs);
		if (tr.sub) w.appendChild(h('p', { class: 'treeinfo' }, [tr.sub]));
		var inp2 = h('input', { class: 'search', type: 'search', placeholder: 'Destacar talento nesta árvore...' });
		var holder = h('div');
		function d2() { holder.innerHTML = ''; var q = norm(inp2.value.trim()); holder.appendChild(layersView(tr.nodes, q.length >= 2 ? q : '')); }
		inp2.addEventListener('input', d2);
		w.appendChild(h('div', { class: 'tools' }, [inp2]));
		w.appendChild(holder); d2();
		w.appendChild(h('p', { class: 'note' }, ['O número ao lado do nome é o máximo de pontos que o talento aceita. O jogo mostra o mesmo desenho na janela de skills; aqui você pode planejar a sua escolha com calma.']));
	}

	/* ---------- profissoes ---------- */
	function Profissoes(key) {
		var w = page();
		if (!key) {
			w.appendChild(h('h1', null, ['Profissões']));
			w.appendChild(h('p', { class: 'sub' }, ['Uma profissão por personagem, para sempre. Qualquer classe pode escolher uma, a partir do nível de base 45, conversando com um dos cinco mestres em Prontera (casa do ferreiro). Cada profissão tem nível de 1 a 50 e uma árvore própria de ' + PRO.points + ' pontos, separada dos talentos.']));
			var g = h('div', { class: 'grid g3' });
			PRO.professions.forEach(function (p) {
				g.appendChild(h('a', { class: 'card', href: '#/profissoes/' + p.key }, [h('h3', null, [p.name]), h('div', { class: 'mute', style: 'font-size:.85rem' }, ['Árvore ' + p.tree + ' · ' + p.nodes.length + ' nós']), h('p', null, [p.summary])]));
			});
			g.appendChild(h('div', { class: 'card' }, [h('h3', null, ['Banca de serviços']), h('p', null, ['Profissionais abrem a sua banca para atender pedidos de outros jogadores. Servir os outros rende XP da profissão.'])]));
			w.appendChild(g);
			w.appendChild(h('p', { class: 'note' }, ['A profissão ganha XP ao criar, coletar e servir outros jogadores. Existe um teto diário para criar e coletar; servir não entra no teto. As camadas da árvore abrem nos níveis ' + PRO.gates.join(', ') + ' da profissão.']));
			return;
		}
		var p = PRO.professions.filter(function (x) { return x.key === key; })[0];
		if (!p) { w.appendChild(h('p', null, ['Profissão não encontrada.'])); return; }
		w.appendChild(h('a', { class: 'back', href: '#/profissoes' }, ['‹ Todas as profissões']));
		w.appendChild(h('h1', null, [p.name]));
		var chips = h('div', { class: 'chips', style: 'margin-bottom:14px' });
		PRO.professions.forEach(function (x) { chips.appendChild(h('a', { class: 'chip' + (x.key === key ? ' on' : ''), href: '#/profissoes/' + x.key }, [x.name])); });
		w.appendChild(chips);
		w.appendChild(h('p', { class: 'sub' }, [p.summary]));
		if (p.marcos.length) {
			w.appendChild(h('h2', { style: 'margin-top:26px' }, ['Marcos']));
			p.marcos.forEach(function (m) { w.appendChild(h('div', { class: 'marco' }, [h('b', null, [m.titulo ? m.titulo + ': ' : '']), m.texto])); });
		}
		w.appendChild(h('h2', { style: 'margin-top:30px' }, ['Árvore ' + p.tree]));
		w.appendChild(layersView(p.nodes, '', PRO.gates));
	}

	/* ---------- instalar / conta / faq ---------- */
	function Instalar() {
		var w = page();
		w.innerHTML = '<h1>Guia de instalação</h1><p class="sub">Leva uns 15 minutos. O Thor <b>não distribui</b> os arquivos da Gravity: ele lê a arte e o som da <b>sua</b> instalação do Ragnarok Online.</p>' +
			'<ol class="steps">' +
			'<li><b>Instale o Ragnarok Online original.</b> Baixe pelo site oficial. O recomendado é o <b>iRO</b> (internacional); o <b>LATAM</b> também funciona. Não precisa criar conta nem jogar lá: só precisamos da pasta instalada, a que tem o arquivo <code>data.grf</code>. Anote onde ficou (por exemplo <code>C:\\Gravity\\Ragnarok</code>).</li>' +
			'<li><b>Baixe o ThorSetup.exe</b>: <a href="http://13.184.52.84:8088/ThorSetup.exe">clique aqui para baixar</a> (cerca de 1,8 GB). Se o navegador avisar que o arquivo não é comum, é normal: o instalador ainda não tem assinatura digital.</li>' +
			'<li><b>Execute o instalador.</b> Ele instala só para o seu usuário do Windows (não pede administrador) e cria os atalhos.</li>' +
			'<li><b>Abra o Thor Launcher.</b> Na primeira vez ele pede a pasta do Ragnarok: escolha a do passo 1. Depois ele confere se há versão nova e baixa só o que mudou.</li>' +
			'<li><b>Crie sua conta</b> pelo Discord (veja <a href="#/conta">Criar conta</a>). A tela de login do jogo não cria contas: entre com o mesmo usuário e senha que você escolheu no Discord.</li>' +
			'<li><b>Clique em Play.</b> Crie o personagem e comece no Campo de Treinamento.</li></ol>' +
			'<div class="grid g2" style="margin-top:22px">' +
			'<div class="card"><h3>Requisitos</h3><p>Windows 10 ou 11 de 64 bits, o Ragnarok Online original instalado, espaço livre para o jogo (o instalador tem cerca de 1,8 GB) e conexão estável. Os requisitos de placa de vídeo e memória serão medidos durante o beta e divulgados aqui.</p></div>' +
			'<div class="card"><h3>Dicas</h3><p>Toda atualização vem pelo launcher: não é preciso baixar o instalador de novo. O primeiro acesso a cada cidade demora um pouco mais, porque o jogo monta os arquivos na primeira vez. Para desinstalar, use Configurações do Windows &gt; Aplicativos &gt; Thor Project.</p></div></div>';
	}
	function Conta() {
		var w = page();
		w.innerHTML = '<h1>Criar conta pelo Discord</h1><p class="sub">Para manter o servidor organizado, as contas são criadas pelo nosso Discord, com um comando do bot. Cada pessoa tem direito a uma conta de jogo, e dentro dela você cria os personagens que quiser, de qualquer gênero.</p>' +
			'<ol class="steps">' +
			'<li><b>Entre no <a href="https://discord.gg/uRQegcCYSs">Discord do Thor Project</a></b> e aceite as regras.</li>' +
			'<li>No canal <code>#criar-conta</code>, digite <code>/conta criar</code> e escolha o comando que o Discord sugere.</li>' +
			'<li>O bot abre um formulário só para você, onde você escolhe o <b>usuário</b> e a <b>senha</b> (use uma senha que não seja de outro serviço). Ninguém vê o que você digitou.</li>' +
			'<li>O bot responde, também só para você, que a conta foi criada. Anote o usuário e entre no jogo com ele e a senha.</li></ol>' +
			'<p class="note"><b>Esqueceu a senha?</b> Use <code>/conta senha</code> no mesmo canal para trocar, e <code>/conta ver</code> para lembrar o seu usuário. Se o seu Discord não for reconhecido, chame um moderador.</p>' +
			'<div class="btns"><a class="btn main" href="https://discord.gg/uRQegcCYSs">Entrar no Discord</a></div>';
	}
	function Faq() {
		var w = page();
		w.appendChild(h('h1', null, ['Perguntas frequentes']));
		[['O Thor é gratuito?', 'Sim, o jogo é gratuito para jogar. É um projeto de fã, sem fins lucrativos.'],
		['Preciso comprar o Ragnarok?', 'Não. Basta instalar o cliente oficial (gratuito) para o Thor ler os arquivos de arte e som. Não é preciso jogar nem ter conta lá.'],
		['A interface é em português?', 'Por enquanto a interface do jogo é em inglês. O guia e o Discord são em português.'],
		['Meu progresso some depois do beta?', 'O beta serve para testar: o servidor pode reiniciar a qualquer momento e dados de teste podem ser apagados. Qualquer limpeza será avisada no Discord.'],
		['Posso ter vários personagens?', 'Sim. Uma conta tem vários personagens, e cada um escolhe o seu gênero na criação.'],
		['Como volto ao Campo de Treinamento?', 'Digite @treino no chat.'],
		['Encontrei um bug. E agora?', 'Conte no canal #bugs do Discord, dizendo o que aconteceu, onde e o que você estava fazendo. Capturas de tela ajudam muito.'],
		['O jogo não conecta.', 'Confira se o launcher terminou de atualizar, se o usuário e a senha estão certos e se a sua rede não bloqueia o jogo. Se continuar, chame a equipe no Discord.']
		].forEach(function (q) { w.appendChild(h('details', null, [h('summary', null, [q[0]]), h('p', null, [q[1]])])); });
	}

	/* ---------- rotas ---------- */
	function route() {
		var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
		var r = parts[0] || '';
		({ '': Home, novidades: Novidades, diferencas: Diferencas, midia: Midia, instalar: Instalar, conta: Conta, faq: Faq,
			talentos: function () { Talentos(parts[1], parts[2]); }, profissoes: function () { Profissoes(parts[1]); } }[r] || Home)();
		document.querySelectorAll('#menu a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-r') === r); });
		document.getElementById('menu').classList.remove('open');
		window.scrollTo(0, 0);
	}
	document.getElementById('burger').addEventListener('click', function () { document.getElementById('menu').classList.toggle('open'); });
	window.addEventListener('hashchange', route);
	route();
})();
