// Gerado de `roomLoading/view/RoomLoadingCountDownNum.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { RoomManager } from "../../room/RoomManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { TweenMax } from "../../com/greensock/TweenMax";
import { Quint } from "../../com/greensock/easing/Quint";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class RoomLoadingCountDownNum extends Sprite {
  declare _numTxt: FilterFrameText;
  declare _num: number;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._numTxt = ComponentFactory.Instance.creatComponentByStylename("roomLoading.CountDownNumTxt");
    this._num = RoomManager.Instance.current.type == RoomInfo.DUNGEON_ROOM || RoomManager.Instance.current.type == RoomInfo.ACADEMY_DUNGEON_ROOM ? int(int(90)) : int(int(60));
    this._numTxt.text = this._num.toString() + " ";
    TweenMax.fromTo(this._numTxt, 0.5, { "scaleX": 0.5, "scaleY": 0.5, "ease": $m(Quint, "easeIn"), "alpha": 0 }, { "scaleX": 1, "scaleY": 1, "alpha": 1 });
    this.addChild(this._numTxt);
  }

  updateNum(): void {
    --this._num;
    if (this._num < 0) {
      this._num = 0;
    }
    this._numTxt.text = this._num.toString();
  }

  dispose(): void {
    TweenMax.killTweensOf(this._numTxt);
    ObjectUtils.disposeObject(this._numTxt);
    this._numTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomLoadingCountDownNum, "roomLoading.view.RoomLoadingCountDownNum", {
  implements: [Disposeable],
  fields(this: RoomLoadingCountDownNum) {
    this._numTxt ??= null;
    this._num ??= 0;
  },
});
