(function () {
    if (!Platform.isClientEnvironment()) return

        let $RenderPlayerPost = Java.loadClass('net.neoforged.neoforge.client.event.RenderPlayerEvent$Post')
        let $CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
        let $Minecraft = Java.loadClass('net.minecraft.client.Minecraft')
        let $ItemDisplayContext = Java.loadClass('net.minecraft.world.item.ItemDisplayContext')
        let $Axis = Java.loadClass('com.mojang.math.Axis')
        let $Mth = Java.loadClass('net.minecraft.util.Mth')

        // Position in pixels, relative to the body (neck is 0, waist is 12)
        let X = -2      // negative = player's right
        let Y = 10      // bigger = lower
        let Z = 4.5     // bigger = further behind
        let YAW = 0     // turn around the vertical axis
        let ROLL = 0    // 90 = lying sideways
        let SCALE = 0.5

        NativeEvents.onEvent($RenderPlayerPost, event => {
            let player = event.getEntity()
            if (player.isInvisible() || player.isSleeping() || player.isSpectator()
                || player.isVisuallySwimming() || player.isFallFlying()) return

                let curios = $CuriosApi.getCuriosInventory(player).orElse(null)
                if (curios == null) return
                    let slot = curios.getStacksHandler('backtank').orElse(null)
                    if (slot == null || slot.getSlots() < 1) return
                        if (!slot.getRenders().get(0)) return
                            let stack = slot.getStacks().getStackInSlot(0)
                            if (stack.isEmpty()) return

                                let ms = event.getPoseStack()
                                let bodyYaw = $Mth.rotLerp(event.getPartialTick(), player.yBodyRotO, player.yBodyRot)
                                let size = player.getScale() * 0.9375

                                ms.pushPose()
                                ms.scale(size, size, size)
                                ms.mulPose($Axis.YP.rotationDegrees(180 - bodyYaw))
                                ms.scale(-1, -1, 1)
                                ms.translate(0, -1.501, 0)
                                event.getRenderer().getModel().body.translateAndRotate(ms)

                                ms.translate(X / 16, Y / 16, Z / 16)
                                ms.mulPose($Axis.ZP.rotationDegrees(180))
                                ms.mulPose($Axis.YP.rotationDegrees(YAW))
                                ms.mulPose($Axis.ZP.rotationDegrees(ROLL))
                                ms.scale(SCALE, SCALE, SCALE)

                                $Minecraft.getInstance().getItemRenderer().renderStatic(
                                    stack, $ItemDisplayContext.NONE, event.getPackedLight(), 655360,
                                                                                        ms, event.getMultiBufferSource(), player.level, 0
                                )
                                ms.popPose()
        })
})()
