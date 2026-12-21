// Gerado de `game/animations/SpellSkillAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { IAnimate } from "./IAnimate";
import { Point } from "@ddt/flash/geom/Point";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ScaleEffect } from "./ScaleEffect";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { AnimationLevel } from "./AnimationLevel";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { interpolateNumber } from "../../road7th/math/interpolateNumber";
import { Event } from "@ddt/flash/events/Event";
import type { GamePlayer } from "../objects/GamePlayer";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GameViewBase } from "../view/GameViewBase";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { MapView } from "../view/map/MapView";
import type { AnimationSet } from "./AnimationSet";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class SpellSkillAnimation extends EventDispatcher {
  declare _begin: Point;
  declare _end: Point;
  declare _scale: number;
  declare _life: number;
  declare _backlist: any[];
  declare _finished: boolean;
  declare _player: GamePlayer;
  declare _characterCopy: Bitmap;
  declare _gameView: GameViewBase;
  declare _skill: Sprite;
  declare _skillAsset: MovieClip;
  declare _effect: ScaleEffect;
  declare _skillType: number;
  declare map: MapView;

  constructor(param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: GamePlayer, param8: GameViewBase) {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    super();
    $init(this);
    this._scale = 1.5;
    var _loc9_: number = -param5 * this._scale + param3;
    var _loc10_: number = -param6 * this._scale + param4;
    var _loc11_: Matrix = new Matrix(this._scale, 0, 0, this._scale);
    this._end = new Point(param1, param2);
    this._end = _loc11_.transformPoint(this._end);
    this._end.x = param3 / 2 - this._end.x;
    this._end.y = param4 / 4 * 3 - this._end.y;
    this._end.x = this._end.x > 0 ? Number(Number(0)) : (this._end.x < _loc9_ ? Number(Number(_loc9_)) : Number(Number(this._end.x)));
    this._end.y = this._end.y > 0 ? Number(Number(0)) : (this._end.y < _loc10_ ? Number(Number(_loc10_)) : Number(Number(this._end.y)));
    this._player = param7;
    this._gameView = param8;
    this._life = 0;
    this._backlist = new Array();
    this._finished = false;
    this._skillType = int(Math.ceil(Math.random() * 4));
  }

  get level(): number {
    return AnimationLevel.HIGHT;
  }

  canAct(): boolean {
    return !this._finished;
  }

  prepare(param1: AnimationSet): void {
  }

  canReplace(param1: IAnimate): boolean {
    return false;
  }

  cancel(): void {
    if (this._skill && this._skill.parent) {
      this._skill.parent.removeChild(this._skill);
    }
    if (this._skillAsset && this._skillAsset.parent) {
      this._skillAsset.parent.removeChild(this._skillAsset);
    }
    if (this._effect) {
      this._effect.dispose();
    }
    if (this.map) {
      this.map.restoreStageTopLiving();
      while (this._backlist.length > 0) {
        this.map.setMatrx(this._backlist.pop());
      }
      if (this.map.ground) {
        this.map.ground.alpha = 1;
      }
      if (this.map.stone) {
        this.map.stone.alpha = 1;
      }
      if (this.map.sky) {
        this.map.sky.alpha = 1;
      }
      this.map.showPhysical();
    }
    this.map = null;
    this._player = null;
    this._gameView = null;
    this._skill = null;
    this._skillAsset = null;
    this._effect = null;
  }

  update(param1: MapView): boolean {
    var a: number = NaN;
    var tp: Point = null;
    var s: number = NaN;
    var m: Matrix = null;
    var bmd: BitmapData = null;
    var movie: MapView = param1;
    try {
      this.map = movie;
      ++this._life;
      if (this._skill && this._effect) {
        this._skill.addChild(this._effect);
      }
      if (this._life == 1) {
        this._skillAsset = (ClassUtils.CreatInstance("asset.game.RadialAsset") as MovieClip);
        this.map.sky.alpha = 1 - this._life / 20;
        this.map.hidePhysical(this._player);
        this._gameView.addChildAt(this._skillAsset, 1);
        this.map.bringToStageTop(this._player);
      }
      else if (this._life < 6) {
        if (this._backlist.length == 0) {
          this._begin = new Point(this.map.x, this.map.y);
          this._backlist.push(this.map.transform.matrix.clone());
        }
        this.map.sky.alpha = 1 - this._life / 15;
        tp = Point.interpolate(this._end, this._begin, (this._life - 1) / 5);
        s = interpolateNumber(0, 1, 1, this._scale, (this._life - 1) / 5);
        m = new Matrix();
        m.scale(s, s);
        m.translate(tp.x, tp.y);
        this.map.setMatrx(m);
        this._backlist.push(m);
      }
      else if (this._life < 15) {
        this.map.sky.alpha = 1 - this._life / 15;
      }
      else if (this._life == 15) {
        this.map.sky.alpha = 1 - this._life / 15;
        if (this._skillAsset && this._skillAsset.parent) {
          this._skillAsset.parent.removeChild(this._skillAsset);
        }
        this._skill = this.createSkillCartoon(this._skillType);
        this._skill.mouseChildren = this._skill.mouseEnabled = false;
        bmd = Math.random() > 0.3 ? this._player.character.charaterWithoutWeapon : this._player.character.winCharater;
        this._effect = new ScaleEffect(this._skillType, bmd);
        this._skill.addChild(this._effect);
        this._skill.scaleX = this._player.player.direction;
        this._skill.x = this._player.player.direction > 0 ? Number(Number(0)) : Number(Number(1000));
        this._gameView.addChildAt(this._skill, 1);
      }
      else if (this._life == 52) {
        this.map.showPhysical();
      }
      else if (this._life > 47) {
        if (this._backlist.length > 0) {
          this.map.setMatrx(this._backlist.pop());
          this.map.sky.alpha = (this._life - 47) / 5;
        }
        else {
          this.cancel();
          this._finished = true;
          this.dispatchEvent(new Event(Event.COMPLETE));
        }
      }
    } catch (e: any) {
      this.cancel();
    }
    return true;
  }

  createSkillCartoon(param1: number): Sprite {
    param1 |= 0;
    var _loc2_: string = "";
    if (param1 == 2) {
      _loc2_ = "asset.game.specialSkillA" + Math.ceil(Math.random() * 4);
    }
    else {
      _loc2_ = "asset.game.specialSkillB" + Math.ceil(Math.random() * 4);
    }
    return (ClassUtils.CreatInstance(_loc2_) as MovieClip);
  }

  get finish(): boolean {
    return this._finished;
  }

}
$class(SpellSkillAnimation, "game.animations.SpellSkillAnimation", {
  implements: [IAnimate],
  fields(this: SpellSkillAnimation) {
    this._begin ??= null;
    this._end ??= null;
    this._scale ??= NaN;
    this._life ??= 0;
    this._backlist ??= null;
    this._finished ??= false;
    this._player ??= null;
    this._characterCopy ??= null;
    this._gameView ??= null;
    this._skill ??= null;
    this._skillAsset ??= null;
    this._effect ??= null;
    this._skillType ??= 0;
    this.map ??= null;
  },
  describe: "a:level:int:readonly;a:finish:Boolean:readonly",
});
