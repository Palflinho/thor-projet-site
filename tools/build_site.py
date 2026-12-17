#!/usr/bin/env python3
"""Gera as paginas do site nas duas linguas a partir de um modelo so:
   index.html (EN), talents.html, professions.html  e  pt/index.html, pt/talentos.html, pt/profissoes.html.
Edite os textos em TXT (abaixo) e rode:  python3 tools/build_site.py
So usa a biblioteca padrao do Python."""
import os
from string import Template

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://palflinho.github.io/thor-projet-site/'
DISCORD = 'https://discord.gg/uRQegcCYSs'
YOUTUBE = 'https://www.youtube.com/channel/UCmr88ij8mF-lviHi0ru9C0g'

DISCORD_SVG = ('<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.6 0L8.6 3a19.7 19.7 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18.1a19.9 19.9 0 0 0 6 3l1.3-2.1a12.9 12.9 0 0 1-2-1l.5-.4a14.2 14.2 0 0 0 12.2 0l.5.4a12.9 12.9 0 0 1-2 1l1.3 2.1a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.7ZM8.3 15.3c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm7.4 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>')

# ---------------------------------------------------------------- textos
TXT = {
'en': dict(
	html_lang='en', og_locale='en_US', root='', other_root='pt/', other_lang='pt-BR',
	page_index='index.html', page_talents='talents.html', page_profs='professions.html',
	title='Thor Project · A classic MMORPG reborn in HD-2D',
	desc='Thor Project is a free, non-profit fan project: a classic MMORPG rebuilt in HD-2D with Unreal Engine 5 and its own server. Talent trees for every class, professions, pets that fight beside you and role-based dungeons. No cash shop. Open Beta now.',
	skip='Skip to content',
	nav_features='Features', nav_talents='Talents', nav_profs='Professions', nav_media='Media', nav_play='How to play', nav_faq='FAQ',
	join='Join the Discord', menu='Menu',
	id_features='features', id_media='media', id_play='play', id_faq='faq', id_server='server',
	pill='<b>Open Beta</b> · free to play · no cash shop',
	h1='A classic MMORPG,<br><em>reborn in <span class="nw">HD-2D.</span></em>',
	lead='Thor Project is a brand-new game client built in Unreal Engine 5, running on its own server. 2D sprites in a lit 3D world, weather that moves with the server, and systems the original game never had.',
	cta_main='Join the Discord to play', cta_trailer='Watch the trailer',
	hero_small='Free · Windows 10/11 · The download link is shared on our Discord.',
	stat1='18', stat1t='classes with their own talent trees',
	stat2='33', stat2t='talent points per character',
	stat3='5', stat3t='professions to choose from',
	stat4='6', stat4t='player dungeons built around roles',
	trailer_eyebrow='Trailer', trailer_h='See it in motion',
	trailer_p='Cities, weather, new skill animations and the new interface, captured in game.',
	trailer_btn='Play the trailer', trailer_nochannel='Watch on our YouTube channel',
	feat_eyebrow='What makes Thor different', feat_h='Familiar roots. A world of its own.',
	feat_p='The classes, maps and skills you remember are the foundation. On top of them, Thor has its own look and its own systems, all decided by the server.',
	f1_tag='HD-2D presentation', f1_h='Hand-lit worlds with real depth',
	f1_p='Sprites live inside a 3D world lit in real time. Every scene gets shadows, depth of field and its own atmosphere.',
	f1_l1='Day and night cycle, rain, fog, snow and sandstorms decided by the server',
	f1_l2='New skill animations for the main classes, tested by day and by night',
	f1_l3='Portals turned into soft columns of light',
	f2_tag='Talent trees', f2_h='Build your class, not just your stats',
	f2_p='Every class has four talent trees (Ninja and Super Novice have five). Talents change and strengthen the skills you already know instead of replacing them.',
	f2_l1='33 points: 21 up to level 99 and 12 more from level 101 to 123',
	f2_l2='Master talents evolve a skill. Example: Brandish Spear becomes <i>Gale</i>, a 5-cell line that knocks enemies back',
	f2_l3='Upper layers open in the transcendent class',
	f2_link='Explore every talent tree',
	f3_tag='Professions', f3_h='One profession per character, for good',
	f3_p='From base level 45, any class can learn a profession from the five masters in town. Each one has levels 1 to 50, its own 25-point tree and milestones.',
	f3_l1='<b>Squire</b> keeps the party going with campfires and food',
	f3_l2='<b>Tamer</b> raises, trains and evolves pets · <b>Enchanter</b> works cards, Synthesis and Grade',
	f3_l3='<b>Explorer</b> hunts rare monsters and treasure · <b>Scribe</b> writes skills onto scrolls',
	f3_link='See the professions',
	c_pets_h='Pets that fight with you', c_pets_p='Your pet is a real companion: two active skills, a passive, a hidden technique, its own level, XP and loyalty, and evolutions.',
	c_dung_h='Dungeons built around roles', c_dung_p='Instanced dungeons for 6 players: 1 tank, 1 to 2 supports and 3 to 4 damage dealers, with mechanics for each role.',
	c_codex_h='Codex of Mimir', c_codex_p='An account-wide book of monsters and items. Every species you defeat unlocks entries and Knowledge Points for permanent passives.',
	c_synth_h='Synthesis and Grade', c_synth_p='Gear can roll random options (Synthesis) and climb in Grade. Synthesis stones drop from rare monsters and MVPs.',
	c_elite_h='Elite monsters', c_elite_p='Any common monster has a small chance to spawn as an Elite: stronger, with special drops. The server announces when one appears.',
	c_ui_h='Modern interface and controls', c_ui_p='A redesigned HUD with selectable themes, a round minimap and a gear comparer. Play with mouse, WASD or a gamepad.',
	c_train_h='Training Grounds', c_train_p='Every new character starts with a 5-stage tutorial. You can go back any time with <code>@treino</code>.',
	c_soon_h='Next: first raid and new classes', c_soon_p='A 6-player raid in three phases is in development, along with two new classes: Shaman and Dark Knight.',
	soon='In development',
	fair_seal='NO<br>CASH<br>SHOP',
	fair_h='No cash shop. No premium currency. Ever.',
	fair_p='Nothing in Thor is sold for real money. The kind of items other servers sell are earned here, as rewards from dungeons, MVPs and quests.',
	media_eyebrow='Gallery', media_h='Straight from the game',
	media_p='Every image here is an in-game capture. Click any picture to enlarge it.',
	g1='A Knight on Peco Peco in the desert, under real-time shadows',
	g2='Aura Blade, one of the redrawn skill effects',
	g3='Charge Attack',
	g4='Rain over the city at night, with puddles and dynamic light',
	g5='Fog and depth of field in the forest',
	g6='The talent window in game',
	g7='The city square with the new interface',
	g8='Codex of Mimir',
	g9='The new equipment window',
	g10='Talking to an NPC',
	srv_eyebrow='The server', srv_h='Server details',
	srv_p='A Renewal server. Everything Thor adds is decided by the server; the client only shows it.',
	t_sheet='Overview', t_mode='Mode', t_mode_v='Renewal', t_lvl='Max level', t_lvl_v='Base 125 / Job 70', t_stat='Max stats', t_stat_v='110',
	t_cls='Classes', t_cls_v='Up to transcendent classes, plus the expanded classes (Ninja, Gunslinger, Taekwon, Soul Linker, Super Novice). No 3rd classes.',
	t_pvp='War of Emperium / PvP', t_pvp_v='Not for now', t_cli='Client', t_cli_v='Unreal Engine 5 (Windows)',
	t_rates='Rates', t_beta='Open Beta', t_after='After beta',
	t_exp='Base, job and quest EXP', t_drop='Common drops', t_mvp='MVP drops', t_card='MVP cards',
	srv_note='Open Beta rates apply only during the beta. Any change is announced on Discord.',
	play_eyebrow='How to play', play_h='From zero to your first login',
	play_p='It takes about 15 minutes. Thor does not distribute any original game files: it reads art and sound from your own install of the original game.',
	s1_h='Install the original client', s1_p='Install Ragnarok Online from its official site (free). iRO is recommended; LATAM also works. You don\'t need to play there, just the installed folder with <code>data.grf</code>.',
	s2_h='Join our Discord', s2_p='Accounts are created on Discord: type <code>/conta criar</code> in the account channel and the bot opens a private form for your username and password.',
	s3_h='Get the installer', s3_p='The installer link (about 1.7 GB) is pinned on the Discord. Windows may warn that the file is new and unsigned: click "More info" and "Run anyway".',
	s4_h='Open the launcher and play', s4_p='The first time, point it to the folder from step 1. After that, the launcher downloads only what changed in each update.',
	faq_eyebrow='FAQ', faq_h='Questions',
	faqs=[
		('Is it free?', 'Yes. Thor Project is free to play and non-profit. There is no cash shop and nothing is sold for real money.'),
		('Do I need to buy the original game?', 'No. You only need the official client installed (it is free) so Thor can read the art and sound. You don\'t need an account there.'),
		('Which language is the game in?', 'The in-game interface is in English. This site is in English and Portuguese.'),
		('What do I need to run it?', 'Windows 10 or 11 (64-bit), the original client installed, about 1.7 GB for the installer and a stable connection. Video card and memory requirements are being measured during the beta.'),
		('Will my progress be wiped after the beta?', 'The beta is for testing: the server may restart and test data may be cleared. Any wipe will be announced on Discord ahead of time.'),
		('Can I have several characters?', 'Yes. One account holds several characters, and each one chooses its gender at creation.'),
		('I found a bug. What now?', 'Post it in the bugs channel on Discord: what happened, where, and what you were doing. Screenshots help a lot.'),
		('The game won\'t connect.', 'Make sure the launcher finished updating and that your username and password are right. The server may also be restarting; try again in a minute and tell us on Discord.'),
	],
	cta_h='The world is open. Come test it.',
	cta_p='Join the community, create your account in a minute and help shape the game during the Open Beta.',
	foot_disc='<b>Thor Project</b> is an unofficial, non-profit fan project, not affiliated with Gravity Co., Ltd. or GungHo. Ragnarok Online is a trademark of its respective owners. No original game files are distributed here. Information on this page may change during the beta.',
	lang_label='Language',
	# explorador
	tal_title='Talent trees · Thor Project', tal_desc='Browse every talent tree of every class in Thor Project, layer by layer, and search any talent or skill.',
	prof_title='Professions · Thor Project', prof_desc='The five professions of Thor Project: Squire, Tamer, Enchanter, Explorer and Scribe, with their trees and milestones.',
	home='Home',
),
'pt': dict(
	html_lang='pt-BR', og_locale='pt_BR', root='../', other_root='../', other_lang='en',
	page_index='index.html', page_talents='talentos.html', page_profs='profissoes.html',
	title='Thor Project · Um MMORPG clássico renascido em HD-2D',
	desc='Thor Project é um projeto de fã gratuito e sem fins lucrativos: um MMORPG clássico refeito em HD-2D na Unreal Engine 5, com servidor próprio. Árvores de talento para cada classe, profissões, pets que lutam ao seu lado e masmorras por papéis. Sem cash shop. Open Beta aberto.',
	skip='Pular para o conteúdo',
	nav_features='Sistemas', nav_talents='Talentos', nav_profs='Profissões', nav_media='Imagens', nav_play='Como jogar', nav_faq='FAQ',
	join='Entrar no Discord', menu='Menu',
	id_features='sistemas', id_media='midia', id_play='jogar', id_faq='faq', id_server='servidor',
	pill='<b>Open Beta</b> · gratuito · sem cash shop',
	h1='Um MMORPG clássico,<br><em>renascido em <span class="nw">HD-2D.</span></em>',
	lead='Thor Project é um cliente de jogo novo, feito na Unreal Engine 5, rodando em servidor próprio. Sprites 2D num mundo 3D iluminado, clima que muda com o servidor e sistemas que o jogo original nunca teve.',
	cta_main='Entre no Discord para jogar', cta_trailer='Ver o trailer',
	hero_small='Gratuito · Windows 10/11 · O link de download fica no nosso Discord.',
	stat1='18', stat1t='classes com árvores de talento próprias',
	stat2='33', stat2t='pontos de talento por personagem',
	stat3='5', stat3t='profissões para escolher',
	stat4='6', stat4t='jogadores por masmorra, com papéis',
	trailer_eyebrow='Trailer', trailer_h='Veja o jogo em movimento',
	trailer_p='Cidades, clima, animações novas de skills e a interface nova, gravados dentro do jogo.',
	trailer_btn='Assistir ao trailer', trailer_nochannel='Assistir no nosso canal do YouTube',
	feat_eyebrow='O que o Thor tem de diferente', feat_h='Raízes conhecidas. Um mundo próprio.',
	feat_p='As classes, os mapas e as skills de que você lembra são a base. Em cima deles, o Thor tem visual e sistemas próprios, todos decididos pelo servidor.',
	f1_tag='Visual HD-2D', f1_h='Mundos iluminados, com profundidade de verdade',
	f1_p='Os sprites vivem num mundo 3D iluminado em tempo real. Cada cena tem sombras, profundidade de campo e atmosfera própria.',
	f1_l1='Ciclo de dia e noite, chuva, neblina, neve e tempestade de areia decididos pelo servidor',
	f1_l2='Animações novas de skills nas classes principais, testadas de dia e de noite',
	f1_l3='Portais que viraram colunas suaves de luz',
	f2_tag='Árvores de talento', f2_h='Monte a sua classe, não só os atributos',
	f2_p='Cada classe tem quatro árvores de talento (Ninja e Super Aprendiz têm cinco). Os talentos mudam e reforçam as skills que você já conhece, sem substituí-las.',
	f2_l1='33 pontos: 21 até o nível 99 e mais 12 do nível 101 ao 123',
	f2_l2='Talentos de mestre evoluem uma skill. Exemplo: Brandish Spear vira <i>Gale</i>, uma linha de 5 células que empurra os inimigos',
	f2_l3='As camadas de cima abrem na transclasse',
	f2_link='Explorar todas as árvores de talento',
	f3_tag='Profissões', f3_h='Uma profissão por personagem, para sempre',
	f3_p='A partir do nível de base 45, qualquer classe aprende uma profissão com um dos cinco mestres da cidade. Cada uma tem nível de 1 a 50, árvore própria de 25 pontos e marcos.',
	f3_l1='<b>Escudeiro</b> mantém o grupo de pé com fogueira e comida',
	f3_l2='<b>Domador</b> cria, treina e evolui pets · <b>Encantador</b> mexe em cartas, Síntese e Grade',
	f3_l3='<b>Explorador</b> caça monstros raros e tesouros · <b>Escriba</b> escreve skills em pergaminhos',
	f3_link='Ver as profissões',
	c_pets_h='Pets que lutam com você', c_pets_p='Seu pet é um companheiro de verdade: duas skills ativas, uma passiva, uma técnica oculta, nível, XP e lealdade próprios, e evoluções.',
	c_dung_h='Masmorras por papéis', c_dung_p='Masmorras instanciadas para 6 jogadores: 1 tanque, 1 a 2 suportes e 3 a 4 de dano, com mecânicas para cada papel.',
	c_codex_h='Códice de Mímir', c_codex_p='Um livro de monstros e itens da sua conta. Cada espécie derrotada abre fichas e rende Pontos de Conhecimento para passivas permanentes.',
	c_synth_h='Síntese e Grade', c_synth_p='Equipamentos podem receber atributos aleatórios (Síntese) e subir de Grau. As pedras de Síntese vêm de monstros raros e MVPs.',
	c_elite_h='Monstros de Elite', c_elite_p='Todo monstro comum tem uma pequena chance de nascer como Elite: mais forte e com drops especiais. O servidor anuncia quando um aparece.',
	c_ui_h='Interface e controles modernos', c_ui_p='HUD redesenhada com temas para escolher, minimapa redondo e comparador de equipamentos. Jogue com mouse, WASD ou controle.',
	c_train_h='Campo de Treinamento', c_train_p='Todo personagem novo começa num tutorial de 5 fases. Para voltar depois, use <code>@treino</code>.',
	c_soon_h='A seguir: primeira raid e classes novas', c_soon_p='Uma raid para 6 jogadores em três fases está em desenvolvimento, junto com duas classes novas: Shaman e Dark Knight.',
	soon='Em desenvolvimento',
	fair_seal='SEM<br>CASH<br>SHOP',
	fair_h='Sem cash shop. Sem moeda premium. Nunca.',
	fair_p='Nada no Thor é vendido por dinheiro de verdade. O tipo de item que outros servidores vendem aqui é prêmio de masmorra, de MVP e de quest.',
	media_eyebrow='Galeria', media_h='Direto do jogo',
	media_p='Todas as imagens são capturas dentro do jogo. Clique em qualquer uma para ampliar.',
	g1='Um Cavaleiro no Peco Peco no deserto, com sombras em tempo real',
	g2='Aura Blade, um dos efeitos de skill redesenhados',
	g3='Charge Attack',
	g4='Chuva na cidade à noite, com poças e luz dinâmica',
	g5='Neblina e profundidade de campo na floresta',
	g6='A janela de talentos no jogo',
	g7='A praça da cidade com a interface nova',
	g8='Códice de Mímir',
	g9='A janela de equipamento nova',
	g10='Conversa com um NPC',
	srv_eyebrow='O servidor', srv_h='Ficha do servidor',
	srv_p='Servidor em modo Renewal. Tudo que o Thor acrescenta é decidido pelo servidor; o cliente só mostra.',
	t_sheet='Ficha técnica', t_mode='Modo', t_mode_v='Renewal', t_lvl='Nível máximo', t_lvl_v='Base 125 / Classe 70', t_stat='Atributos máximos', t_stat_v='110',
	t_cls='Classes', t_cls_v='Até a transclasse, mais as classes expandidas (Ninja, Pistoleiro, Taekwon, Espiritualista, Super Aprendiz). Sem 3ª classe.',
	t_pvp='Guerra do Emperium / PvP', t_pvp_v='Fora por enquanto', t_cli='Cliente', t_cli_v='Unreal Engine 5 (Windows)',
	t_rates='Taxas', t_beta='Open Beta', t_after='Depois do beta',
	t_exp='EXP de base, classe e quest', t_drop='Drops comuns', t_mvp='Drops de MVP', t_card='Cartas de MVP',
	srv_note='As taxas do Open Beta valem só durante o beta. Qualquer mudança é avisada no Discord.',
	play_eyebrow='Como jogar', play_h='Do zero ao primeiro login',
	play_p='Leva uns 15 minutos. O Thor não distribui nenhum arquivo do jogo original: ele lê a arte e o som da sua própria instalação.',
	s1_h='Instale o cliente original', s1_p='Instale o Ragnarok Online pelo site oficial (é gratuito). O recomendado é o iRO; o LATAM também funciona. Não precisa jogar lá, só da pasta instalada com o <code>data.grf</code>.',
	s2_h='Entre no nosso Discord', s2_p='As contas são criadas no Discord: digite <code>/conta criar</code> no canal de contas e o bot abre um formulário privado para você escolher usuário e senha.',
	s3_h='Baixe o instalador', s3_p='O link do instalador (cerca de 1,7 GB) fica fixado no Discord. O Windows pode avisar que o arquivo é novo e não assinado: clique em "Mais informações" e "Executar assim mesmo".',
	s4_h='Abra o launcher e jogue', s4_p='Na primeira vez, aponte a pasta do passo 1. Depois disso, o launcher baixa só o que mudou em cada atualização.',
	faq_eyebrow='FAQ', faq_h='Perguntas frequentes',
	faqs=[
		('É gratuito?', 'Sim. O Thor Project é gratuito e sem fins lucrativos. Não há cash shop e nada é vendido por dinheiro de verdade.'),
		('Preciso comprar o jogo original?', 'Não. Basta ter o cliente oficial instalado (é gratuito) para o Thor ler a arte e o som. Não precisa ter conta lá.'),
		('Em que língua está o jogo?', 'A interface dentro do jogo é em inglês. Este site está em português e em inglês.'),
		('Do que eu preciso para rodar?', 'Windows 10 ou 11 (64 bits), o cliente original instalado, cerca de 1,7 GB para o instalador e conexão estável. Os requisitos de placa de vídeo e memória estão sendo medidos durante o beta.'),
		('Meu progresso some depois do beta?', 'O beta serve para testar: o servidor pode reiniciar e dados de teste podem ser apagados. Qualquer limpeza será avisada no Discord com antecedência.'),
		('Posso ter vários personagens?', 'Sim. Uma conta tem vários personagens, e cada um escolhe o gênero na criação.'),
		('Encontrei um bug. E agora?', 'Conte no canal de bugs do Discord: o que aconteceu, onde e o que você estava fazendo. Capturas de tela ajudam muito.'),
		('O jogo não conecta.', 'Confira se o launcher terminou de atualizar e se o usuário e a senha estão certos. O servidor também pode estar reiniciando; tente de novo em um minuto e avise no Discord.'),
	],
	cta_h='O mundo está aberto. Venha testar.',
	cta_p='Entre na comunidade, crie a sua conta em um minuto e ajude a moldar o jogo durante o Open Beta.',
	foot_disc='<b>Thor Project</b> é um projeto de fã não oficial e sem fins lucrativos, sem relação com a Gravity Co., Ltd. ou a GungHo. Ragnarok Online é marca de seus respectivos donos. Nenhum arquivo do jogo original é distribuído aqui. As informações desta página podem mudar durante o beta.',
	lang_label='Idioma',
	tal_title='Árvores de talento · Thor Project', tal_desc='Todas as árvores de talento de todas as classes do Thor Project, camada por camada, com busca por talento ou skill.',
	prof_title='Profissões · Thor Project', prof_desc='As cinco profissões do Thor Project: Escudeiro, Domador, Encantador, Explorador e Escriba, com árvores e marcos.',
	home='Início',
),
}


