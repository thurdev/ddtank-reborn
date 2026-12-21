// Gerado de `littleGame/model/Scenario.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $keys } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { IProcessObject } from "../../ddt/interfaces/IProcessObject";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { LittleSelf } from "./LittleSelf";
import { Clock } from "../clock/Clock";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { ScoreShape } from "../view/ScoreShape";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ILittleObject } from "../interfaces/ILittleObject";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LittleLiving } from "./LittleLiving";
import { LittleGameEvent } from "../events/LittleGameEvent";
import { ProcessManager } from "../../ddt/manager/ProcessManager";
import type { Grid } from "../data/Grid";
import type { LittleGameLoader } from "../LittleGameLoader";
import type { TimerEvent } from "@ddt/flash/events/TimerEvent";
import type { Node } from "../data/Node";
import type { LittleLivingEvent } from "../events/LittleLivingEvent";

export class Scenario extends EventDispatcher {
  declare localStartTime: number;
  declare startTimestamp: number;
  declare grid: Grid;
  declare id: number;
  declare worldID: number;
  declare monsters: string;
  declare objects: string;
  declare _objects: Dictionary;
  declare _livings: Dictionary;
  declare _livingCount: number;
  declare _onProcess: boolean;
  declare _pause: boolean;
  declare _stones: Rectangle[];
  declare _selfPlayer: LittleSelf;
  declare _numDic: Dictionary;
  declare clock: Clock;
  declare delay: number;
  declare bigNum: BitmapData;
  declare normalNum: BitmapData;
  declare markBack: BitmapData;
  declare priceBack: BitmapData;
  declare priceNum: BitmapData;
  declare inhaleNeed: BitmapData;
  declare serverClock: number;
  declare gameLoader: LittleGameLoader;
  declare music: string;
  declare virtualTime: number;
  declare _last: number;
  declare _soundEnabled: boolean;
  declare _selfInhaled: boolean;

  constructor() {
    super();
    $init(this);
  }

  __clock(event: TimerEvent): void {
  }

  drawNum(): void {
    this.inhaleNeed = ClassUtils.CreatInstance("asset.littleGame.InhaleNeed");
    this.priceBack = ClassUtils.CreatInstance("asset.littleGame.price");
    this.priceNum = ClassUtils.CreatInstance("asset.littleGame.numprice");
    this.markBack = ClassUtils.CreatInstance("asset.littleGame.Mark");
    this.bigNum = ClassUtils.CreatInstance("asset.littleGame.num");
    var s: number = ScoreShape.size / this.bigNum.height;
    var mat: Matrix = new Matrix();
    mat.scale(s, s);
    this.normalNum = new BitmapData(this.bigNum.width * s, this.bigNum.height * s, true, 0);
    this.normalNum.draw(this.bigNum, mat, null, null, null, true);
  }

  get stones(): Rectangle[] {
    return this._stones;
  }

  addObject(object: ILittleObject): ILittleObject {
    this._objects.set(object.id, object);
    return object;
  }

  removeObject(object: ILittleObject): ILittleObject {
    if (object == null) {
      return null;
    }
    this._objects.delete(object.id);
    ObjectUtils.disposeObject(object);
    return object;
  }

  addLiving(living: LittleLiving): LittleLiving {
    var node: Node = null;
    if (this._livings.get(living.id) == null) {
      this._livings.set(living.id, living);
      living.inGame = true;
      if (living.isSelf) {
        this.setSelfPlayer($as(living, LittleSelf));
      }
      living.speed = this.grid.cellSize;
      node = this.grid.getNode(living.pos.x, living.pos.y);
      ++this._livingCount;
      if (this.running) {
        this.dispatchEvent(new LittleGameEvent(LittleGameEvent.AddLiving, living));
      }
    }
    return living;
  }

  removeLiving(living: LittleLiving): LittleLiving {
    var node: Node = null;
    if (living && !living.dieing && this._livings.get(living.id) != null) {
      this._livings.delete(living.id);
      living.inGame = false;
      node = this.grid.getNode(living.pos.x, living.pos.y);
      --this._livingCount;
      this.dispatchEvent(new LittleGameEvent(LittleGameEvent.RemoveLiving, living));
    }
    return living;
  }

  get livings(): Dictionary {
    return this._livings;
  }

  findObject(id: number): ILittleObject {
    id |= 0;
    return $as(this._objects.get(id), ILittleObject);
  }

  get littleObjects(): Dictionary {
    return this._objects;
  }

  findLiving(id: number): LittleLiving {
    id |= 0;
    return $as(this._livings.get(id), LittleLiving);
  }

  get running(): boolean {
    return this._onProcess;
  }

  creat(): void {
    this._stones.push(new Rectangle(654, 20, 80, 200));
  }

  setSelfPlayer(self: LittleSelf): void {
    this._selfPlayer = self;
  }

