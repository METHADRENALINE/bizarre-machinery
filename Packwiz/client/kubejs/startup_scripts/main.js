// Visit the wiki for more info - https://kubejs.com/
StartupEvents.registry('item', event =>{
	event.create('bizzare_machinery:honeycomb_mold').texture('bizzare_machinery:item/honeycomb_mold').maxStackSize(64).displayName('Honey Comb Mold').tag(['create:upright_on_belt'])
	event.create('bizzare_machinery:bread_of_bread').texture('bizzare_machinery:item/bread_of_bread').tooltip('§5Dani_la\'s original').tooltip(Text.of(Text.translate('tooltip.bizzare_machinery.bread_of_bread')).color('dark_gray').italic()).unstackable().food(food => {food.nutrition(20).saturation(20).effect('farmersdelight:nourishment', 3000, 0, 1)})
})

