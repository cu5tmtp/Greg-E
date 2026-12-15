ServerEvents.recipes((event) => {

    event.recipes.gtceu.solaris_reficere('refined_sun_core')
        .itemInputs('minecraft:grass_block', '4x gtceu:neutronium_ingot')
        .itemOutputs('gtceu:fusion_casing_mk3')
        .addData('research_material', 'minecraft:grass_block')
        .duration(1200)
        .EUt(GTValues.VA[GTValues.UIV])

});