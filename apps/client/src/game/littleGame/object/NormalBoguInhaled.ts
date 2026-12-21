// Gerado de `littleGame/object/NormalBoguInhaled.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ILittleObject } from "../interfaces/ILittleObject";
import { LittleSelf } from "../model/LittleSelf";
import { Timer } from "@ddt/flash/utils/Timer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { MarkShape } from "../view/MarkShape";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { LittleObjectType } from "../data/LittleObjectType";
import { LittleGameManager } from "../LittleGameManager";
import { Point } from "@ddt/flash/geom/Point";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { TweenLite } from "../../com/greensock/TweenLite";
import { Bounce } from "../../com/greensock/easing/Bounce";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LittleLivingDieAction } from "../actions/LittleLivingDieAction";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Scenario } from "../model/Scenario";
import type { LittleLiving } from "../model/LittleLiving";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { GameLittleLiving } from "../view/GameLittleLiving";
import type { GameScene } from "../view/GameScene";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class NormalBoguInhaled extends Sprite {
  declare _id: number;
  declare _giveup: MovieClip;
  declare _giveupAni: MovieClip;
  declare _scene: Scenario;
  declare _target: LittleLiving;
  declare _self: LittleSelf;
  declare _totalClick: number;
  declare _totalScore: number;
  declare _clickScore: number;
  declare _clickCount: number;
  declare _time: number;
  declare _score: number;
  declare _timer: Timer;
  declare _inhaleAsset: MovieClip;
  declare _gameLivings: Dictionary;
  declare _markBar: MarkShape;
  declare _running: boolean;
  declare _removed: boolean;
  declare _mouseNote: DisplayObject;
  declare now$NormalBoguInhaled: Date;
  declare _startTime$NormalBoguInhaled: number;

  static NoteCount: number = 0;
  static readonly MaxNoteCount: number = 3;
  static littleObjectCount: number = 0;

  constructor() {
    super();
    $init(this);
    this._id = NormalBoguInhaled.littleObjectCount++;
    this.mouseChildren = false;
  }

  get id(): number {
    return this._id;
  }

  get type(): string {
    return LittleObjectType.NormalBoguInhaled;
  }

  toString(): string {
    return "[NormalBoguInhaled:(" + ")]";
  }

  initialize(scene: Scenario, pkg: PackageIn): void {
    var livingID: number = 0;
    var gameLiving: GameLittleLiving = null;
    this._scene = scene;
    this._id = pkg.readInt();
    this._self = $as(this._scene.findLiving(pkg.readInt()), LittleSelf);
    this._target = this._scene.findLiving(pkg.readInt());
    this._totalClick = pkg.readInt();
    this._totalScore = pkg.readInt();
    this._clickScore = pkg.readInt();
    this._time = pkg.readInt();
    var livingCount: number = pkg.readInt();
    var gameScene: GameScene = LittleGameManager.Instance.gameScene;
    this._gameLivings = new Dictionary();
    this._gameLivings.set(this._target.id, gameScene.findGameLiving(this._target.id));
    for (var i: number = 0; i < livingCount; i++) {
      livingID = pkg.readInt();
      gameLiving = gameScene.findGameLiving(livingID);
      if (gameLiving) {
        this._gameLivings.set(livingID, gameLiving);
      }
    }
    this.drawInhaleAsset();
    this.execute();
  }

  drawInhaleAsset(): void {
  }

  lockLivings(): void {
    var sortList: any[] = null;
    var gameLiving: GameLittleLiving = null;
    sortList = null;
    gameLiving = null;
    var key: any = null;
    var i: number = 0;
    var pos: Point = null;
    sortList = new Array();
    for (key of $keys(this._gameLivings)) {
      gameLiving = this._gameLivings.get(key);
      if (gameLiving && gameLiving.parent && gameLiving.inGame) {
        gameLiving.lock = true;
        pos = gameLiving.parent.localToGlobal(new Point(gameLiving.living.dx * gameLiving.living.speed, gameLiving.living.dy * gameLiving.living.speed));
        pos = this.globalToLocal(pos);
        gameLiving.x = pos.x;
        gameLiving.y = pos.y;
        sortList.push(gameLiving);
      }
    }
    sortList.sortOn("y", Array.NUMERIC);
    for (i = sortList.length; i > 0; i--) {
      this.addChildAt(sortList[i - 1], 0);
    }
  }

  releaseLivings(): void {
    var sortList: any[] = null;
    var gameLiving: GameLittleLiving = null;
    var key: any = null;
    var gameScene: GameScene = null;
    var i: number = 0;
    sortList = new Array();
    for (key of $keys(this._gameLivings)) {
      gameLiving = this._gameLivings.get(key);
      if (gameLiving) {
        gameLiving.setInhaled(false);
      }
      if (gameLiving.inGame) {
        gameLiving.lock = false;
        gameLiving.living.stand();
        gameLiving.living.doAction("stand");
        gameLiving.x = gameLiving.living.pos.x * gameLiving.living.speed;
        gameLiving.y = gameLiving.living.pos.y * gameLiving.living.speed;
        sortList.push(gameLiving);
      }
    }
    sortList.sortOn("y", Array.NUMERIC);
    gameScene = LittleGameManager.Instance.gameScene;
    for (i = 0; i < sortList.length; i++) {
      gameScene.addToLayer($as(sortList[i], DisplayObject), LittleGameManager.GameBackLayer);
    }
  }

  drawBackground(): void {
    var g: Graphics = this.graphics;
    g.beginFill(0, 0);
    g.drawRect(0, 0, StageReferance.stageWidth, StageReferance.stageHeight);
    g.endFill();
  }

  drawMark(): void {
    this._markBar = new MarkShape(this._time);
    this._markBar.y = 450;
    this._markBar.x = StageReferance.stageWidth;
    this._markBar.alpha = 0;
    TweenLite.to(this._markBar, 0.3, { "alpha": 1, "x": StageReferance.stageWidth - this._markBar.width - 20, "ease": $m(Bounce, "easeOut") });
    this.addChild(this._markBar);
  }

  invoke(pkg: PackageIn): void {
  }

  execute(): void {
    this.drawBackground();
    this._scene.selfInhaled = true;
    LittleGameManager.Instance.mainStage.addChild(this);
    ChatManager.Instance.focusFuncEnabled = false;
    this.addEvent();
    if (NormalBoguInhaled.NoteCount < NormalBoguInhaled.MaxNoteCount) {
      this._mouseNote = ComponentFactory.Instance.creat("LittleMouseNote");
      this.addChild(this._mouseNote);
      ++NormalBoguInhaled.NoteCount;
    }
  }

  __mark(event: TimerEvent): void {
    if (this._markBar) {
      this._markBar.setTime(this._time - this._timer.currentCount);
    }
  }

  __markComplete(event: TimerEvent): void {
    var timer: Timer = $as(event.currentTarget, Timer);
    timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__markComplete"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this.complete();
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  __click(event: MouseEvent): void {
    var _now: Date = new Date();
    var _CheckTime: number = _now.time;
    var milis: number = _CheckTime - this._startTime$NormalBoguInhaled;
    if (milis < 60) {
      _now = new Date();
      this._startTime$NormalBoguInhaled = _now.time;
    }
    else {
      _now = new Date();
      this._startTime$NormalBoguInhaled = _now.time;
      ++this._clickCount;
      if (this._clickCount >= this._totalClick) {
        this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
        this._score = int(this._totalScore * this._clickCount / this._totalClick);
        if (this._timer) {
          this._timer.stop();
          this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__markComplete"));
          this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__mark"));
        }
        this.complete();
      }
    }
  }

  complete(): void {
    LittleGameManager.Instance.sendScore(this._score, this._target.id);
    if (this._self) {
      this._self.doAction("stand");
      this._self.MotionState = 2;
      if (this._score > 0) {
        this._self.getScore(this._score);
      }
    }
    this._running = false;
    this._scene.removeObject(this);
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  dispose(): void {
    var key: any = null;
    this._removed = true;
    if (this._running) {
      return;
    }
    this.removeEvent();
    ChatManager.Instance.focusFuncEnabled = true;
    ObjectUtils.disposeObject(this._mouseNote);
    this._mouseNote = null;
    ObjectUtils.disposeObject(this._markBar);
    this._markBar = null;
    ObjectUtils.disposeObject(this._inhaleAsset);
    this._inhaleAsset = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._target) {
      this._target.act(new LittleLivingDieAction(this._scene, this._target));
    }
    this._target = this._self = null;
    for (key of $keys(this._gameLivings)) {
      this._gameLivings.delete(key);
    }
    this._gameLivings = null;
  }

}
$class(NormalBoguInhaled, "littleGame.object.NormalBoguInhaled", {
  implements: [ILittleObject],
  fields(this: NormalBoguInhaled) {
    this._id ??= 0;
    this._giveup ??= null;
    this._giveupAni ??= null;
    this._scene ??= null;
    this._target ??= null;
    this._self ??= null;
    this._totalClick = 20;
    this._totalScore = 1000;
    this._clickScore ??= 0;
    this._clickCount = 0;
    this._time ??= 0;
    this._score ??= 0;
    this._timer ??= null;
    this._inhaleAsset ??= null;
    this._gameLivings ??= null;
    this._markBar ??= null;
    this._running = true;
    this._removed = false;
    this._mouseNote ??= null;
    this.now$NormalBoguInhaled = new Date();
    this._startTime$NormalBoguInhaled = this.now$NormalBoguInhaled.time;
  },
  describe: "a:id:int:readonly;a:type:String:readonly",
});
