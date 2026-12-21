// Gerado de `par/particals/Particle.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ShapeManager } from "../ShapeManager";
import { Point } from "@ddt/flash/geom/Point";
import { randRange } from "../../road7th/math/randRange";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ColorTransform } from "@ddt/flash/geom/ColorTransform";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ParticleInfo } from "./ParticleInfo";
import type { AbstractLifeEasing } from "../lifeeasing/AbstractLifeEasing";

export class Particle {
  declare x: number;
  declare y: number;
  declare alpha: number;
  declare color: number;
  declare scale: number;
  declare rotation: number;
  declare life: number;
  declare age: number;
  declare size: number;
  declare v: number;
  declare angle: number;
  declare gv: number;
  declare motionV: number;
  declare weight: number;
  declare spin: number;
  declare image: DisplayObject;
  declare info: ParticleInfo;

  constructor(param1: ParticleInfo) {
    $init(this);
    this.image = ShapeManager.create(param1.displayCreator);
    this.info = param1;
    this.initialize();
  }

  initialize(): void {
    this.x = 0;
    this.y = 0;
    this.color = 0;
    this.scale = 1;
    this.rotation = 0;
    this.age = 0;
    this.life = 1;
    this.alpha = 1;
    this.v = 0;
    this.angle = 0;
    this.gv = 0;
    this.image.blendMode = this.info.blendMode;
  }

  update(param1: number): void {
    param1 = +param1;
    var _loc2_: number = this.age / this.life;
    var _loc3_: AbstractLifeEasing = this.info.lifeEasing;
    this.v = _loc3_.easingVelocity(this.v, _loc2_);
    this.motionV = _loc3_.easingRandomVelocity(this.motionV, _loc2_);
    this.weight = _loc3_.easingWeight(this.weight, _loc2_);
    this.gv += this.weight;
    var _loc4_: Point = Point.polar(this.v, this.angle);
    var _loc5_: Point = Point.polar(this.motionV, randRange(0, 2 * Math.PI));
    this.x += (_loc4_.x + _loc5_.x) * param1;
    this.y += (_loc4_.y + _loc5_.y + this.gv) * param1;
    this.scale = _loc3_.easingSize(this.size, _loc2_);
    this.rotation += _loc3_.easingSpinVelocity(this.spin, _loc2_) * param1;
    this.color = _loc3_.easingColor(this.color, _loc2_);
    this.alpha = _loc3_.easingApha(1, _loc2_);
  }

  get matrixTransform(): Matrix {
    var _loc1_: number = this.scale * Math.cos(this.rotation);
    var _loc2_: number = this.scale * Math.sin(this.rotation);
    return new Matrix(_loc1_, _loc2_, -_loc2_, _loc1_, this.x, this.y);
  }

  get colorTransform(): ColorTransform {
    if (this.info.keepColor) {
      return new ColorTransform(1, 1, 1, this.alpha, this.color >> 16 & 255, this.color >> 8 & 255, this.color & 255, 0);
    }
    return new ColorTransform(0, 0, 0, this.alpha, this.color >> 16 & 255, this.color >> 8 & 255, this.color & 255, 0);
  }

}
$class(Particle, "par.particals.Particle", {
  fields(this: Particle) {
    this.x ??= NaN;
    this.y ??= NaN;
    this.alpha ??= NaN;
    this.color ??= NaN;
    this.scale ??= NaN;
    this.rotation ??= NaN;
    this.life ??= NaN;
    this.age ??= NaN;
    this.size ??= NaN;
    this.v ??= NaN;
    this.angle ??= NaN;
    this.gv ??= NaN;
    this.motionV ??= NaN;
    this.weight ??= NaN;
    this.spin ??= NaN;
    this.image ??= null;
    this.info ??= null;
  },
  describe: "v:x:Number;v:y:Number;v:alpha:Number;v:color:Number;v:scale:Number;v:rotation:Number;v:life:Number;v:age:Number;v:size:Number;v:v:Number;v:angle:Number;v:gv:Number;v:motionV:Number;v:weight:Number;v:spin:Number;v:image:flash.display::DisplayObject;v:info:par.particals::ParticleInfo;a:matrixTransform:flash.geom::Matrix:readonly;a:colorTransform:flash.geom::ColorTransform:readonly",
});
