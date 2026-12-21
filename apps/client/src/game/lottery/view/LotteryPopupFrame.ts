// Gerado de `lottery/view/LotteryPopupFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";

export class LotteryPopupFrame extends Sprite {
  declare _btnOk: BaseButton;

  constructor() {
    super();
    $init(this);
    this.initFrame();
  }

  initFrame(): void {
  }

  __btnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    this._btnOk.removeEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
    if (this._btnOk) {
      ObjectUtils.disposeObject(this._btnOk);
    }
    this._btnOk = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LotteryPopupFrame, "lottery.view.LotteryPopupFrame", {
  implements: [Disposeable],
  fields(this: LotteryPopupFrame) {
    this._btnOk ??= null;
  },
});
