// Gerado de `par/emitters/Emitter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";
import { randRange } from "../../road7th/math/randRange";
import type { EmitterInfo } from "./EmitterInfo";
import type { ParticleEnginee } from "../enginees/ParticleEnginee";
import type { ParticleInfo } from "../particals/ParticleInfo";
import type { Particle } from "../particals/Particle";

export class Emitter extends EventDispatcher {
  declare x: number;
  declare y: number;
  declare _info: EmitterInfo;
  declare _enginee: ParticleEnginee;
  declare _interval: number;
  declare _age: number;
  declare angle: number;
  declare autoRestart: boolean;

  constructor() {
    super();
    $init(this);
    this._interval = 0;
  }

  setEnginee(param1: ParticleEnginee): void {
    this._enginee = param1;
  }

  restart(): void {
    this._age = 0;
  }

  get info(): EmitterInfo {
    return this._info;
  }

  set info(param1: EmitterInfo) {
    this._info = param1;
    this._interval = this._info.interval;
  }

  execute(param1: number): void {
    param1 = +param1;
    if (this._enginee && this.info) {
      this._age = this._age + param1;
      if (this.info.life <= 0 || this._age < this.info.life) {
        this._interval = this._interval + param1;
        if (this._interval > this.info.interval) {
          this._interval = 0;
          this.emit();
        }
      }
      else if (this.autoRestart) {
        this.restart();
      }
      else {
        this.dispose();
      }
    }
  }

  dispose(): void {
    this._enginee.removeEmitter(this);
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  emit(): void {
    var _loc1_: ParticleInfo = null;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: Particle = null;
    for (_loc1_ of $each(this.info.particales)) {
      if (_loc1_.beginTime < this._age && _loc1_.endTime > this._age) {
        _loc2_ = int(_loc1_.countOrient + int(randRange(0, _loc1_.countSize)));
        _loc3_ = 0;
        while (_loc3_ < _loc2_) {
          _loc4_ = this._enginee.createParticle(_loc1_);
          _loc4_.life = _loc1_.lifeOrient + randRange(0, _loc1_.lifeSize);
          _loc4_.size = _loc1_.sizeOrient + randRange(0, _loc1_.sizeSize);
          _loc4_.v = _loc1_.vOrient + randRange(0, _loc1_.vSize);
          _loc4_.angle = this.angle + randRange(this.info.beginAngle, this.info.endAngle);
          _loc4_.motionV = _loc1_.motionVOrient + randRange(0, _loc1_.motionVOrient);
          _loc4_.weight = _loc1_.weightOrient + randRange(0, _loc1_.weightSize);
          _loc4_.spin = _loc1_.spinOrient + randRange(0, _loc1_.spinSize);
          _loc4_.rotation = _loc1_.rotation + this.angle;
          _loc4_.x = this.x;
          _loc4_.y = this.y;
          _loc4_.color = _loc1_.colorOrient;
          _loc4_.alpha = _loc1_.alphaOrient;
          this._enginee.addParticle(_loc4_);
          _loc3_++;
        }
      }
    }
  }

}
$class(Emitter, "par.emitters.Emitter", {
  fields(this: Emitter) {
    this.x = 0;
    this.y = 0;
    this._info ??= null;
    this._enginee ??= null;
    this._interval = 0;
    this._age = 0;
    this.angle = 0;
    this.autoRestart = false;
  },
  describe: "v:x:Number;v:y:Number;v:angle:Number;v:autoRestart:Boolean;a:info:par.emitters::EmitterInfo:readwrite",
});
