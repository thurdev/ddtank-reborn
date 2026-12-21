// Gerado de `littleGame/actions/UnInhaleAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { LittleAction } from "./LittleAction";
import type { Scenario } from "../model/Scenario";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class UnInhaleAction extends LittleAction {
  declare _scene: Scenario;
  declare _endAction: string;
  declare _direction: string;

  constructor() {
    super();
  }

  prepare(): void {
    super.prepare();
  }

  parsePackege(scene: Scenario, pkg: PackageIn = null): void {
    this._scene = scene;
    var id: number = pkg.readInt();
    this._endAction = pkg.readUTF();
    this._direction = pkg.readUTF();
    this._living = this._scene.findLiving(id);
    if (this._living) {
      this._living.act(this);
    }
  }

  execute(): void {
    if (this._living) {
      this._living.doAction(this._endAction);
      this._living.direction = this._direction;
      this._living.MotionState = 2;
    }
    this.finish();
  }

  toString(): string {
    return "UnInhale_[" + this._living + "]";
  }

}
$class(UnInhaleAction, "littleGame.actions.UnInhaleAction", {
  fields(this: UnInhaleAction) {
    this._scene ??= null;
    this._endAction ??= null;
    this._direction ??= null;
  },
});