  __selfCollided(event: LittleLivingEvent): void {
  }

  get selfPlayer(): LittleSelf {
    return this._selfPlayer;
  }

  startup(): void {
    ProcessManager.Instance.addObject(this);
  }

  shutdown(): void {
    ProcessManager.Instance.removeObject(this);
  }

  pause(): void {
    this._pause = true;
  }

  resume(): void {
    this._pause = false;
  }

  dispose(): void {
    var key: any = null;
    var key2: any = null;
    var living: LittleLiving = null;
    var object: ILittleObject = null;
    ObjectUtils.disposeObject(this.inhaleNeed);
    this.inhaleNeed = null;
    ObjectUtils.disposeObject(this.priceNum);
    this.priceNum = null;
    ObjectUtils.disposeObject(this.priceBack);
    this.priceBack = null;
    ObjectUtils.disposeObject(this.markBack);
    this.markBack = null;
    ObjectUtils.disposeObject(this.bigNum);
    this.bigNum = null;
    ObjectUtils.disposeObject(this.normalNum);
    this.normalNum = null;
    ObjectUtils.disposeObject(this.grid);
    this.grid = null;
    ProcessManager.Instance.removeObject(this);
    this.gameLoader.unload();
    this.gameLoader.dispose();
    for (key of $keys(this._livings)) {
      living = this._livings.get(key);
      ObjectUtils.disposeObject(living);
      this._livings.delete(key);
    }
    for (key2 of $keys(this._objects)) {
      object = this._objects.get(key2);
      ObjectUtils.disposeObject(object);
      this._objects.delete(key2);
    }
    this._livings = null;
    this._objects = null;
    this._selfPlayer = null;
    this.gameLoader = null;
  }

  get onProcess(): boolean {
    return this._onProcess;
  }

  set onProcess(val: boolean) {
    this._onProcess = val;
  }

  process(rate: number): void {
    rate = +rate;
    var living: LittleLiving = null;
    if (this._pause) {
      return;
    }
    this.dispatchEvent(new LittleGameEvent(LittleGameEvent.Update));
    for (living of $each(this._livings)) {
      living.update();
    }
  }

  get soundEnabled(): boolean {
    return this._soundEnabled;
  }

  set soundEnabled(value: boolean) {
    if (this._soundEnabled == value) {
      return;
    }
    this._soundEnabled = value;
    this.dispatchEvent(new LittleGameEvent(LittleGameEvent.SoundEnabledChanged));
  }

  get selfInhaled(): boolean {
    return this._selfInhaled;
  }

  set selfInhaled(value: boolean) {
    if (this._selfInhaled == value) {
      return;
    }
    this._selfInhaled = value;
    this.dispatchEvent(new LittleGameEvent(LittleGameEvent.SelfInhaleChanged));
  }

}
$class(Scenario, "littleGame.model.Scenario", {
  implements: [IProcessObject],
  fields(this: Scenario) {
    this.localStartTime ??= 0;
    this.startTimestamp ??= 0;
    this.grid ??= null;
    this.id ??= 0;
    this.worldID ??= 0;
    this.monsters ??= null;
    this.objects = "object/other.swf";
    this._objects ??= null;
    this._livings ??= null;
    this._livingCount = 0;
    this._onProcess ??= false;
    this._pause = false;
    this._stones ??= null;
    this._selfPlayer ??= null;
    this._numDic ??= null;
    this.clock ??= null;
    this.delay ??= 0;
    this.bigNum ??= null;
    this.normalNum ??= null;
    this.markBack ??= null;
    this.priceBack ??= null;
    this.priceNum ??= null;
    this.inhaleNeed ??= null;
    this.serverClock ??= 0;
    this.gameLoader ??= null;
    this.music ??= null;
    this.virtualTime = 0;
    this._last = 0;
    this._soundEnabled ??= false;
    this._selfInhaled ??= false;
    this._objects = new Dictionary();
    this._livings = new Dictionary();
    this._stones = [];
    this._numDic = new Dictionary();
    this.clock = new Clock();
  },
  describe: "v:localStartTime:int;v:startTimestamp:int;v:grid:littleGame.data::Grid;v:id:int;v:worldID:int;v:monsters:String;v:objects:String;v:clock:littleGame.clock::Clock;v:delay:int;v:serverClock:int;v:gameLoader:littleGame::LittleGameLoader;v:music:String;v:virtualTime:int;a:stones:__AS3__.vec::Vector.<flash.geom::Rectangle>:readonly;a:livings:flash.utils::Dictionary:readonly;a:littleObjects:flash.utils::Dictionary:readonly;a:running:Boolean:readonly;a:selfPlayer:littleGame.model::LittleSelf:readonly;a:onProcess:Boolean:readwrite;a:soundEnabled:Boolean:readwrite;a:selfInhaled:Boolean:readwrite",
});
