// Gerado de `road7th/game/model/Living.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Point } from "@ddt/flash/geom/Point";
import { ActionManager } from "../actions/ActionManager";
import { LivingEvent } from "../../events/LivingEvent";
import type { PlayerInfo } from "../../data/PlayerInfo";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { BaseAction } from "../actions/BaseAction";
import type { Bomb } from "./Bomb";

export class Living extends EventDispatcher {
  declare delay: number;
  declare _livingID: number;
  declare _movieid: string;
  declare playerInfo: PlayerInfo;
  declare focus: boolean;
  declare _isLiving: boolean;
  declare _isAttacking: boolean;
  declare _pos: Point;
  declare _actionManager: ActionManager;
  declare _maxBlood: number;
  declare _team: number;
  declare isWin: boolean;
  declare _blood: number;
  declare _maxEnergy: number;
  declare _energy: number;
  declare _direction: number;
  declare name: string;
  declare _isHidden: boolean;
  declare _shooting: boolean;
  declare _isShootPrepared: boolean;
  declare currentBomb: number;
  declare _angle: number;
  declare shot: BitmapData;

  static readonly BORN_ACTION: string = "born";
  static readonly DIE_ACTION: string = "die";
  static readonly STAND_ACTION: string = "stand";

  constructor(id: number, team: number, maxBlood: number, movieid: string = null) {
    id |= 0; team |= 0; maxBlood |= 0;
    var $pre__livingID: number = 0;
    $pre__livingID = id;
    var $pre__team: number = 0;
    $pre__team = team;
    var $pre__movieid: string = null;
    $pre__movieid = movieid;
    super(...$pre(new.target, { "_livingID": $pre__livingID, "_team": $pre__team, "_movieid": $pre__movieid }, []) as []);
    $init(this);
    this._blood = this._maxBlood = maxBlood;
  }

  get LivingID(): number {
    return this._livingID;
  }

  get isLiving(): boolean {
    return this._isLiving;
  }

  get maxBlood(): number {
    return this._maxBlood;
  }

  get team(): number {
    return this._team;
  }

  get isSelf(): boolean {
    return false;
  }

  get isAttacking(): boolean {
    return this._isAttacking;
  }

  set isAttacking(val: boolean) {
    if (this._isAttacking != val) {
      this._isAttacking = val;
      this.dispatchEvent(new LivingEvent(LivingEvent.AttackChanged));
    }
  }

  get pos(): Point {
    return this._pos;
  }

  set pos(val: Point) {
    if (this._pos.x != val.x || this._pos.y != val.y) {
      this._pos = val;
      this.dispatchEvent(new LivingEvent(LivingEvent.PosChanged));
    }
  }

  moveTo(type: number, target: Point, dir: number, isLiving: boolean, action: string = "", speed: number = 3, endAction: string = "", endFunc: Function = null): void {
    type = +type; dir = +dir; speed |= 0;
    if (target.x > this._pos.x) {
      this.direction = 1;
    }
    else {
      this.direction = -1;
    }
    this.dispatchEvent(new LivingEvent(LivingEvent.MoveTo, 0, 0, type, target, dir, isLiving, action, speed, endAction, endFunc));
  }

  get actionMovieName(): string {
    return "game.living.Living" + this._movieid;
  }

  get blood(): number {
    return this._blood;
  }

  set blood(val: number) {
    val |= 0;
    if (this._blood == val) {
      return;
    }
    this._blood = val;
    if (this._blood < 0) {
      this._blood = 1;
    }
    this.dispatchEvent(new LivingEvent(LivingEvent.BloodChanged));
  }

  get maxEnergy(): number {
    return this._maxEnergy;
  }

  set maxEnergy(val: number) {
    val |= 0;
    if (this._maxEnergy == val) {
      return;
    }
    this._maxEnergy = val;
    this.dispatchEvent(new LivingEvent(LivingEvent.EnergyChanged));
  }

