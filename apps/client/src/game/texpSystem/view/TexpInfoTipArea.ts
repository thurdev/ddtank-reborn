// Gerado de `texpSystem/view/TexpInfoTipArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TexpInfoTip } from "./TexpInfoTip";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class TexpInfoTipArea extends Sprite {
  declare _tip: TexpInfoTip;
  declare _info: PlayerInfo;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__over"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__out"));
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("texpSystem.texpInfoTipArea.size");
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(0, 0, _loc1_.x, _loc1_.y);
    this.graphics.endFill();
    this._tip = new TexpInfoTip();
  }

  set info(param1: PlayerInfo) {
    if (!param1) {
      return;
    }
    this._info = param1;
    this._tip.tipData = this._info;
  }

  __over(param1: MouseEvent): void {
    var _loc2_: Point = null;
    if (!this._tip.parent && this._info) {
      _loc2_ = this.localToGlobal(new Point(0, 0));
      this._tip.x = _loc2_.x;
      this._tip.y = _loc2_.y + this.width;
      LayerManager.Instance.addToLayer(this._tip, LayerManager.GAME_TOP_LAYER);
    }
  }

  __out(param1: MouseEvent): void {
    if (this._tip.parent) {
      this._tip.parent.removeChild(this._tip);
    }
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__over"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__out"));
    ObjectUtils.disposeObject(this._tip);
    this._tip = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TexpInfoTipArea, "texpSystem.view.TexpInfoTipArea", {
  implements: [Disposeable],
  fields(this: TexpInfoTipArea) {
    this._tip ??= null;
    this._info ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly",
});
