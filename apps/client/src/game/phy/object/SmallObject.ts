// Gerado de `phy/object/SmallObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Shape } from "@ddt/flash/display/Shape";
import { Point } from "@ddt/flash/geom/Point";

export class SmallObject extends Shape {
  declare _elapsed: number;
  declare _color: number;
  declare _radius: number;
  declare _pos: Point;
  declare _isAttacking: boolean;
  declare onProcess: boolean;

  static readonly MovieTime: number = 0.6;

  constructor() {
    super();
    $init(this);
    this.draw();
  }

  set visible(param1: boolean) {
    super.visible = param1;
  }

  get color(): number {
    return this._color;
  }

  set color(param1: number) {
    param1 |= 0;
    this._color = param1;
    this.draw();
  }

  get onMap(): boolean {
    return this.parent != null;
  }

  draw(): void {
  }

  onFrame(param1: number): void {
    param1 |= 0;
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get pos(): Point {
    return this._pos;
  }

  set isAttacking(param1: boolean) {
    this._isAttacking = param1;
  }

  get isAttacking(): boolean {
    return this._isAttacking;
  }

  get visible(): any { return super.visible; }
}
$class(SmallObject, "phy.object.SmallObject", {
  fields(this: SmallObject) {
    this._elapsed = 0;
    this._color = 16711680;
    this._radius = 4;
    this._pos ??= null;
    this._isAttacking = false;
    this.onProcess = false;
    this._pos = new Point();
  },
  describe: "v:onProcess:Boolean;a:visible:Boolean:writeonly;a:color:int:readwrite;a:onMap:Boolean:readonly;a:pos:flash.geom::Point:readonly;a:isAttacking:Boolean:readwrite",
});
