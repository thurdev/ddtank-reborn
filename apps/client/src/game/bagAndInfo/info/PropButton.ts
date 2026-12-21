// Gerado de `bagAndInfo/info/PropButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { PropTxtTipInfo } from "../../ddt/view/tips/PropTxtTipInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Directions } from "../../com/pickgliss/utils/Directions";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PropButton extends Sprite {
  declare _back: DisplayObject;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _tipDirection: string;
  declare _tipStyle: string;
  declare _tipData: PropTxtTipInfo;

  constructor() {
    super();
    $init(this);
    this.mouseChildren = false;
    this.addChildren();
  }

  addChildren(): void {
    if (!this._back) {
      this._back = ComponentFactory.Instance.creatBitmap("bagAndInfo.info.background_propbutton");
      this.addChild(this._back);
    }
  }

  dispose(): void {
    if (this._back) {
      ObjectUtils.disposeObject(this._back);
      this._back = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get color(): number {
    return this._tipData.color;
  }

  set color(param1: number) {
    param1 |= 0;
    this._tipData.color = uint(param1);
  }

  get property(): string {
    return this._tipData.property;
  }

  set property(param1: string) {
    this._tipData.property = "[" + param1 + "]";
  }

  get detail(): string {
    return this._tipData.detail;
  }

  set detail(param1: string) {
    this._tipData.detail = param1;
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = $as(param1, PropTxtTipInfo);
  }

  get tipDirctions(): string {
    return this._tipDirection;
  }

  set tipDirctions(param1: string) {
    this._tipDirection = param1;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  set tipStyle(param1: string) {
    this._tipStyle = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(PropButton, "bagAndInfo.info.PropButton", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: PropButton) {
    this._back ??= null;
    this._tipGapH = 0;
    this._tipGapV = 0;
    this._tipDirection ??= null;
    this._tipStyle = "core.PropTxtTips";
    this._tipData ??= null;
    this._tipDirection = Directions.DIRECTION_BR + "," + Directions.DIRECTION_TR + "," + Directions.DIRECTION_BL + "," + Directions.DIRECTION_TL;
    this._tipData = new PropTxtTipInfo();
  },
  describe: "a:color:int:readwrite;a:property:String:readwrite;a:detail:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