def head(t, title, desc, path, alt_path, extra=''):
	r = t['root']
	url = SITE + ('pt/' if t['html_lang'] == 'pt-BR' else '') + (path if path != 'index.html' else '')
	other = SITE + ('pt/' if t['html_lang'] != 'pt-BR' else '') + (alt_path if alt_path != 'index.html' else '')
	en_url, pt_url = (url, other) if t['html_lang'] == 'en' else (other, url)
	return f'''<!DOCTYPE html>
<html lang="{t['html_lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{en_url}">
<link rel="alternate" hreflang="pt-BR" href="{pt_url}">
<link rel="alternate" hreflang="x-default" href="{en_url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Thor Project">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}img/og_image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="{t['og_locale']}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#080b16">
<link rel="icon" type="image/png" sizes="32x32" href="{r}img/favicon-32.png">
<link rel="apple-touch-icon" href="{r}img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="{r}css/site.css">
{extra}</head>
'''


def navbar(t, on, home_prefix, alt_href):
	r = t['root']
	hp = home_prefix  # '' na home, 'index.html' nas paginas internas
	def a(href, label, key):
		return f'<a href="{href}"{" class=\"on\"" if on == key else ""}>{label}</a>'
	en_cur = ' class="cur"' if t['html_lang'] == 'en' else ''
	pt_cur = ' class="cur"' if t['html_lang'] != 'en' else ''
	en_href = alt_href if t['html_lang'] != 'en' else '#'
	pt_href = alt_href if t['html_lang'] == 'en' else '#'
	return f'''<a class="skip" href="#main">{t['skip']}</a>
<header class="nav{' always' if on != 'home' else ''}">
	<div class="wrap">
		<a class="brand" href="{hp or '#top'}"><img src="{r}img/logo_96.webp" alt="" width="36" height="36">THOR PROJECT</a>
		<button class="burger" id="burger" aria-label="{t['menu']}" aria-controls="menu" aria-expanded="false">&#9776;</button>
		<nav id="menu">
			{a(hp + '#' + t['id_features'], t['nav_features'], 'features')}
			{a(t['page_talents'], t['nav_talents'], 'talents')}
			{a(t['page_profs'], t['nav_profs'], 'profs')}
			{a(hp + '#' + t['id_media'], t['nav_media'], 'media')}
			{a(hp + '#' + t['id_play'], t['nav_play'], 'play')}
			{a(hp + '#' + t['id_faq'], t['nav_faq'], 'faq')}
			<span class="lang" role="group" aria-label="{t['lang_label']}"><a href="{en_href}" hreflang="en"{en_cur}>EN</a><a href="{pt_href}" hreflang="pt"{pt_cur}>PT</a></span>
			<a class="btn discord" href="{DISCORD}" data-discord target="_blank" rel="noopener">{t['join']}</a>
		</nav>
	</div>
</header>
'''


