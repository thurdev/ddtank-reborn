// Gerado de `ddt/view/chat/ChatBasePanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../manager/SoundManager";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";

export class ChatBasePanel extends Sprite {
  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(-3000, -3000, 6000, 6000);
    this.graphics.endFill();
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__hideThis"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__hideThis"));
  }

  __hideThis(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.setVisible = false;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set setVisible(param1: boolean) {
    if (this.visible == true && param1 == false) {
      ShowTipManager.Instance.removeCurrentTip();
    }
    if (param1) {
      LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false, 0, false);
    }
    else if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChatBasePanel, "ddt.view.chat.ChatBasePanel", {
  describe: "a:setVisible:Boolean:writeonly",
});
