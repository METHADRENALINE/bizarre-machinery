// Visit the wiki for more info - https://kubejs.com/
console.info('Hello, World! (Loaded server example script)')

ServerEvents.recipes(event => {
	event.remove({ mod: 'parcool' })
	
	//netherack
	
	event.custom({
		type: 'create:compacting',
		ingredients:[
			{ item: 'create:cinder_flour'},
			{ item: 'minecraft:cobblestone'},
			{ type: 'neoforge:single', amount: 50,fluid: 'minecraft:lava'}
		], results: [{ id: 'minecraft:netherrack' }]
	}).id('bizzare_machinery:netheruck_from_cinder')
	
	//copper+dripstone

	event.custom({
		type: 'create:compacting',
		ingredients: [
			{item: 'minecraft:cobblestone'},
			{item: 'minecraft:granite'},
			{type: 'fluid_stack', amount: 50, fluid: 'minecraft:lava'}
		], results: [{id: 'minecraft:dripstone_block'}]
	}).id('bizzare_machinery:dripstone_block_from_granite')
	event.custom({
		type: 'create:milling',
		ingredients: [{item:'minecraft:dripstone_block'}],
		processingTime: 250,
		results: [
			{chance: 0.5, id:'minecraft:clay_ball'},
			{chance: 0.125, count: 3, id:'create:copper_nugget'}
		]
	}).id('create:milling/dripstone_block')
	
	//zink + tuff

	event.custom({
		type: 'create:compacting',
		ingredients: [
			{item: 'minecraft:andesite'},
			{item: 'minecraft:cobblestone'},
			{type: 'fluid_stack', amount: 50, fluid: 'minecraft:lava'}
		], results: [{id: 'minecraft:tuff'}]
	}).id('bizzare_machinery:tuff_from_andesite')
	event.custom({
		type: 'create:crushing',
		ingredients: [{item:'minecraft:tuff'}],
		processingTime: 350,
		results: [{chance: 0.125, count: 3, id:'create:zinc_nugget'}]
	}).id('create:crushing/tuff')
	event.custom({
		type: 'create:crushing',
		ingredients: [{"tag":'create:stone_types/tuff'}],
		processingTime: 350,
		results: [{chance: 0.125, count: 3, id:'create:zinc_nugget'}]
	}).id('create:crushing/tuff_recycling')

	//diamond
	
	event.custom({
		type: 'create:sequenced_assembly',
		ingredient: {item: 'minecraft:coal_block'},
		loops: 114514,
		results: [{chance:1000000, id:'minecraft:diamond'}, {id:'dragonlib:dragon'}],
		sequence: [{type: 'create:pressing', ingredients:[{item: 'minecraft:coal_block'}], results:[{id: 'minecraft:coal_block'}]}],
		transitional_item: {id:'minecraft:coal_block'}
	}).id('bizzare_machinery:bizzare_way_to_get_a_diamond')
	
	//rope
	
	event.replaceInput({output: 'simulated:rope_coupling'},'#c:strings', Ingredient.of('farmersdelight:rope'))

	//shrooms
	
	event.custom({
		type: 'create:compacting',
		ingredients: [
			{item: 'minecraft:brown_mushroom'},{item: 'minecraft:brown_mushroom'},{item: 'minecraft:brown_mushroom'},
			{item: 'minecraft:brown_mushroom'},{item: 'minecraft:brown_mushroom'},{item: 'minecraft:brown_mushroom'},
			{item: 'minecraft:brown_mushroom'},{item: 'minecraft:brown_mushroom'},{item: 'minecraft:brown_mushroom'}
		], results: [{id: 'minecraft:brown_mushroom_block'}]
	}).id('bizzare_machinery:brown_mushroom_compacting')
	event.custom({
		type: 'create:compacting',
		ingredients: [
			{item: 'minecraft:red_mushroom'},{item: 'minecraft:red_mushroom'},{item: 'minecraft:red_mushroom'},
			{item: 'minecraft:red_mushroom'},{item: 'minecraft:red_mushroom'},{item: 'minecraft:red_mushroom'},
			{item: 'minecraft:red_mushroom'},{item: 'minecraft:red_mushroom'},{item: 'minecraft:red_mushroom'}
		],		results: [{id: 'minecraft:red_mushroom_block'}]
	}).id('bizzare_machinery:red_mushroom_compacting')
	event.custom({
		type: 'create:cutting',
		ingredients: [{item: 'minecraft:red_mushroom_block'}],
		results: [{id: 'minecraft:mushroom_stem'}]
	}).id('bizzare_machinery:cutting_stem_from_red_mushroom')
	event.custom({
		type: 'create:cutting',
		ingredients: [{item: 'minecraft:brown_mushroom_block'}],
		results: [{id: 'minecraft:mushroom_stem'}]
	}).id('bizzare_machinery:cutting_stem_from_brown_mushroom')

	//TNT
	
	event.remove('yungscavebiomes:tnt_from_ancient_sand')
	event.shaped(
		Item.of('minecraft:tnt'),[
			'GSG',
			'SGS',
			'GSG'
		],{
			G:'minecraft:gunpowder',
			S:'#minecraft:sand'
		}
	)

	//physics staff
	
	event.remove('createthrusters:physics_staff')
	event.custom({
		type: 'create:mechanical_crafting',
		accept_mirrored: false,
		category: 'misc',
		key: {
			G:{
				tag: 'c:glass_blocks'
			},
			T:{
				item: 'rocketnautics:titanium_alloy'
			},
			H:{
				item: 'create:brass_hand'
			},
			M:{
				item: 'simulated:gyroscopic_mechanism'
			},
			R:{
				item: 'minecraft:blaze_rod'
			},
			B:{
				item: 'minecraft:breeze_rod'
			},
			P:{
				item: 'create:sturdy_sheet'
			}
			
		},
		pattern: [
			"GTG",
			"HMH",
			"RPR",
			" B ",
			" B "
		], result: {id:'createthrusters:physics_staff'}
	}).id('bizzare_machinery:propper_craft_for_that_staff')

	//rocket to put on a stick

	event.custom({
		type: 'hexerei:mixingcauldron',
		fluid: {
			id: 'createdieselgenerators:biodiesel',
			amount: 2000
		}, ingredients: [
			{
				item: 'hexerei:wet_broom_brush'
			},
			{
				item: 'create:sturdy_sheet'
			},
			{
				item: 'create:brass_sheet'
			},
			{
				item: 'create:sturdy_sheet'
			},
			{
				item: 'create:chute'
			},
			{
				item: 'create:sturdy_sheet'
			},
			{
				item: 'create:brass_sheet'
			},
			{
				item: 'create:sturdy_sheet'
			}
		], output: {
			id: 'hexerei:broom_thruster_brush'
		}
	}).id('bizzare_machinery:bizzare_brush')

	//for the balance of the univerce

	event.remove('createthrusters:alternator')
	event.remove('createdieselgenerators:crushing/wood_chip_logs')
})

