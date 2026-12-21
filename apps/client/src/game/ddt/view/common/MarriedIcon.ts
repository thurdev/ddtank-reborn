// Gerado de `ddt/view/common/MarriedIcon.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class MarriedIcon extends Sprite {
  declare _icon: Bitmap;
  declare _tipStyle: string;
  declare _tipDirctions: string;
  declare _tipData: any;
  declare _tipGapH: number;
  declare _tipGapV: number;
  declare _gender: boolean;

  constructor() {
    super();
    $init(this);
    this._icon = ComponentFactory.Instance.creatBitmap("asset.core.MarriedIcon");
    this.addChild(this._icon);
    ShowTipManager.Instance.addTip(this);
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    this.removeChild(this._icon);
    this._icon.bitmapData.dispose();
    this._icon = null;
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
    this._tipStyle = param1;
  }

  set tipData(param1: any) {
    this._tipData = param1;
  }

  set tipDirctions(param1: string) {
    this._tipDirctions = param1;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
    this._tipGapV = param1;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
    this._tipGapH = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(MarriedIcon, "ddt.view.common.MarriedIcon", {
  implements: [ITipedDisplay],
  fields(this: MarriedIcon) {
    this._icon ??= null;
    this._tipStyle ??= null;
    this._tipDirctions ??= null;
    this._tipData ??= null;
    this._tipGapH ??= 0;
    this._tipGapV ??= 0;
    this._gender ??= false;
  },
  describe: "a:tipStyle:String:readwrite;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapV:int:readwrite;a:tipGapH:int:readwrite",
});
