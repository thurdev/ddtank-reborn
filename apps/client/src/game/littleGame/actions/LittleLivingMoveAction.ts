// Gerado de `littleGame/actions/LittleLivingMoveAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $pre } from "@ddt/flash/as3";
import { LittleAction } from "./LittleAction";
import { Point } from "@ddt/flash/geom/Point";
import type { Grid } from "../data/Grid";
import type { Scenario } from "../model/Scenario";
import type { LittleLiving } from "../model/LittleLiving";
import type { Node } from "../data/Node";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_InhaleAction from "./InhaleAction";
let InhaleAction!: typeof $lazy_InhaleAction.InhaleAction; type InhaleAction = $lazy_InhaleAction.InhaleAction;
$late(() => { InhaleAction = $cls("littleGame.actions.InhaleAction"); });

export class LittleLivingMoveAction extends LittleAction {
  declare _path: any[];
  declare _grid: Grid;
  declare _idx: number;
  declare _scene: Scenario;
  declare _len: number;
  declare _totalTime: number;
  declare _elapsed: number;

  constructor(living: LittleLiving, path: any[], scene: Scenario) {
    var $pre__scene: Scenario = null;
    $pre__scene = scene;
    var $pre__path: any[] = null;
    $pre__path = path;
    super(...$pre(new.target, { "_scene": $pre__scene, "_path": $pre__path }, []) as []);
    this._living = living;
  }

  connect(action: LittleAction): boolean {
    var act: LittleLivingMoveAction = null;
    if ($is(action, InhaleAction)) {
      this.cancel();
      return false;
    }
    if ($is(action, LittleLivingMoveAction)) {
      act = $as(action, LittleLivingMoveAction);
      this._scene = act._scene;
      this._living = act._living;
      this._path = act._path;
      this._grid = act._grid;
      this._len = act._len;
      this._idx = 0;
      return true;
    }
    return false;
  }

  prepare(): void {
    var node: Node = null;
    var nextPos: Point = null;
    if (this._path) {
      node = this._path[0];
      nextPos = new Point(node.x, node.y);
      if (this._living) {
        this._living.setNextDirection(nextPos);
        this._living.pos = nextPos;
      }
    }
    super.prepare();
  }

  execute(): void {
    var node: Node = null;
    var nextPos: Point = null;
    if (this._path && this._idx < this._path.length) {
      node = this._path[this._idx++];
      if (node) {
        nextPos = new Point(node.x, node.y);
        this._living.setNextDirection(nextPos);
        this._living.pos = nextPos;
      }
    }
    else {
      this.finish();
    }
  }

  finish(): void {
    var nextPos: Point = null;
    this._living.doAction("stand");
    var node: Node = this._path[this._path.length - 1];
    if (node) {
      nextPos = new Point(node.x, node.y);
      this._living.pos = nextPos;
    }
    this._living = null;
    this._grid = null;
    this._scene = null;
    this._path = null;
    super.finish();
  }

  cancel(): void {
    this._isFinished = true;
    this._living = null;
    this._grid = null;
    this._scene = null;
    this._path = null;
  }

}
$class(LittleLivingMoveAction, "littleGame.actions.LittleLivingMoveAction", {
  fields(this: LittleLivingMoveAction) {
    this._path ??= null;
    this._grid ??= null;
    this._idx = 0;
    this._scene ??= null;
    this._len ??= 0;
    this._totalTime ??= 0;
    this._elapsed ??= 0;
    this._grid = this._scene == null ? null : this._scene.grid;
  },
});
