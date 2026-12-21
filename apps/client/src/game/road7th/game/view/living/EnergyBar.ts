// Gerado de `road7th/game/view/living/EnergyBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { Shape } from "@ddt/flash/display/Shape";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class EnergyBar extends Sprite {
  declare _progress: number;
  declare _w: number;
  declare _h: number;
  declare _bg: Bitmap;
  declare _energy: Shape;

  static readonly color: number = 65280;

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.moveStripBgAsset");
    this.addChild(this._bg);
    this._energy = new Shape();
    this.addChild(this._energy);
    this.drawBackground();
  }

  drawBackground(): void {
    var pen: Graphics = this._energy.graphics;
    pen.clear();
    pen.beginFill(EnergyBar.color);
    pen.drawRect(-19, -1, (this._w - 2) * this._progress, this._h - 2);
    pen.endFill();
  }

  setProgress(progress: number): void {
    progress = +progress;
    this._progress = progress > 0 ? Number(progress) : Number(0.01);
    this.drawBackground();
  }

  dispose(): void {
  }

}
$class(EnergyBar, "road7th.game.view.living.EnergyBar", {
  implements: [Disposeable],
  fields(this: EnergyBar) {
    this._progress = 1;
    this._w = 40;
    this._h = 4;
    this._bg ??= null;
    this._energy ??= null;
  },
});
