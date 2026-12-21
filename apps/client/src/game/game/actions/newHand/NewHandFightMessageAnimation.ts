// Gerado de `game/actions/newHand/NewHandFightMessageAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Sprite } from "@ddt/flash/display/Sprite";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { Quint } from "../../../com/greensock/easing/Quint";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class NewHandFightMessageAnimation {
  declare _duration: number;
  declare _tipContent: DisplayObject;
  declare _tipContainer: Sprite;

  constructor(param1: string, param2: number, param3: boolean = true) {
    param2 = +param2;
    $init(this);
    this._duration = param2;
    this._tipContainer = new Sprite();
    this._tipContainer.mouseEnabled = false;
    this._tipContainer.mouseChildren = false;
    this._tipContainer.y = StageReferance.stageHeight >> 1;
    this._tipContent = ComponentFactory.Instance.creat(param1);
    this._tipContainer.addChild(this._tipContent);
    this._tipContainer.x = StageReferance.stageWidth - this._tipContent.width >> 1;
    if (param3) {
      this.show();
    }
  }

  show(): void {
    var _loc1_: number = int((StageReferance.stageHeight - this._tipContainer.height) / 2 - 10);
    TweenMax.fromTo(this._tipContainer, 0.3, { "y": StageReferance.stageHeight / 2 + 20, "alpha": 0, "ease": $m(Quint, "easeIn"), "onComplete": $m(this, "onTipToCenter") }, { "y": _loc1_, "alpha": 1 });
    LayerManager.Instance.addToLayer(this._tipContainer, LayerManager.STAGE_DYANMIC_LAYER, false, 0, false);
  }

  onTipToCenter(): void {
    TweenMax.to(this._tipContainer, this._duration, { "alpha": 0, "ease": $m(Quint, "easeOut"), "onComplete": $m(this, "dispose"), "delay": 1.2 });
  }

  dispose(): void {
    TweenMax.killTweensOf(this._tipContainer);
    if (this._tipContent) {
      ObjectUtils.disposeObject(this._tipContent);
    }
    this._tipContent = null;
    if (this._tipContainer) {
      ObjectUtils.disposeObject(this._tipContainer);
    }
    this._tipContainer = null;
  }

}
$class(NewHandFightMessageAnimation, "game.actions.newHand.NewHandFightMessageAnimation", {
  implements: [Disposeable],
  fields(this: NewHandFightMessageAnimation) {
    this._duration ??= NaN;
    this._tipContent ??= null;
    this._tipContainer ??= null;
  },
});
