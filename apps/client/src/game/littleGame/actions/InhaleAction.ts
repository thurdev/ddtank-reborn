// Gerado de `littleGame/actions/InhaleAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { LittleLivingMoveAction } from "./LittleLivingMoveAction";
import { LittleGameManager } from "../LittleGameManager";
import { LittleSelf } from "../model/LittleSelf";
import { LittlePlayer } from "../model/LittlePlayer";
import type { Scenario } from "../model/Scenario";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class InhaleAction extends LittleLivingMoveAction {
  declare _life: number;
  declare _lifeTime: number;
  declare _x: number;
  declare _y: number;
  declare _dx: number;
  declare _dy: number;
  declare _endAction: string;
  declare _direction: string;
  declare _headType: number;

  constructor() {
    super(null, null, null);
  }

  parsePackege(scene: Scenario, pkg: PackageIn = null): void {
    var id: number = 0;
    this._scene = scene;
    this._grid = this._scene != null ? this._scene.grid : null;
    id = pkg.readInt();
    this._endAction = pkg.readUTF();
    this._direction = pkg.readUTF();
    this._life = pkg.readInt();
    this._dx = pkg.readInt();
    this._dy = pkg.readInt();
    this._living = this._scene != null ? this._scene.findLiving(id) : null;
    if (this._living != null) {
      this._living.act(this);
      if (this._living) {
        this._living.dx = this._dx;
        this._living.dy = this._dy;
      }
    }
  }

  prepare(): void {
    if (this._living) {
      this._path = LittleGameManager.Instance.fillPath(this._living, this._grid, this._living.pos.x, this._living.pos.y, this._dx, this._dy);
      this._living.dx = this._dx;
      this._living.dy = this._dy;
      if (this._path == null) {
        this.finish();
      }
      else {
        this._living.MotionState = 1;
        if (this._living.isSelf) {
          (this._living as LittleSelf).inhaled = true;
        }
      }
    }
    this._headType = int(Math.random() * 10000 % 3);
    super.prepare();
  }

  toString(): string {
    return "[InhaleAction_" + this._living + ":(dx:" + this._dx + ";dy:" + this._dy + ";len:" + (this._path == null ? "" : this._path.length) + ";life:" + this._life + ";endAction:" + this._endAction + ")]";
  }

  execute(): void {
    if (this._living && this._living.lock) {
      this.finish();
    }
    else if (this._living && this._life > 0) {
      this._living.direction = this._direction;
      if (this._living.isPlayer) {
        (this._living as LittlePlayer).headType = this._headType;
      }
      this._living.doAction(this._endAction);
      ++this._lifeTime;
      if (this._lifeTime >= this._life) {
        this.finish();
      }
    }
    else if (this._living) {
      super.execute();
    }
  }

  finish(): void {
    this._isFinished = true;
    if (this._life > 0) {
      this._living.MotionState = 2;
      this._living.doAction("stand");
    }
    else {
      this._living.direction = this._direction;
      if (this._living.isPlayer) {
        (this._living as LittlePlayer).headType = this._headType;
      }
      this._living.doAction(this._endAction);
    }
    this._living = null;
  }

}
$class(InhaleAction, "littleGame.actions.InhaleAction", {
  fields(this: InhaleAction) {
    this._life = 0;
    this._lifeTime = 0;
    this._x ??= 0;
    this._y ??= 0;
    this._dx ??= 0;
    this._dy ??= 0;
    this._endAction ??= null;
    this._direction ??= null;
    this._headType ??= 0;
  },
});
