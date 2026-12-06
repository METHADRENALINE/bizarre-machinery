ServerEvents.recipes(event => {
	event.custom({
		type: 'create:deploying',
		ingredients:[
			{tag: "c:plates/iron"},
			{item: "minecraft:shears"}
		],
		keep_held_item: true,
		results:[{id: "bizzare_machinery:honeycomb_mold"}]
	}).id('bizzare_machinery:honeycomb_mold_sheering')
	
	event.custom({
		type: 'create:compacting',
		ingredients: [
			{item: 'bizzare_machinery:honeycomb_mold'},
			{type: "fluid_stack", amount: 100, fluid: 'create:honey'}
		], results: [
			{id:'minecraft:honeycomb'},
			{id:'bizzare_machinery:honeycomb_mold'}
		]
	}).id('bizzare_machinery:honeycomb_molding')

	//bread

	event.custom({
		type: 'create:mechanical_crafting',
		accept_mirrored: false,
		category: 'misc',
		key: {
			B:{
				item: 'minecraft:bread'
			}
		},
		pattern: [
			" BBB ",
			"BBBBB",
			"BBBBB",
			"BBBBB",
			" BBB "
		], result: {id:"bizzare_machinery:bread_of_bread"}
	}).id('bizzare_machinery:bizzare_way_to_make_bizzare_bread')
})
