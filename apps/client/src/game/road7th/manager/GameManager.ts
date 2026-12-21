// Gerado de `road7th/manager/GameManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { GameInfo } from "../game/model/GameInfo";
import { BloodNumberCreater } from "../game/view/blood/BloodNumberCreater";
import { Living } from "../game/model/Living";
import { Bomb } from "../game/model/Bomb";
import { BallInfoFactory } from "../data/BallInfoFactory";
import { Point } from "@ddt/flash/geom/Point";
import { BombAction } from "../game/actions/BombAction";
import { BallInfo } from "../game/model/BallInfo";
import { MapInfo } from "../game/model/MapInfo";
import { LocalPlayer } from "../game/model/LocalPlayer";
import { Trainer } from "../Trainer";
import { KeyManager } from "./KeyManager";
import { SelfMarkManager } from "../game/view/countDown/SelfMarkManager";
import { GameEvent } from "../events/GameEvent";
import { StepManager } from "./StepManager";
import { BoguAI } from "../game/actions/BoguAI";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Box } from "../game/model/Box";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class GameManager extends EventDispatcher {
  declare _current: GameInfo;
  declare _numCreater: BloodNumberCreater;
  declare _equipPool: any;

  static _ins: GameManager = null;
  static PhyCount: number = 0;
  static MOVE_SPEED: number = 2;
  static readonly LivingDefaultSpeed: number = 10;
  static readonly npcStepY: number = 1.5;
  static readonly npcStepX: number = 1;
  static FALL_SPEED: number = 12;

  constructor() {
    super();
    $init(this);
  }

  static createBombInfos(living: Living, force: number): Bomb[] {
    force |= 0;
    var angle: number = living.angle;
    var bombs: Bomb[] = [];
    bombs.push(GameManager.createBombInfo(living, force));
    return bombs;
  }

  static createBombInfo(living: Living, force: number): Bomb {
    force = +force;
    var bombInfo: Bomb = new Bomb();
    bombInfo.Id = GameManager.PhyCount++;
    bombInfo.Template = BallInfoFactory.createBallInfo(living.currentBomb);
    bombInfo.Template.Shake = true;
    bombInfo.attack = 120;
    var pt: Point = GameManager.calculateVelocity(force, living.angle);
    bombInfo.VX = int(pt.x);
    bombInfo.VY = int(pt.y);
    var bombAction: BombAction = new BombAction(100, 2, 200, 200, 300, 300);
    bombInfo.Actions.push(bombAction);
    return bombInfo;
  }

  static calculateVelocity(force: number, angle: number): Point {
    force = +force; angle |= 0;
    var pt: Point = new Point();
    pt.x = force * Math.cos(Number(angle) / 180 * Math.PI);
    pt.y = force * Math.sin(Number(angle) / 180 * Math.PI);
    return pt;
  }

  static get Instance(): GameManager {
    if (GameManager._ins == null) {
      GameManager._ins = new GameManager();
    }
    return GameManager._ins;
  }

  static creatWeapon(): void {
  }

  static creatBall(): BallInfo {
    var ball: BallInfo = new BallInfo();
    ball.ID = 121;
    ball.craterID = 121;
    ball.blastOutID = 121;
    ball.ShootSound = "029";
    ball.BombSound = "089";
    return ball;
  }

  createGame(): GameInfo {
    var map: MapInfo = new MapInfo();
    map.id = 2010;
    map.npcs = ["001"];
    map.music = "1006";
    var self: LocalPlayer = new LocalPlayer(GameManager.PhyCount++, 1, 502);
    self.playerInfo = Trainer.self;
    self.name = Trainer.self.nickname;
    self.pos = new Point(820, 588);
    self.hat = Trainer.self.sex == "female" ? 13 : int(51);
    self.weaponName = "dart";
    var game: GameInfo = new GameInfo(self, map);
    this._current = game;
    return game;
  }

  addLiving(str: string, p: Point): void {
    var living: Living = new Living(GameManager.PhyCount++, 2, 100, "001");
    living.name = str;
    living.pos = p;
    this._current.addLiving(living);
  }

  addBox(box: Box): void {
    this._current.addBox(box);
  }

  get Current(): GameInfo {
    return this._current;
  }

  shoot(living: Living, force: number): void {
    force |= 0;
    var bombs: any = null;
    if (!living.shooting) {
      KeyManager.Instance.lockAllKey();
      SelfMarkManager.instance.dispose();
      bombs = GameManager.createBombInfos(living, force);
      living.shoot(bombs);
    }
  }

  bomb(bomb: Bomb): void {
    var living: any = null;
    for (living of $each(this._current.livings)) {
      if (living.team == 2 && Math.abs(living.pos.x - bomb.X) < 150) {
        this.dispatchEvent(new GameEvent(GameEvent.HitLiving, 0, 0, bomb, living));
      }
      else if (Math.abs(living.pos.x - bomb.X) < 100 && living.blood != 1) {
        living.blood -= bomb.attack;
        this.dispatchEvent(new GameEvent(GameEvent.HitSelf, 0, 0, bomb, living));
      }
    }
  }

  pick(name: string, living: Living): void {
    var self: any = null;
    this._current.removeBox(name);
    if (living.isSelf) {
      self = $as(living, LocalPlayer);
      self.dress(this._equipPool[name], name);
    }
  }

  nextTurn(): void {
    var next: any = null;
    var living: any = null;
    for (living of $each(this._current.livings)) {
      if (next == null) {
        next = living;
      }
      else if (living.delay < next.delay) {
        next = living;
      }
    }
    if (!next.isSelf) {
      StepManager.Instance.localLock = true;
      KeyManager.Instance.openUnlockKey();
      KeyManager.Instance.lockKeyNum(KeyManager.VK_SPACE);
      new BoguAI(next, new Point(next.pos.x + 50, next.pos.y));
    }
    else {
      next.energy = next.maxEnergy;
      StepManager.Instance.localLock = false;
      KeyManager.Instance.openUnlockKey();
      KeyManager.Instance.openKeyNum(KeyManager.VK_SPACE);
      SelfMarkManager.instance.show();
    }
    this.turnTo(next);
  }

  turnTo(living: Living): void {
    if (this._current.currentLiving != null) {
      this._current.currentLiving.isAttacking = false;
      this._current.currentLiving.delay = 0;
    }
    this._current.currentLiving = living;
    this._current.currentLiving.delay += 10;
    this._current.currentLiving.isAttacking = true;
  }

  storeEquip(type: string, bitmap: BitmapData): void {
    if (this._equipPool.hasOwnProperty(type)) {
      ObjectUtils.disposeObject(this._equipPool[type]);
    }
    $dset(this._equipPool, type, bitmap);
  }

  update(): void {
  }

  prepare(): void {
  }

  get numCreater(): BloodNumberCreater {
    var _loc1_: any = this._numCreater || new BloodNumberCreater();
    this._numCreater = this._numCreater || new BloodNumberCreater();
    return _loc1_;
  }

}
$class(GameManager, "road7th.manager.GameManager", {
  fields(this: GameManager) {
    this._current ??= null;
    this._numCreater ??= null;
    this._equipPool = new Object();
  },
  describe: "a:Current:road7th.game.model::GameInfo:readonly;a:numCreater:road7th.game.view.blood::BloodNumberCreater:readonly",
});
