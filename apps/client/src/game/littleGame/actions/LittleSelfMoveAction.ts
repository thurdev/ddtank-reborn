// Gerado de `littleGame/actions/LittleSelfMoveAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $pre } from "@ddt/flash/as3";
import { LittleAction } from "./LittleAction";
import { InhaleAction } from "./InhaleAction";
import { Point } from "@ddt/flash/geom/Point";
import { getTimer } from "@ddt/flash/utils/functions";
import { LittleGameManager } from "../LittleGameManager";
import type { LittleSelf } from "../model/LittleSelf";
import type { Grid } from "../data/Grid";
import type { Scenario } from "../model/Scenario";
import type { Node } from "../data/Node";

export class LittleSelfMoveAction extends LittleAction {
  declare _self: LittleSelf;
  declare _path: any[];
  declare _grid: Grid;
  declare _idx: number;
  declare _elapsed: number;
  declare _last: number;
  declare _startTime: number;
  declare _endTime: number;
  declare _scene: Scenario;
  declare _len: number;
  declare _reset: boolean;

  constructor(self: LittleSelf, path: any[], scene: Scenario, startTime: number, endTime: number, reset: boolean = false) {
    startTime |= 0; endTime |= 0;
    var $pre__scene: Scenario = null;
    $pre__scene = scene;
    var $pre__self: LittleSelf = null;
    var $pre__path: any[] = null;
    $pre__path = path;
    var $pre__startTime: number = 0;
    $pre__startTime = startTime;
    var $pre__endTime: number = 0;
    $pre__endTime = endTime;
    var $pre__reset: boolean = false;
    $pre__reset = reset;
    super(...$pre(new.target, { "_scene": $pre__scene, "_self": $pre__self, "_path": $pre__path, "_startTime": $pre__startTime, "_endTime": $pre__endTime, "_reset": $pre__reset }, []) as []);
    this._living = this._self = self;
  }

  connect(action: LittleAction): boolean {
    var act: LittleSelfMoveAction = null;
    if ($is(action, InhaleAction)) {
      this.cancel();
      return false;
    }
    if ($is(action, LittleSelfMoveAction)) {
      act = $as(action, LittleSelfMoveAction);
      this._scene = act._scene;
      this._self = act._self;
      this._path = act._path;
      this._grid = act._grid;
      this._startTime = act._startTime;
      this._len = act._len;
      this._idx = 0;
      return true;
    }
    return false;
  }

  prepare(): void {
    var node: Node = this._path[0];
    var nextPos: Point = new Point(node.x, node.y);
    this._self.setNextDirection(nextPos);
    this._self.pos = nextPos;
    super.prepare();
    this._last = getTimer();
  }

  execute(): void {
    var node: Node = null;
    var nextPos: Point = null;
    if (this._idx < this._path.length) {
      node = this._path[this._idx++];
      if (node) {
        nextPos = new Point(node.x, node.y);
        this._self.setNextDirection(nextPos);
        this._self.pos = nextPos;
      }
    }
    else {
      this.finish();
    }
  }

  finish(): void {
    if (this._self.isBack) {
      this._self.doAction("backStand");
    }
    else {
      this._self.doAction("stand");
    }
    this.synchronous();
    super.finish();
  }

  synchronous(): void {
    LittleGameManager.Instance.synchronousLivingPos(this._self.pos.x, this._self.pos.y);
  }

  cancel(): void {
    this._isFinished = true;
    this._living = null;
  }

}
$class(LittleSelfMoveAction, "littleGame.actions.LittleSelfMoveAction", {
  fields(this: LittleSelfMoveAction) {
    this._self ??= null;
    this._path ??= null;
    this._grid ??= null;
    this._idx = 0;
    this._elapsed = 0;
    this._last ??= 0;
    this._startTime ??= 0;
    this._endTime ??= 0;
    this._scene ??= null;
    this._len ??= 0;
    this._reset ??= false;
    this._grid = this._scene.grid;
    this._len = this._path.length;
  },
});
