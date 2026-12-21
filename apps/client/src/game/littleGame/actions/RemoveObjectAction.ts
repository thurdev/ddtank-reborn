// Gerado de `littleGame/actions/RemoveObjectAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { LittleAction } from "./LittleAction";
import { LittleGameManager } from "../LittleGameManager";
import type { Scenario } from "../model/Scenario";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { LittleLiving } from "../model/LittleLiving";

export class RemoveObjectAction extends LittleAction {
  declare _scene: Scenario;
  declare _pkg: PackageIn;

  constructor() {
    super();
  }

  parsePackege(scene: Scenario, pkg: PackageIn = null): void {
    this._scene = scene;
    this._pkg = pkg;
    var id: number = this._pkg.readInt();
    pkg.readUTF();
    var living: LittleLiving = this._scene.findLiving(id);
    if (living) {
      living.act(this);
    }
  }

  execute(): void {
    LittleGameManager.Instance.removeObject(this._scene, this._pkg);
    this.finish();
  }

}
$class(RemoveObjectAction, "littleGame.actions.RemoveObjectAction", {
  fields(this: RemoveObjectAction) {
    this._scene ??= null;
    this._pkg ??= null;
  },
});
