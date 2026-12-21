// Gerado de `phy/object/Physics.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { EulerVector } from "../math/EulerVector";
import { Point } from "@ddt/flash/geom/Point";
import { PhysicsLayer } from "./PhysicsLayer";
import type { Map } from "../maps/Map";

export class Physics extends Sprite {
  declare _mass: number;
  declare _gravityFactor: number;
  declare _windFactor: number;
  declare _airResitFactor: number;
  declare _vx: EulerVector;
  declare _vy: EulerVector;
  declare _ef: Point;
  declare _isMoving: boolean;
  declare _map: Map;
  declare _arf: number;
  declare _gf: number;
  declare _wf: number;

  constructor(param1: number = 1, param2: number = 1, param3: number = 1, param4: number = 1) {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    super();
    $init(this);
    this._mass = param1;
    this._gravityFactor = param2;
    this._windFactor = param3;
    this._airResitFactor = param4;
    this._vx = new EulerVector(0, 0, 0);
    this._vy = new EulerVector(0, 0, 0);
    this._ef = new Point(0, 0);
  }

  get layer(): number {
    return PhysicsLayer.Phy;
  }

  addExternForce(param1: Point): void {
    this._ef.x += param1.x;
    this._ef.y += param1.y;
    if (!this._isMoving && this._map) {
      this.startMoving();
    }
  }

  addSpeedXY(param1: Point): void {
    this._vx.x1 += param1.x;
    this._vy.x1 += param1.y;
    if (!this._isMoving && this._map) {
      this.startMoving();
    }
  }

  setSpeedXY(param1: Point): void {
    this._vx.x1 = param1.x;
    this._vy.x1 = param1.y;
    if (!this._isMoving && this._map) {
      this.startMoving();
    }
  }

  get Vx(): number {
    return this._vx.x1;
  }

  get Vy(): number {
    return this._vy.x2;
  }

  get motionAngle(): number {
    return Math.atan2(this._vy.x1, this._vx.x1);
  }

  isMoving(): boolean {
    return this._isMoving;
  }

  startMoving(): void {
    this._isMoving = true;
  }

  stopMoving(): void {
    this._vx.clearMotion();
    this._vy.clearMotion();
    this._isMoving = false;
  }

  setMap(param1: Map): void {
    this._map = param1;
    if (this._map) {
      this._arf = this._map.airResistance * this._airResitFactor;
      this._gf = this._map.gravity * this._gravityFactor * this._mass;
      this._wf = this._map.wind * this._windFactor * this._map.windRate;
    }
  }

  computeFallNextXY(param1: number): Point {
    param1 = +param1;
    this._vx.ComputeOneEulerStep(this._mass, this._arf, this._wf + this._ef.x, param1);
    this._vy.ComputeOneEulerStep(this._mass, this._arf, this._gf + this._ef.y, param1);
    return new Point(this._vx.x0, this._vy.x0);
  }

  get pos(): Point {
    return new Point(this.x, this.y);
  }

  set pos(param1: Point) {
    this.x = param1.x;
    this.y = param1.y;
  }

  update(param1: number): void {
    param1 = +param1;
    if (this._isMoving && this._map) {
      this.updatePosition(param1);
    }
  }

  updatePosition(param1: number): void {
    param1 = +param1;
    this.moveTo(this.computeFallNextXY(param1));
  }

  moveTo(param1: Point): void {
    if (param1.x != this.x || param1.y != this.y) {
      this.pos = param1;
    }
  }

  set x(param1: number) {
    param1 = +param1;
    super.x = param1;
    this._vx.x0 = param1;
  }

  set y(param1: number) {
    param1 = +param1;
    super.y = param1;
    this._vy.x0 = param1;
  }

  dispose(): void {
    if (this._map) {
      this._map.removePhysical(this);
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get x(): any { return super.x; }
  get y(): any { return super.y; }
}
$class(Physics, "phy.object.Physics", {
  implements: [Disposeable],
  fields(this: Physics) {
    this._mass ??= NaN;
    this._gravityFactor ??= NaN;
    this._windFactor ??= NaN;
    this._airResitFactor ??= NaN;
    this._vx ??= null;
    this._vy ??= null;
    this._ef ??= null;
    this._isMoving ??= false;
    this._map ??= null;
    this._arf = 0;
    this._gf = 0;
    this._wf = 0;
  },
  describe: "a:layer:int:readonly;a:Vx:Number:readonly;a:Vy:Number:readonly;a:motionAngle:Number:readonly;a:pos:flash.geom::Point:readwrite;a:x:Number:writeonly;a:y:Number:writeonly",
});
