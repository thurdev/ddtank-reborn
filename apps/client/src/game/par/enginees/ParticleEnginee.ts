// Gerado de `par/enginees/ParticleEnginee.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Particle } from "../particals/Particle";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { IParticleRenderer } from "../renderer/IParticleRenderer";
import type { Emitter } from "../emitters/Emitter";
import type { Event } from "@ddt/flash/events/Event";
import type { ParticleInfo } from "../particals/ParticleInfo";

export class ParticleEnginee {
  declare _maxCount: number;
  declare _root: Sprite;
  declare _last: number;
  declare _emitters: Dictionary;
  declare spareParticles: Dictionary;
  declare particles: Particle[];
  declare _render: IParticleRenderer;
  declare cachable: boolean;

  constructor(param1: IParticleRenderer) {
    $init(this);
    this._render = param1;
    this._maxCount = 200;
    this.spareParticles = new Dictionary();
    this.particles = [];
    this._emitters = new Dictionary();
  }

  setMaxCount(param1: number): void {
    param1 = +param1;
    this._maxCount = int(param1);
  }

  addEmitter(param1: Emitter): void {
    this._emitters.set(param1, param1);
    param1.setEnginee(this);
  }

  removeEmitter(param1: Emitter): void {
    this._emitters.delete(param1);
    param1.setEnginee(null);
  }

  addParticle(param1: Particle): void {
    this.particles.push(param1);
    this._render.addParticle(param1);
  }

  __enterFrame(param1: Event): void {
    this.update();
  }

  update(): void {
    var _loc1_: Particle = null;
    var _loc3_: Emitter = null;
    var _loc4_: number = 0;
    while (this.particles.length > this._maxCount) {
      _loc1_ = this.particles.shift();
      this._render.removeParticle(_loc1_);
      this.cacheParticle(_loc1_);
    }
    var _loc2_: number = 0.04;
    for (_loc3_ of $each(this._emitters)) {
      _loc3_.execute(_loc2_);
    }
    _loc4_ = 0;
    while (_loc4_ < this.particles.length) {
      _loc1_ = this.particles[_loc4_];
      _loc1_.age = _loc1_.age + _loc2_;
      if (_loc1_.age >= _loc1_.life) {
        this.particles.splice(_loc4_, 1);
        this._render.removeParticle(_loc1_);
        this.cacheParticle(_loc1_);
        _loc4_--;
      }
      else {
        _loc1_.update(_loc2_);
      }
      _loc4_++;
    }
    this._render.renderParticles(this.particles);
  }

  cacheParticle(param1: Particle): void {
    param1.initialize();
    var _loc2_: string = param1.info.name;
    var _loc3_: any[] = this.spareParticles.get(_loc2_);
    if (_loc3_ == null) {
      this.spareParticles.set(_loc2_, _loc3_ = new Array());
    }
    if (_loc3_.length < 15) {
      _loc3_.push(param1);
    }
  }

  reset(): void {
    this.particles = [];
    this.spareParticles = new Dictionary();
    this._emitters = new Dictionary();
    this._render.reset();
  }

  createParticle(param1: ParticleInfo): Particle {
    if (this.spareParticles.get(param1.name) && this.spareParticles.get(param1.name).length > 0) {
      return this.spareParticles.get(param1.name).shift();
    }
    return new Particle(param1);
  }

  dispose(): void {
    this._render.dispose();
  }

}
$class(ParticleEnginee, "par.enginees.ParticleEnginee", {
  fields(this: ParticleEnginee) {
    this._maxCount ??= 0;
    this._root ??= null;
    this._last ??= 0;
    this._emitters ??= null;
    this.spareParticles ??= null;
    this.particles ??= null;
    this._render ??= null;
    this.cachable = true;
  },
  describe: "v:spareParticles:flash.utils::Dictionary;v:particles:__AS3__.vec::Vector.<par.particals::Particle>;v:cachable:Boolean",
});