  get energy(): number {
    return this._energy;
  }

  set energy(val: number) {
    val |= 0;
    if (this._energy == val) {
      return;
    }
    this._energy = val;
    this.dispatchEvent(new LivingEvent(LivingEvent.EnergyChanged));
  }

  get direction(): number {
    return this._direction;
  }

  set direction(val: number) {
    val |= 0;
    if (this._direction == val) {
      return;
    }
    this._direction = val;
    this.dispatchEvent(new LivingEvent(LivingEvent.DirectionChanged));
  }

  act(action: BaseAction): void {
    this._actionManager.act(action);
  }

  update(): void {
    if (this._actionManager != null) {
      this._actionManager.execute();
    }
  }

  get isHidden(): boolean {
    return this._isHidden;
  }

  set isHidden(value: boolean) {
    if (value == this._isHidden) {
      return;
    }
    this._isHidden = value;
    this.dispatchEvent(new LivingEvent(LivingEvent.HiddenChanged));
  }

  get shooting(): boolean {
    return this._shooting;
  }

  set shooting(val: boolean) {
    if (this._shooting == val) {
      return;
    }
    this._shooting = val;
    this.dispatchEvent(new LivingEvent(LivingEvent.ShootingChanged));
  }

  get isShootPrepared(): boolean {
    return this._isShootPrepared;
  }

  set isShootPrepared(val: boolean) {
    if (this._isShootPrepared == val) {
      return;
    }
    this._isShootPrepared = val;
    this.dispatchEvent(new LivingEvent(LivingEvent.ShootPreparedChanged));
  }

  shoot(list: Bomb[]): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.Shoot, 0, 0, list));
  }

  die(): void {
  }

  playMovie(type: string, fun: Function = null, args: any[] = null): void {
    this.dispatchEvent(new LivingEvent(LivingEvent.PLAY_MOVIE, 0, 0, type, fun, args));
  }

  get angle(): number {
    return this._direction > 0 ? int(-this._angle) : int(this._angle - 180);
  }

  set angle(val: number) {
    val |= 0;
    if (this._angle == val) {
      return;
    }
    this._angle = val;
    this.dispatchEvent(new LivingEvent(LivingEvent.AngleChanged));
  }

  doDefaultAction(): void {
    this.playMovie(Living.STAND_ACTION);
  }

}
$class(Living, "road7th.game.model.Living", {
  fields(this: Living) {
    this.delay = -1;
    this._livingID ??= 0;
    this._movieid ??= null;
    this.playerInfo ??= null;
    this.focus = true;
    this._isLiving = true;
    this._isAttacking = false;
    this._pos = new Point();
    this._actionManager = new ActionManager();
    this._maxBlood ??= 0;
    this._team ??= 0;
    this.isWin = false;
    this._blood = 1000;
    this._maxEnergy = 1000;
    this._energy = this._maxEnergy;
    this._direction = 1;
    this.name ??= null;
    this._isHidden ??= false;
    this._shooting ??= false;
    this._isShootPrepared ??= false;
    this.currentBomb = 121;
    this._angle = 20;
    this.shot ??= null;
  },
  describe: "v:playerInfo:road7th.data::PlayerInfo;v:focus:Boolean;v:isWin:Boolean;v:name:String;v:currentBomb:int;v:shot:flash.display::BitmapData;a:LivingID:int:readonly;a:isLiving:Boolean:readonly;a:maxBlood:int:readonly;a:team:int:readonly;a:isSelf:Boolean:readonly;a:isAttacking:Boolean:readwrite;a:pos:flash.geom::Point:readwrite;a:actionMovieName:String:readonly;a:blood:int:readwrite;a:maxEnergy:int:readwrite;a:energy:int:readwrite;a:direction:int:readwrite;a:isHidden:Boolean:readwrite;a:shooting:Boolean:readwrite;a:isShootPrepared:Boolean:readwrite;a:angle:int:readwrite",
});
