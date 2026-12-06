;(function () {
    if (!Platform.isClientEnvironment() || !Platform.isLoaded('visor')) return
    let $BMTitleInit = Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post')
    let $BMTitle = Java.loadClass('net.minecraft.client.gui.screens.TitleScreen')
    let $BMDropdown = Java.loadClass('org.vmstudio.visor.api.client.gui.widgets.lists.DropDownListWidget')
    NativeEvents.onEvent($BMTitleInit, event => {
        if (!(event.getScreen() instanceof $BMTitle)) return
        const listeners = event.getListenersList().toArray()
        for (const listener of listeners) {
            if (listener instanceof $BMDropdown) event.removeListener(listener)
        }
    })
})()
