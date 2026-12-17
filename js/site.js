/* Thor Project: comportamento comum das paginas (menu, galeria, trailer, aviso de idioma, links antigos). */
(function () {
	'use strict';
	var CFG = window.THOR_CONFIG || {};
	var lang = document.documentElement.lang.indexOf('pt') === 0 ? 'pt' : 'en';
	var root = document.body.getAttribute('data-root') || '';

	/* links antigos do site (#/talentos/knight/1 etc.) levam para as paginas novas em portugues */
	var hs = location.hash;
	if (hs.indexOf('#/') === 0) {
		var p = hs.slice(2).split('/');
		var map = { instalar: 'pt/#jogar', conta: 'pt/#jogar', faq: 'pt/#faq', midia: 'pt/#midia', diferencas: 'pt/#sistemas', novidades: 'pt/' };
		var dest = null;
		if (p[0] === 'talentos') dest = 'pt/talentos.html' + (p[1] ? '#' + p.slice(1).join('/') : '');
		else if (p[0] === 'profissoes') dest = 'pt/profissoes.html' + (p[1] ? '#' + p[1] : '');
		else if (map[p[0]]) dest = map[p[0]];
		if (dest) { location.replace(root + dest); return; }
	}

	/* links configuraveis */
	document.querySelectorAll('[data-discord]').forEach(function (a) { if (CFG.discord) a.href = CFG.discord; });
	document.querySelectorAll('[data-youtube]').forEach(function (a) { if (CFG.youtube) a.href = CFG.youtube; });

	/* menu */
	var nav = document.querySelector('.nav');
	var menu = document.getElementById('menu');
	var burger = document.getElementById('burger');
	if (burger) burger.addEventListener('click', function () {
		var open = menu.classList.toggle('open');
		burger.setAttribute('aria-expanded', open ? 'true' : 'false');
	});
	if (menu) menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu.classList.remove('open'); });
	function onScroll() { if (nav) nav.classList.toggle('solid', window.scrollY > 40); }
	window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

	/* visualizador de imagens */
	var lb = document.createElement('div');
	lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
	lb.innerHTML = '<div><img alt=""><p></p></div>';
	document.body.appendChild(lb);
	function close() { lb.classList.remove('on'); }
	lb.addEventListener('click', close);
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
	window.thorZoom = function (src, cap) {
		lb.querySelector('img').src = src; lb.querySelector('img').alt = cap || '';
		lb.querySelector('p').textContent = cap || ''; lb.classList.add('on');
	};
	document.querySelectorAll('[data-zoom]').forEach(function (el) {
		el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button');
		function go() { var img = el.querySelector('img'); window.thorZoom(el.getAttribute('data-zoom'), img ? img.alt : ''); }
		el.addEventListener('click', go);
		el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
	});

	/* trailer: so carrega o YouTube quando a pessoa clica */
	var tr = document.querySelector('.trailer');
	if (tr) {
		var btn = tr.querySelector('button');
		var label = tr.querySelector('[data-label]');
		if (!CFG.trailerId && label) label.textContent = label.getAttribute('data-nochannel');
		btn.addEventListener('click', function () {
			if (!CFG.trailerId) { window.open(CFG.youtube, '_blank', 'noopener'); return; }
			var f = document.createElement('iframe');
			f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(CFG.trailerId) + '?autoplay=1&rel=0&hl=' + lang;
			f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
			f.allowFullscreen = true; f.title = 'Trailer';
			tr.innerHTML = ''; tr.appendChild(f);
		});
	}

	/* entrada suave das secoes */
	if ('IntersectionObserver' in window) {
		var io = new IntersectionObserver(function (es) {
			es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
		}, { rootMargin: '0px 0px -60px 0px' });
		document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
	} else document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });

	/* aviso de idioma: so sugere, nunca troca sozinho; lembra a escolha */
	try {
		var saved = localStorage.getItem('thorLang');
		document.querySelectorAll('.lang a').forEach(function (a) {
			a.addEventListener('click', function () { localStorage.setItem('thorLang', a.getAttribute('hreflang')); });
		});
		var nl = (navigator.language || '').toLowerCase();
		var want = nl.indexOf('pt') === 0 ? 'pt' : 'en';
		if (!saved && want !== lang) {
			var alt = document.querySelector('link[rel=alternate][hreflang=' + (want === 'pt' ? 'pt-BR' : 'en') + ']');
			if (alt) {
				var d = document.createElement('div');
				d.className = 'langhint';
				d.innerHTML = want === 'pt'
					? '<span>Este site também está em português.</span><a href="' + alt.href + '" hreflang="pt">Ver em português</a><button aria-label="Fechar">×</button>'
					: '<span>This site is also in English.</span><a href="' + alt.href + '" hreflang="en">View in English</a><button aria-label="Close">×</button>';
				d.querySelector('a').addEventListener('click', function () { localStorage.setItem('thorLang', want); });
				d.querySelector('button').addEventListener('click', function () { localStorage.setItem('thorLang', lang); d.remove(); });
				document.body.appendChild(d);
			}
		}
	} catch (e) { /* sem localStorage: sem aviso */ }
})();
