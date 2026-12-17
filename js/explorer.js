/* Thor Project: explorador de talentos e profissoes (EN e PT). Dados: data/data.js (gerado) e data/profs_en.js. */
(function () {
	'use strict';
	var EN = document.documentElement.lang.indexOf('pt') !== 0;
	var TAL = window.THOR_TALENTS || [];
	var PRO = window.THOR_PROFS || { professions: [], points: 25, gates: [] };
	var PEN = window.THOR_PROFS_EN || { names: {}, marcos: {}, nodes: {} };
	var app = document.getElementById('app');
	var kind = document.body.getAttribute('data-page');

	var S = EN ? {
		talH: 'Talent trees', talSub: 'Every class has four talent trees (Ninja and Super Novice have five), with 33 points per character: 21 up to level 99 and 12 more from level 101 to 123. Talents change and strengthen the skills you already know. <b>MASTER</b> talents, in the last layer, evolve a skill. Pick a class or search for any talent or skill.',
		search: 'Search a talent or skill (e.g. Pierce, heal, poison)...', highlight: 'Highlight a talent in this tree...',
		talents: 'talents', trees: 'trees', in: 'in', results: 'result(s)', first90: '+ results (showing the first 90)',
		all: '‹ All classes', notFound: 'Not found.', layer: 'Layer', level: 'level', req: 'Requires: ', cap: 'MASTER',
		talNote: 'The number next to each name is the maximum number of points that talent accepts. The game shows the same layout in the skill window; here you can plan your build at your own pace.',
		proH: 'Professions', proSub: function (p) { return 'One profession per character, for good. Any class can choose one from base level 45, by talking to one of the five masters in town. Each profession has levels 1 to 50 and its own tree of ' + p + ' points, separate from talents.'; },
		tree: 'Tree', nodes: 'nodes', stallH: 'Service stall', stallP: 'Professionals open a stall to take orders from other players. Serving others earns profession XP.',
		proNote: function (g) { return 'A profession earns XP by crafting, gathering and serving other players. Crafting and gathering have a daily cap; serving does not. Tree layers open at profession levels ' + g + '.'; },
		allP: '‹ All professions', marcos: 'Milestones', none: 'none'
	} : {
		talH: 'Árvores de talento', talSub: 'Cada classe tem quatro árvores de talento (Ninja e Super Aprendiz têm cinco), com 33 pontos por personagem: 21 até o nível 99 e mais 12 do 101 ao 123. Os talentos mudam e reforçam as skills que você já conhece. Os de <b>MESTRE</b>, na última camada, evoluem uma skill. Os nomes estão como no jogo, em inglês. Escolha uma classe ou busque um talento ou skill.',
		search: 'Buscar talento ou skill (ex.: Pierce, heal, poison)...', highlight: 'Destacar talento nesta árvore...',
		talents: 'talentos', trees: 'árvores', in: 'em', results: 'resultado(s)', first90: '+ resultados (mostrando os primeiros 90)',
		all: '‹ Todas as classes', notFound: 'Não encontrado.', layer: 'Camada', level: 'nível', req: 'Requer: ', cap: 'MESTRE',
		talNote: 'O número ao lado do nome é o máximo de pontos que o talento aceita. O jogo mostra o mesmo desenho na janela de skills; aqui você pode planejar a sua escolha com calma.',
		proH: 'Profissões', proSub: function (p) { return 'Uma profissão por personagem, para sempre. Qualquer classe pode escolher uma a partir do nível de base 45, conversando com um dos cinco mestres da cidade. Cada profissão tem nível de 1 a 50 e uma árvore própria de ' + p + ' pontos, separada dos talentos.'; },
		tree: 'Árvore', nodes: 'nós', stallH: 'Banca de serviços', stallP: 'Profissionais abrem uma banca para atender pedidos de outros jogadores. Servir os outros rende XP da profissão.',
		proNote: function (g) { return 'A profissão ganha XP ao criar, coletar e servir outros jogadores. Criar e coletar têm teto diário; servir não. As camadas da árvore abrem nos níveis ' + g + ' da profissão.'; },
		allP: '‹ Todas as profissões', marcos: 'Marcos', none: 'nenhum'
	};

	function h(tag, attrs, kids) {
		var e = document.createElement(tag);
		if (attrs) for (var k in attrs) {
			if (k === 'class') e.className = attrs[k];
			else if (k === 'html') e.innerHTML = attrs[k];
			else if (attrs[k] != null) e.setAttribute(k, attrs[k]);
		}
		(kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
		return e;
	}
	function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
	// tira notas internas de desenvolvimento do texto publico
	function clean(s) { return (s || '').replace(/\s*\((precisa|requires?) d?o? ?patch[^)]*\)/gi, ''); }

	/* ---------- profissoes: texto em ingles por cima do original ---------- */
	if (EN) {
		var byName = {};
		PRO.professions.forEach(function (p) {
			var n = PEN.names[p.key];
			p.nodes.forEach(function (nd) { byName[nd.n] = (PEN.nodes[nd.i] || [nd.n])[0]; });
			if (n) { p.name = n.name; p.tree = n.tree; p.summary = n.summary; }
			if (PEN.marcos[p.key]) p.marcos = PEN.marcos[p.key];
		});
		PRO.professions.forEach(function (p) {
			p.nodes.forEach(function (nd) {
				var tr = PEN.nodes[nd.i];
				if (tr) { nd.n = tr[0]; nd.d = tr[1]; }
				if (nd.r && nd.r !== 'nenhum') nd.r = nd.r.replace(/^(.*?)(\s+\d+)?$/, function (m, name, lv) { return (byName[name] || name) + (lv || ''); });
			});
		});
	}

	/* ---------- desenho das arvores ---------- */
	function nodeEl(n, q) {
		var cls = 'node' + (n.c ? ' cap' : '');
		var d = clean(n.d);
		if (q) cls += (norm(n.n + ' ' + d).indexOf(q) >= 0) ? ' hit' : ' dim';
		var kids = [h('span', { class: 'rk' }, ['0/' + n.m]), h('b', null, [n.n]), h('p', null, [d])];
		if (n.r && n.r !== 'nenhum' && n.r !== 'none') kids.push(h('div', { class: 'rq' }, [S.req + n.r]));
		return h('div', { class: cls, 'data-cap': S.cap }, kids);
	}
	function layersView(nodes, q, gates) {
		var by = {};
		nodes.forEach(function (n) { (by[n.l] = by[n.l] || []).push(n); });
		var box = h('div', { class: 'layers' });
		Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).forEach(function (l) {
			var ln = h('div', { class: 'ln' }, [S.layer + ' ' + l]);
			if (gates && gates[l - 1] != null) ln.appendChild(h('small', null, [S.level + ' ' + gates[l - 1]]));
			var row = h('div', { class: 'nodes' });
			by[l].forEach(function (n) { row.appendChild(nodeEl(n, q)); });
			box.appendChild(h('div', { class: 'layer' }, [ln, row]));
		});
		return box;
	}
	function total(c) { return c.trees.reduce(function (a, t) { return a + t.nodes.length; }, 0); }

	function Talents(key, ti) {
		app.innerHTML = '';
		if (!key) {
			app.appendChild(h('h1', null, [S.talH]));
			app.appendChild(h('p', { class: 'lead', html: S.talSub }));
			var out = h('div');
			var inp = h('input', { class: 'search', type: 'search', placeholder: S.search, 'aria-label': S.search });
			app.appendChild(h('div', { class: 'tools' }, [inp]));
			app.appendChild(out);
			var draw = function () {
				var q = norm(inp.value.trim());
				out.innerHTML = '';
				if (q.length < 2) {
					var g = h('div', { class: 'grid g3' });
					TAL.forEach(function (c) {
						g.appendChild(h('a', { class: 'card classcard', href: '#' + c.key }, [h('h3', null, [c.name]),
							h('div', { class: 'meta' }, [c.trees.map(function (t) { return t.name; }).join(' · ')]),
							h('p', null, [total(c) + ' ' + S.talents + ' ' + S.in + ' ' + c.trees.length + ' ' + S.trees])]));
					});
					out.appendChild(g); return;
				}
				var found = 0, list = h('div', { class: 'grid g3' });
				TAL.forEach(function (c) {
					c.trees.forEach(function (t, i) {
						t.nodes.forEach(function (n) {
							if (found < 90 && norm(n.n + ' ' + n.d).indexOf(q) >= 0) {
								found++;
								list.appendChild(h('a', { href: '#' + c.key + '/' + i, style: 'color:inherit;text-decoration:none' }, [
									h('div', { class: 'mute', style: 'font-size:.78rem;margin-bottom:4px' }, [c.name + ' › ' + t.name + ' › ' + S.layer.toLowerCase() + ' ' + n.l]), nodeEl(n, '')]));
							}
						});
					});
				});
				out.appendChild(h('p', { class: 'mute' }, [found + (found >= 90 ? S.first90 : ' ' + S.results)]));
				out.appendChild(list);
			};
			inp.addEventListener('input', draw); draw();
			return;
		}
		var c = TAL.filter(function (x) { return x.key === key; })[0];
		if (!c) { app.appendChild(h('p', null, [S.notFound])); return; }
		ti = Math.min(Math.max(parseInt(ti || '0', 10) || 0, 0), c.trees.length - 1);
		var tr = c.trees[ti];
		app.appendChild(h('a', { class: 'back', href: '#' }, [S.all]));
		app.appendChild(h('h1', null, [c.name]));
		var chips = h('div', { class: 'chips', style: 'margin-bottom:10px' });
		TAL.forEach(function (x) { chips.appendChild(h('a', { class: 'chip' + (x.key === key ? ' on' : ''), href: '#' + x.key }, [x.name])); });
		app.appendChild(chips);
		var tabs = h('div', { class: 'treetabs' });
		c.trees.forEach(function (t, i) { tabs.appendChild(h('a', { class: 'chip' + (i === ti ? ' on' : ''), href: '#' + key + '/' + i }, [t.name + ' (' + t.nodes.length + ')'])); });
		app.appendChild(tabs);
		if (tr.sub) app.appendChild(h('p', { class: 'treeinfo' }, [tr.sub]));
		var inp2 = h('input', { class: 'search', type: 'search', placeholder: S.highlight, 'aria-label': S.highlight });
		var holder = h('div');
		var d2 = function () { holder.innerHTML = ''; var q = norm(inp2.value.trim()); holder.appendChild(layersView(tr.nodes, q.length >= 2 ? q : '')); };
		inp2.addEventListener('input', d2);
		app.appendChild(h('div', { class: 'tools' }, [inp2]));
		app.appendChild(holder); d2();
		app.appendChild(h('p', { class: 'note' }, [S.talNote]));
	}

	function Profs(key) {
		app.innerHTML = '';
		if (!key) {
			app.appendChild(h('h1', null, [S.proH]));
			app.appendChild(h('p', { class: 'lead' }, [S.proSub(PRO.points)]));
			var g = h('div', { class: 'grid g3', style: 'margin-top:26px' });
			PRO.professions.forEach(function (p) {
				g.appendChild(h('a', { class: 'card', href: '#' + p.key }, [h('h3', null, [p.name]),
					h('div', { class: 'mute', style: 'font-size:.85rem;margin-bottom:6px' }, [S.tree + ' ' + p.tree + ' · ' + p.nodes.length + ' ' + S.nodes]), h('p', null, [p.summary])]));
			});
			g.appendChild(h('div', { class: 'card' }, [h('h3', null, [S.stallH]), h('p', null, [S.stallP])]));
			app.appendChild(g);
			app.appendChild(h('p', { class: 'note' }, [S.proNote(PRO.gates.join(', '))]));
			return;
		}
		var p = PRO.professions.filter(function (x) { return x.key === key; })[0];
		if (!p) { app.appendChild(h('p', null, [S.notFound])); return; }
		app.appendChild(h('a', { class: 'back', href: '#' }, [S.allP]));
		app.appendChild(h('h1', null, [p.name]));
		var chips = h('div', { class: 'chips', style: 'margin-bottom:14px' });
		PRO.professions.forEach(function (x) { chips.appendChild(h('a', { class: 'chip' + (x.key === key ? ' on' : ''), href: '#' + x.key }, [x.name])); });
		app.appendChild(chips);
		app.appendChild(h('p', { class: 'lead' }, [p.summary]));
		if (p.marcos.length) {
			app.appendChild(h('h2', { style: 'margin-top:30px;font-size:1.6rem' }, [S.marcos]));
			p.marcos.forEach(function (m) { app.appendChild(h('div', { class: 'marco' }, [h('b', null, [m.titulo ? m.titulo + ': ' : '']), m.texto])); });
		}
		app.appendChild(h('h2', { style: 'margin-top:34px;font-size:1.6rem' }, [S.tree + ' ' + p.tree]));
		app.appendChild(layersView(p.nodes, '', PRO.gates));
	}

	function route() {
		var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
		if (kind === 'profs') Profs(parts[0]); else Talents(parts[0], parts[1]);
		window.scrollTo(0, 0);
	}
	window.addEventListener('hashchange', route);
	route();
})();
