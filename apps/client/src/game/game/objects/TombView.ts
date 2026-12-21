// Gerado de `game/objects/TombView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObj } from "../../phy/object/PhysicalObj";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { PhysicsLayer } from "../../phy/object/PhysicsLayer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class TombView extends PhysicalObj {
  declare _sp: Sprite;
  declare _asset: Bitmap;

  constructor() {
    super(-1, 1, 5, 50);
    this._testRect = new Rectangle(-3, 3, 6, 3);
    this._canCollided = true;
    this.initView();
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  get layer(): number {
    return PhysicsLayer.Tomb;
  }

  initView(): void {
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this._asset = ComponentFactory.Instance.creatBitmap("asset.game.tombAsset");
    this._asset.x = -20;
    this._asset.y = -50;
    this._sp = new Sprite();
    this._sp.addChild(this._asset);
    this._sp.y = 3;
    this.addChild(this._sp);
  }

  die(): void {
    super.die();
    this._map.removePhysical(this);
  }

  stopMoving(): void {
    super.stopMoving();
    this._sp.rotation = this.calcObjectAngle();
  }

  dispose(): void {
    if (this._map) {
      this._map.removePhysical(this);
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._sp.removeChild(this._asset);
    this._asset.bitmapData.dispose();
    this._asset = null;
    this.removeChild(this._sp);
    this._sp = null;
    this._testRect = null;
    super.dispose();
  }

}
$class(TombView, "game.objects.TombView", {
  fields(this: TombView) {
    this._sp ??= null;
    this._asset ??= null;
  },
  describe: "a:layer:int:readonly",
});
