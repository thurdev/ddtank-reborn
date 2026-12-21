// Gerado de `ddt/view/tips/TipColorBlock.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class TipColorBlock extends Sprite {
  declare sp: Sprite;
  declare colorBoard: Bitmap;

  constructor(param1: number) {
    param1 >>>= 0;
    super();
    $init(this);
    this.addChild(ComponentFactory.Instance.creat("asset.core.tip.color"));
    this.colorBoard = ComponentFactory.Instance.creat("asset.core.tip.ColorPiece");
    this.addChild(this.colorBoard);
    this.sp = new Sprite();
    this.sp.graphics.clear();
    this.sp.graphics.beginFill(param1, 1);
    this.sp.graphics.drawRect(0, 0, 14, 14);
    this.sp.graphics.endFill();
    this.sp.x = this.colorBoard.x + 1;
    this.sp.y = this.colorBoard.y + 1;
    this.addChild(this.sp);
  }

  move(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this.x = param1;
    this.y = param2;
  }

  dispose(): void {
    if (this.parent) {
      this.removeChild(this.sp);
      this.removeChild(this.colorBoard);
      this.sp = null;
      this.colorBoard = null;
      this.parent.removeChild(this);
    }
  }

}
$class(TipColorBlock, "ddt.view.tips.TipColorBlock", {
  fields(this: TipColorBlock) {
    this.sp ??= null;
    this.colorBoard ??= null;
  },
});