def footer(t):
	r = t['root']
	return f'''<footer>
	<div class="wrap">
		<div class="row">
			<a class="brand" href="{r}{'pt/' if t['html_lang'] != 'en' else ''}"><img src="{r}img/logo_96.webp" alt="" width="36" height="36">THOR PROJECT</a>
			<div class="links"><a href="{DISCORD}" data-discord target="_blank" rel="noopener">Discord</a><a href="{YOUTUBE}" data-youtube target="_blank" rel="noopener">YouTube</a></div>
		</div>
		<p>{t['foot_disc']}</p>
	</div>
</footer>
<script src="{r}js/config.js"></script>
<script src="{r}js/site.js"></script>
'''


def shot(t, name, cap):
	r = t['root']
	return (f'<figure class="shot" data-zoom="{r}img/shots/{name}_1280.webp"><img src="{r}img/shots/{name}_1280.webp" '
		f'srcset="{r}img/shots/{name}_640.webp 640w, {r}img/shots/{name}_1280.webp 1280w" sizes="(max-width:1020px) 100vw, 640px" '
		f'alt="{cap}" loading="lazy" decoding="async" width="1280" height="720"></figure>')


def gfig(t, name, cap, big=False):
	r = t['root']
	return (f'<figure{" class=\"big\"" if big else ""} data-zoom="{r}img/shots/{name}_1280.webp"><img src="{r}img/shots/{name}_640.webp" '
		f'srcset="{r}img/shots/{name}_640.webp 640w, {r}img/shots/{name}_1280.webp 1280w" sizes="{"(max-width:640px) 100vw, 600px" if big else "(max-width:640px) 50vw, 300px"}" '
		f'alt="{cap}" loading="lazy" decoding="async"><figcaption>{cap}</figcaption></figure>')


