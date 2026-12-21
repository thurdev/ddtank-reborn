// Gerado de `game/view/propertyWaterBuff/PropertyWaterBuffIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { BuffInfo } from "../../../ddt/data/BuffInfo";
import { CellContentCreator } from "../../../bagAndInfo/cell/CellContentCreator";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PropertyWaterBuffIcon extends Sprite {
  declare _buffInfo: BuffInfo;
  declare _pic: CellContentCreator;
  declare _tipStyle: string;
  declare _tipDirctions: string;
  declare _tipGapH: number;
  declare _tipGapV: number;

  static readonly defaultW: number = 32;
  static readonly defaultH: number = 32;

  constructor(param1: BuffInfo) {
    super();
    $init(this);
    this._buffInfo = param1;
    this.init();
  }

  init(): void {
    this.graphics.beginFill(16777215, 0.2);
    this.graphics.drawRect(this.x, this.y, 33, 33);
    this.graphics.endFill();
    this.createPic();
    ShowTipManager.Instance.addTip(this);
  }

  createPic(): void {
    ObjectUtils.disposeObject(this._pic);
    this._pic = null;
    this._pic = new CellContentCreator();
    this._pic.info = this._buffInfo.buffItemInfo;
    this._pic.loadSync($m(this, "createContentComplete"));
    this.addChild(this._pic);
  }

  createContentComplete(): void {
    this._pic.scaleX = PropertyWaterBuffIcon.defaultW / this._pic.width;
    this._pic.scaleY = PropertyWaterBuffIcon.defaultH / this._pic.height;
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    ObjectUtils.disposeObject(this._pic);
    this._pic = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get tipData(): any {
    return this._buffInfo;
  }

  set tipData(param1: any) {
    this._buffInfo = $as(param1, BuffInfo);
    this.createPic();
  }

  get tipDirctions(): string {
    return this._tipDirctions;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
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
$class(PropertyWaterBuffIcon, "game.view.propertyWaterBuff.PropertyWaterBuffIcon", {
  implements: [Disposeable, ITipedDisplay],
  fields(this: PropertyWaterBuffIcon) {
    this._buffInfo ??= null;
    this._pic ??= null;
    this._tipStyle ??= null;
    this._tipDirctions ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
  },
  describe: "a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
