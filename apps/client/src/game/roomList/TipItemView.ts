// Gerado de `roomList/TipItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class TipItemView extends Sprite {
  declare _bg: Bitmap;
  declare _bgII: Bitmap;
  declare _value: number;
  declare _cellWidth: number;
  declare _cellheight: number;

  constructor(param1: Bitmap, param2: number, param3: number, param4: number) {
    param2 |= 0; param3 |= 0; param4 |= 0;
    var $pre__value: number = 0;
    $pre__value = param2;
    var $pre__bg: Bitmap = null;
    $pre__bg = param1;
    var $pre__cellWidth: number = 0;
    $pre__cellWidth = param3;
    var $pre__cellheight: number = 0;
    $pre__cellheight = param4;
    super(...$pre(new.target, { "_value": $pre__value, "_bg": $pre__bg, "_cellWidth": $pre__cellWidth, "_cellheight": $pre__cellheight }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this.buttonMode = true;
    this.addChild(this._bg);
    this._bg.x = this._cellWidth / 2 - this._bg.width / 2;
    this._bgII = ComponentFactory.Instance.creat("asset.roomList.white");
    this._bgII.width = this._cellWidth;
    this._bgII.height = this._cellheight;
    this._bgII.alpha = 0;
    this.addChild(this._bgII);
  }

  get value(): number {
    return this._value;
  }

  dispose(): void {
    if (this._bgII && this._bgII.bitmapData) {
      this._bgII.bitmapData.dispose();
      this._bgII = null;
    }
    if (this._bg && this._bg.bitmapData) {
      this._bg.bitmapData.dispose();
      this._bg = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TipItemView, "roomList.TipItemView", {
  implements: [Disposeable],
  fields(this: TipItemView) {
    this._bg ??= null;
    this._bgII ??= null;
    this._value ??= 0;
    this._cellWidth ??= 0;
    this._cellheight ??= 0;
  },
  describe: "a:value:int:readonly",
});