def index_page(t):
	r = t['root']
	T = dict(t)
	alt = t['other_root']
	preload = f'<link rel="preload" as="image" href="{r}img/hero_1920.webp" imagesrcset="{r}img/hero_1100.webp 1100w, {r}img/hero_1920.webp 1920w" imagesizes="100vw">\n'
	faq = '\n'.join(f'\t\t\t<details><summary>{q}</summary><p>{a}</p></details>' for q, a in t['faqs'])
	ld = ('<script type="application/ld+json">{"@context":"https://schema.org","@type":"VideoGame","name":"Thor Project",'
		'"url":"' + SITE + '","image":"' + SITE + 'img/og_image.jpg","gamePlatform":"Windows","applicationCategory":"Game",'
		'"genre":["MMORPG"],"offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},'
		'"description":' + __import__('json').dumps(t['desc'], ensure_ascii=False) + '}</script>\n')
	body = Template('''<body id="top" data-root="$root">
$NAV<main id="main">
<section class="hero">
	<div class="hero-bg"><img src="${root}img/hero_1920.webp" srcset="${root}img/hero_1100.webp 1100w, ${root}img/hero_1920.webp 1920w" sizes="100vw" alt="" fetchpriority="high"></div>
	<div class="wrap">
		<span class="pill"><span class="dot"></span>$pill</span>
		<h1>$h1</h1>
		<p class="lead">$lead</p>
		<div class="btns">
			<a class="btn discord" href="$DISCORD" data-discord target="_blank" rel="noopener">$DSVG$cta_main</a>
			<a class="btn" href="#trailer">&#9654;&nbsp; $cta_trailer</a>
		</div>
		<p class="small">$hero_small</p>
	</div>
</section>

<div class="wrap">
	<div class="stats reveal">
		<div><b>$stat1</b><span>$stat1t</span></div>
		<div><b>$stat2</b><span>$stat2t</span></div>
		<div><b>$stat3</b><span>$stat3t</span></div>
		<div><b>$stat4</b><span>$stat4t</span></div>
	</div>

	<section class="sec" id="trailer">
		<div class="sec-head reveal"><span class="eyebrow">$trailer_eyebrow</span><h2>$trailer_h</h2><p>$trailer_p</p></div>
		<div class="trailer reveal">
			<img src="${root}img/shots/rain_1280.webp" alt="" loading="lazy" width="1280" height="720">
			<button type="button"><span><i></i><b data-label data-nochannel="$trailer_nochannel">$trailer_btn</b></span></button>
		</div>
	</section>

	<section class="sec" id="$id_features">
		<div class="sec-head reveal"><span class="eyebrow">$feat_eyebrow</span><h2>$feat_h</h2><p>$feat_p</p></div>

		<div class="feature reveal">
			$SHOT1
			<div><span class="eyebrow">$f1_tag</span><h3>$f1_h</h3><p>$f1_p</p><ul><li>$f1_l1</li><li>$f1_l2</li><li>$f1_l3</li></ul></div>
		</div>
		<div class="feature flip reveal">
			$SHOT2
			<div><span class="eyebrow">$f2_tag</span><h3>$f2_h</h3><p>$f2_p</p><ul><li>$f2_l1</li><li>$f2_l2</li><li>$f2_l3</li></ul><a class="link" href="$page_talents">$f2_link</a></div>
		</div>
		<div class="feature reveal">
			$SHOT3
			<div><span class="eyebrow">$f3_tag</span><h3>$f3_h</h3><p>$f3_p</p><ul><li>$f3_l1</li><li>$f3_l2</li><li>$f3_l3</li></ul><a class="link" href="$page_profs">$f3_link</a></div>
		</div>

		<div class="grid g4 reveal">
			<div class="card"><div class="ico">&#128062;</div><h3>$c_pets_h</h3><p>$c_pets_p</p></div>
			<div class="card"><div class="ico">&#128737;</div><h3>$c_dung_h</h3><p>$c_dung_p</p></div>
			<div class="card"><div class="ico">&#128214;</div><h3>$c_codex_h</h3><p>$c_codex_p</p></div>
			<div class="card"><div class="ico">&#128142;</div><h3>$c_synth_h</h3><p>$c_synth_p</p></div>
			<div class="card"><div class="ico">&#11088;</div><h3>$c_elite_h</h3><p>$c_elite_p</p></div>
			<div class="card"><div class="ico">&#127918;</div><h3>$c_ui_h</h3><p>$c_ui_p</p></div>
			<div class="card"><div class="ico">&#127993;</div><h3>$c_train_h</h3><p>$c_train_p</p></div>
			<div class="card"><span class="tag soon">$soon</span><div class="ico">&#9876;</div><h3>$c_soon_h</h3><p>$c_soon_p</p></div>
		</div>

		<div class="fair reveal"><div class="seal">$fair_seal</div><div><h3>$fair_h</h3><p>$fair_p</p></div></div>
	</section>

	<section class="sec" id="$id_media">
		<div class="sec-head reveal"><span class="eyebrow">$media_eyebrow</span><h2>$media_h</h2><p>$media_p</p></div>
		<div class="gallery reveal">
			$GALLERY
		</div>
	</section>

	<section class="sec" id="$id_server">
		<div class="sec-head reveal"><span class="eyebrow">$srv_eyebrow</span><h2>$srv_h</h2><p>$srv_p</p></div>
		<div class="grid g2 reveal">
			<div class="box"><table>
				<tr><th colspan="2">$t_sheet</th></tr>
				<tr><td>$t_mode</td><td class="num">$t_mode_v</td></tr>
				<tr><td>$t_lvl</td><td class="num">$t_lvl_v</td></tr>
				<tr><td>$t_stat</td><td class="num">$t_stat_v</td></tr>
				<tr><td>$t_cls</td><td>$t_cls_v</td></tr>
				<tr><td>$t_pvp</td><td>$t_pvp_v</td></tr>
				<tr><td>$t_cli</td><td>$t_cli_v</td></tr>
			</table></div>
			<div><div class="box"><table>
				<tr><th>$t_rates</th><th>$t_beta</th><th>$t_after</th></tr>
				<tr><td>$t_exp</td><td class="num">45x</td><td class="num">20x</td></tr>
				<tr><td>$t_drop</td><td class="num">20x</td><td class="num">1x</td></tr>
				<tr><td>$t_mvp</td><td class="num">20x</td><td class="num">20x</td></tr>
				<tr><td>$t_card</td><td class="num">1x</td><td class="num">1x</td></tr>
			</table></div>
			<p class="note">$srv_note</p></div>
		</div>
	</section>

	<section class="sec" id="$id_play">
		<div class="sec-head reveal"><span class="eyebrow">$play_eyebrow</span><h2>$play_h</h2><p>$play_p</p></div>
		<ol class="steps reveal">
			<li><b>$s1_h</b>$s1_p</li>
			<li><b>$s2_h</b>$s2_p</li>
			<li><b>$s3_h</b>$s3_p</li>
			<li><b>$s4_h</b>$s4_p</li>
		</ol>
		<div class="btns reveal"><a class="btn discord" href="$DISCORD" data-discord target="_blank" rel="noopener">$DSVG$join</a></div>
	</section>

	<section class="sec" id="$id_faq">
		<div class="sec-head reveal"><span class="eyebrow">$faq_eyebrow</span><h2>$faq_h</h2></div>
		<div class="faq reveal">
$FAQ
		</div>
	</section>

	<div class="cta reveal">
		<img src="${root}img/shots/knight_aura_1280.webp" alt="" loading="lazy">
		<div class="in"><h2>$cta_h</h2><p>$cta_p</p>
			<div class="btns"><a class="btn discord" href="$DISCORD" data-discord target="_blank" rel="noopener">$DSVG$join</a><a class="btn" href="$YOUTUBE" data-youtube target="_blank" rel="noopener">YouTube</a></div>
		</div>
	</div>
</div>
</main>
''')
	gallery = '\n\t\t\t'.join([
		gfig(t, 'knight_desert', t['g1'], True), gfig(t, 'knight_aura', t['g2']), gfig(t, 'knight_charge', t['g3']),
		gfig(t, 'rain', t['g4']), gfig(t, 'fog', t['g5']), gfig(t, 'talents', t['g6'], True),
		gfig(t, 'town', t['g7']), gfig(t, 'codex', t['g8']), gfig(t, 'equip', t['g9']), gfig(t, 'dialog', t['g10'])])
	T.update(NAV=navbar(t, 'home', '', alt), DISCORD=DISCORD, YOUTUBE=YOUTUBE, DSVG=DISCORD_SVG, FAQ=faq, GALLERY=gallery,
		SHOT1=shot(t, 'knight_bone', t['g1']), SHOT2=shot(t, 'talents', t['g6']), SHOT3=shot(t, 'town', t['g7']))
	return head(t, t['title'], t['desc'], 'index.html', 'index.html', preload + ld) + body.substitute(T) + footer(t) + '</body>\n</html>\n'


