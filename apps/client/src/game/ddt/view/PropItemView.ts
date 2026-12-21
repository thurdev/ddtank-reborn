// Gerado de `ddt/view/PropItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ToolPropInfo } from "./tips/ToolPropInfo";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import type { PropInfo } from "../data/PropInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PropItemView extends Sprite {
  declare _info: PropInfo;
  declare _asset: Bitmap;
  declare _isExist: boolean;
  declare _tipStyle: string;
  declare _tipData: any;
  declare _tipDirctions: string;
  declare _tipGapV: number;
  declare _tipGapH: number;

  static readonly OVER: string = "over";
  static readonly OUT: string = "out";
  static _prop: Dictionary = null;

  constructor(param1: PropInfo, param2: boolean = true, param3: boolean = true, param4: number = 1) {
    param4 |= 0;
    super();
    $init(this);
    this.mouseEnabled = true;
    this._info = param1;
    this._isExist = param2;
    this._asset = PropItemView.createView(this._info.Template.Pic, 38, 38);
    this._asset.x = 1;
    this._asset.y = 1;
    if (!this._isExist) {
      this.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
    }
    this.addChild(this._asset);
    this.tipStyle = "core.ToolPropTips";
    this.tipDirctions = "2,7,5,1,6,4";
    this.tipGapH = 20;
    this.tipGapV = 20;
    var _loc5_: ToolPropInfo = new ToolPropInfo();
    _loc5_.info = param1.Template;
    _loc5_.count = param4;
    _loc5_.showPrice = param3;
    _loc5_.showThew = true;
    _loc5_.showCount = true;
    this.tipData = _loc5_;
    ShowTipManager.Instance.addTip(this);
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__over"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__out"));
  }

  static createView(param1: string, param2: number = 62, param3: number = 62, param4: boolean = true): Bitmap {
    param2 |= 0; param3 |= 0;
    var _loc5_: string = "game.crazyTank.view.Prop" + param1.toString() + "Asset";
    var _loc6_: Bitmap = ComponentFactory.Instance.creatBitmap(_loc5_);
    _loc6_.smoothing = param4;
    _loc6_.width = param2;
    _loc6_.height = param3;
    return _loc6_;
  }

  get info(): PropInfo {
    return this._info;
  }

  __out(param1: MouseEvent): void {
    this.dispatchEvent(new Event(PropItemView.OUT));
  }

  __over(param1: MouseEvent): void {
    this.dispatchEvent(new Event(PropItemView.OVER));
  }

  get isExist(): boolean {
    return this._isExist;
  }

  dispose(): void {
    if (this._asset && this._asset.parent) {
      this._asset.parent.removeChild(this._asset);
    }
    this._asset.bitmapData.dispose();
    this._asset = null;
    this._info = null;
    ShowTipManager.Instance.removeTip(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipStyle(): string {
    return this._tipStyle;
  }

  get tipData(): any {
    return this._tipData;
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  get tipGapV(): number {
    return this._tipGapV;
  }

  get tipGapH(): number {
    return this._tipGapH;
  }

  set tipStyle(param1: string) {
    if (this._tipStyle == param1) {
      return;
    }
    this._tipStyle = param1;
  }

  set tipData(param1: any) {
    if (this._tipData == param1) {
      return;
    }
    this._tipData = param1;
  }

  set tipDirctions(param1: string) {
    if (this._tipDirctions == param1) {
      return;
    }
    this._tipDirctions = param1;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    if (this._tipGapV == param1) {
      return;
    }
    this._tipGapV = param1;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    if (this._tipGapH == param1) {
      return;
    }
    this._tipGapH = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(PropItemView, "ddt.view.PropItemView", {
  implements: [ITipedDisplay, Disposeable],
  fields(this: PropItemView) {
    this._info ??= null;
    this._asset ??= null;
    this._isExist ??= false;
    this._tipStyle ??= null;
    this._tipData ??= null;
    this._tipDirctions ??= null;
    this._tipGapV ??= 0;
    this._tipGapH ??= 0;
  },
  describe: "a:info:ddt.data::PropInfo:readonly;a:isExist:Boolean:readonly;a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite",
});
