// Midias do site. Para adicionar um video ou gif, coloque o arquivo em docs/site/media/ e acrescente uma linha aqui.
//   tipo: "video" (.mp4/.webm), "gif" ou "img". Se o arquivo ainda nao existe, a pagina mostra "em breve".
// Comparacoes (arrastar para ver "RO original" x "Thor"): o par e {orig, thor}; se faltar o arquivo, mostra so o Thor.
window.THOR_MEDIA = {
	videos: [
		{ tipo: "video", arq: "media/trailer_open_beta.mp4", titulo: "Trailer do Open Beta", texto: "O jogo em movimento: cidades, clima, animações novas e interface." },
		{ tipo: "gif", arq: "media/clima_chuva.gif", titulo: "Chuva em Prontera", texto: "Clima vindo do servidor, com poças e iluminação dinâmica." },
		{ tipo: "gif", arq: "media/skills_classe1.gif", titulo: "Skills com animação nova", texto: "As classes principais ganharam animações próprias." },
		{ tipo: "gif", arq: "media/portal_azul.gif", titulo: "Portais de luz", texto: "Os portais viraram uma coluna de luz azul." },
		{ tipo: "gif", arq: "media/mimir.gif", titulo: "Códice de Mímir", texto: "O livro de monstros e itens do jogo." },
		{ tipo: "gif", arq: "media/profissoes.gif", titulo: "Profissões em ação", texto: "Banca, pesquisa, escrita e treino de pets." }
	],
	comparacoes: [
		{ titulo: "Prontera", texto: "A mesma cidade: no original (esquerda) e no Thor (direita), com sombras, profundidade de campo e luz.", orig: "media/cmp_prontera_orig.jpg", thor: "img/hud_prontera.jpg" },
		{ titulo: "Janela de talentos", texto: "O RO não tem árvores de talento por classe. No Thor, cada classe tem a sua.", orig: "media/cmp_talentos_orig.jpg", thor: "img/hud_talentos.jpg" },
		{ titulo: "Equipamento", texto: "Janela de equipamento redesenhada, com comparador lado a lado.", orig: "media/cmp_equip_orig.jpg", thor: "img/hud_equip.jpg" }
	],
	galeria: [
		{ arq: "img/hud_prontera.jpg", legenda: "Prontera: HUD nova, minimapa redondo e iluminação HD-2D." },
		{ arq: "img/post_chuva.png", legenda: "Prontera na chuva: poças e clima do servidor." },
		{ arq: "img/post_neblina.png", legenda: "Névoa e profundidade de campo." },
		{ arq: "img/hud_talentos.jpg", legenda: "Árvore de talentos de uma classe." },
		{ arq: "img/hud_mimir.jpg", legenda: "Códice de Mímir." },
		{ arq: "img/hud_status.jpg", legenda: "Janela de status." },
		{ arq: "img/hud_equip.jpg", legenda: "Equipamento." },
		{ arq: "img/hud_refino.jpg", legenda: "Refino." },
		{ arq: "img/hud_dialogo.jpg", legenda: "Diálogo com NPC." }
	]
};