def explorer_page(t, kind):
	r = t['root']
	other = TXT['pt' if t['html_lang'] == 'en' else 'en']
	if kind == 'talents':
		title, desc, path, alt_path, on = t['tal_title'], t['tal_desc'], t['page_talents'], other['page_talents'], 'talents'
	else:
		title, desc, path, alt_path, on = t['prof_title'], t['prof_desc'], t['page_profs'], other['page_profs'], 'profs'
	alt_href = (t['other_root'] if t['html_lang'] == 'en' else '../') + alt_path
	scripts = f'<script src="{r}data/data.js"></script>\n' + (f'<script src="{r}data/profs_en.js"></script>\n' if kind == 'profs' else '')
	return (head(t, title, desc, path, alt_path) + f'<body data-root="{r}" data-page="{kind}">\n' + navbar(t, on, 'index.html', alt_href) +
		'<main id="main"><div class="wrap page" id="app"></div></main>\n' + footer(t) + scripts + f'<script src="{r}js/explorer.js"></script>\n</body>\n</html>\n')


def write(rel, s):
	p = os.path.join(ROOT, rel)
	os.makedirs(os.path.dirname(p), exist_ok=True)
	with open(p, 'w', encoding='utf8', newline='\n') as f:
		f.write(s)
	print('ok', rel, len(s.encode('utf8')) // 1024, 'KB')


def main():
	for code, t in TXT.items():
		pre = '' if code == 'en' else 'pt/'
		write(pre + 'index.html', index_page(t))
		write(pre + t['page_talents'], explorer_page(t, 'talents'))
		write(pre + t['page_profs'], explorer_page(t, 'profs'))


if __name__ == '__main__':
	main()
