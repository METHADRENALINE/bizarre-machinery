;(function () {
    if (!Platform.isLoaded('createthrusters')) return
    const path = 'config/gadgetsngizmos/versioned_popups.json'
    const history = JsonIO.read(path) || {}
    const key = Client.getUser().getProfileId() + '/createthrusters:popup/changes.json/2.2.2'
    if (history[key]) return
    history[key] = true
    JsonIO.write(path, history)
})()
