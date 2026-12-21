// Gerado de `littleGame/model/LittleLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $is, $pre } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Point } from "@ddt/flash/geom/Point";
import { LittleActionManager } from "../actions/LittleActionManager";
import { LittleLivingEvent } from "../events/LittleLivingEvent";
import { LittleLivingMoveAction } from "../actions/LittleLivingMoveAction";
import { DirectionType } from "../data/DirectionType";
import { Node } from "../data/Node";
import type { LittleAction } from "../actions/LittleAction";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class LittleLiving extends EventDispatcher {
  declare bornLife: number;
  declare dieLife: number;
  declare dieing: boolean;
  declare borning: boolean;
  declare speed: number;
  declare collideable: boolean;
  declare name: string;
  declare size: number;
  declare MotionState: number;
  declare inGame: boolean;
  declare dx: number;
  declare dy: number;
  declare lock: boolean;
  declare _id: number;
  declare _modelID: string;
  declare gridIdx: number;
  declare _pos: Point;
  declare _path: any[];
  declare _type: number;
  declare _inhaled$LittleLiving: boolean;
  declare _onProcess: boolean;
  declare _idx: number;
  declare _direction: string;
  declare _actionMgr: LittleActionManager;
  declare _currentAction: any;
  declare servPath: any[];

  static count: number = 0;

  constructor(id: number, x: number, y: number, type: number, modelID: string = null) {
    id |= 0; x |= 0; y |= 0; type |= 0;
    var $pre__id: number = 0;
    $pre__id = id;
    var $pre__modelID: string = null;
    $pre__modelID = modelID;
    var $pre__type: number = 0;
    $pre__type = type;
    super(...$pre(new.target, { "_id": $pre__id, "_modelID": $pre__modelID, "_type": $pre__type }, []) as []);
    $init(this);
    this._pos = new Point(x, y);
  }

  get id(): number {
    return this._id;
  }

  get type(): number {
    return this._type;
  }

  dispose(): void {
    this._actionMgr = null;
  }

  update(): void {
    this._actionMgr.execute();
  }

  act(action: LittleAction): void {
    this._actionMgr.act(action);
  }

  get currentAction(): any {
    return this._currentAction;
  }

  doAction(action: any): void {
    if (this._currentAction != action) {
      this._currentAction = action;
      this.dispatchEvent(new LittleLivingEvent(LittleLivingEvent.DoAction, action));
    }
  }

  stand(): void {
    var action: LittleAction = null;
    for (action of $each(this._actionMgr._queue)) {
      if ($is(action, LittleLivingMoveAction)) {
        (action as LittleLivingMoveAction).cancel();
      }
    }
  }

  get pos(): Point {
    return this._pos;
  }

  set pos(val: Point) {
    var old: Point = this._pos;
    this._pos = val;
    this.dispatchEvent(new LittleLivingEvent(LittleLivingEvent.PosChenged, old));
  }

  get isPlayer(): boolean {
    return false;
  }

  get isSelf(): boolean {
    return false;
  }

  set direction(val: string) {
    if (this._direction != val) {
      this._direction = val;
      this.dispatchEvent(new LittleLivingEvent(LittleLivingEvent.DirectionChanged));
    }
  }

  get direction(): string {
    return this._direction;
  }

  get isBack(): boolean {
    return this._direction == DirectionType.RIGHT_UP || this._direction == DirectionType.LEFT_UP;
  }

  get isLeft(): boolean {
    return this._direction == DirectionType.LEFT_DOWN || this._direction == DirectionType.LEFT_UP;
  }

  setNextDirection(next: Point): void {
    if (next.x > this.pos.x && next.y >= this.pos.y) {
      this.direction = DirectionType.RIGHT_DOWN;
      this.doAction("walk");
    }
    else if (next.x > this.pos.x && next.y < this.pos.y) {
      this.direction = DirectionType.RIGHT_UP;
      this.doAction("backWalk");
    }
    else if (next.x < this.pos.x && next.y >= this.pos.y) {
      this.direction = DirectionType.LEFT_DOWN;
      this.doAction("walk");
    }
    else if (next.x < this.pos.x && next.y < this.pos.y) {
      this.direction = DirectionType.LEFT_UP;
      this.doAction("backWalk");
    }
    else if (next.y > this.pos.y) {
      this.doAction("walk");
    }
    else if (next.y < this.pos.y) {
      this.doAction("backWalk");
    }
    else if (this.isBack) {
      this.doAction("backWalk");
    }
    else {
      this.doAction("walk");
    }
  }

  toString(): string {
    return "LittleLiving_" + this._id;
  }

  readServPaht(pkg: PackageIn): void {
    this.servPath = [];
    var count: number = pkg.readInt();
    for (var i: number = 0; i < count; i++) {
      this.servPath.push(new Node(pkg.readInt(), pkg.readInt()));
    }
  }

}
$class(LittleLiving, "littleGame.model.LittleLiving", {
  fields(this: LittleLiving) {
    this.bornLife ??= 0;
    this.dieLife ??= 0;
    this.dieing = false;
    this.borning = false;
    this.speed = 10;
    this.collideable = false;
    this.name ??= null;
    this.size ??= 0;
    this.MotionState = 2;
    this.inGame = false;
    this.dx ??= 0;
    this.dy ??= 0;
    this.lock ??= false;
    this._id ??= 0;
    this._modelID ??= null;
    this.gridIdx ??= 0;
    this._pos ??= null;
    this._path ??= null;
    this._type ??= 0;
    this._inhaled$LittleLiving = false;
    this._onProcess = false;
    this._idx = 0;
    this._direction = "leftDown";
    this._actionMgr ??= null;
    this._currentAction ??= undefined;
    this.servPath ??= null;
    this._pos = new Point(400, 400);
    this._actionMgr = new LittleActionManager();
  },
  describe: "v:bornLife:int;v:dieLife:int;v:dieing:Boolean;v:borning:Boolean;v:speed:int;v:collideable:Boolean;v:name:String;v:size:int;v:MotionState:int;v:inGame:Boolean;v:dx:int;v:dy:int;v:lock:Boolean;v:servPath:Array;a:id:int:readonly;a:type:int:readonly;a:currentAction:*:readonly;a:pos:flash.geom::Point:readwrite;a:isPlayer:Boolean:readonly;a:isSelf:Boolean:readonly;a:direction:String:readwrite;a:isBack:Boolean:readonly;a:isLeft:Boolean:readonly",
});
