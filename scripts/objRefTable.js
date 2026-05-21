const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Behaviors.Sin,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{candice: 0},
	{Sólido: 0},
	{Senóide: 0},
	{brocolina: 0},
	{pirulito: 0},
	{plataformamovel: 0},
	{limbo: 0},
	{Âncora: 0},
	{parabens: 0},
	{derrota: 0},
	{pontos: 0},
	{plataformafixa: 0},
	{plataformamovel2: 0},
	{plataformafixa2: 0},
	{plataformafixa3: 0},
	{plataformafixa4: 0},
	{ganho: 0},
	{contagempontos: 0}
];

self.InstanceType = {
	candice: class extends self.ISpriteInstance {},
	brocolina: class extends self.ISpriteInstance {},
	pirulito: class extends self.ISpriteInstance {},
	plataformamovel: class extends self.ISpriteInstance {},
	limbo: class extends self.ISpriteInstance {},
	parabens: class extends self.ITextInstance {},
	derrota: class extends self.ITextInstance {},
	pontos: class extends self.ITextInstance {},
	plataformafixa: class extends self.ISpriteInstance {},
	plataformamovel2: class extends self.ISpriteInstance {},
	plataformafixa2: class extends self.ISpriteInstance {},
	plataformafixa3: class extends self.ISpriteInstance {},
	plataformafixa4: class extends self.ISpriteInstance {},
	ganho: class extends self.ISpriteInstance {}
}