RecipeViewerEvents.removeEntries('item', event => {
	event.remove(['parcool:wooden_zipline_hook','parcool:iron_zipline_hook','parcool:zipline_rope','createthrusters:alternator'])
})

ServerEvents.tags('item', event => {

	//curius

 	event.add('curios:face', 'create:goggles')
	event.add('curios:backtank', ['create:copper_backtank', 'create:netherite_backtank'])

	//nethersteeel

	event.add('c:nuggets','createbigcannons:nethersteel_nugget')
	event.add('c:ingots','createbigcannons:nethersteel_ingot')
	event.add('c:storage_blocks', 'createbigcannons:nethersteel_ingot')

	//cast iron
	
	event.add('c:ingots','createbigcannons:cast_iron_ingot')
	event.add('create:create_ingots','createbigcannons:cast_iron_ingot')
	event.add('c:nuggets','createbigcannons:cast_iron_nugget')
	event.add('c:storage_blocks','createbigcannons:cast_iron_block')

	//steel
	
	event.add('c:storage_blocks','createbigcannons:steel_block')

	//dyes
	
	event.add('c:white_dyes','minecraft:white_dye')
	event.add('c:lingt_gray_dyes','minecraft:light_gray_dyes')
	event.add('c:gray_dyes','minecraft:gray_dye')
	event.add('c:black_dyes','minecraft:black_dye')
	event.add('c:brown_dyes','minecraft:brown_dye')
	event.add('c:red_dyes','minecraft:red_dye')
	event.add('c:orange_dyes','minecraft:orange_dye')
	event.add('c:yellow_dyes','minecraft:yellow_dye')
	event.add('c:lime_dyes','minecraft:lime_dye')
	event.add('c:green_dyes','minecraft:green_dye')
	event.add('c:cyan_dyes','minecraft:cyan_dye')
	event.add('c:light_blue_dyes','minecraft:light_blue_dye')
	event.add('c:blue_dyes','minecraft:blue_dye')
	event.add('c:purple_dyes','minecraft:purple_dye')
	event.add('c:magenta_dyes','minecraft:magenta_dye')
	event.add('c:pink_dyes','minecraft:pink_dye')

})

ServerEvents.tags('block', event => {
	
	//nethersteel
	
	event.add('sable:super_heavy','createbigcannons:nethersteel_block')
	event.add('bits_n_bobs:super_heavy','createbigcannons:nethersteel_block')
	
	//lid

	event.add('sable:light','createbigcannons:basin_foundry_lid')
	event.add('bits_n_bobs:light','createbigcannons:base_foundry_lid')
	
	//cast iron
	
	event.remove('minecraft:needs_stone_tool','createbigcannons:cast_iron_block')
	event.add('bits_n_bobs:super_heavy','createbigcannons:cast_iron_block')
	event.add('sable:super_heavy','createbigcannons:cast_iron_block')
	event.add('minecraft:incorrect_for_wooden_tool','createbigcannons:cast_iron_block')
	event.add('minecraft:incorrect_for_golden_tool','createbigcannons:cast_iron_block')
	event.add('minecraft:needs_iron_tools','createbigcannons:cast_iron_block')
	event.add('minecraft:incorrect_for_stone_tool','createbigcannons:cast_iron_block')
	
	//steel

	event.add('sable:super_heavy','createbigcannons:steel_block')
	event.add('bits_n_bobs:super_heavy','createbigcannons:steel_block')

	//tree mushroom

	event.add('create:tree_attachments','nomansland:shelf_mushroom_block')
})
