// Gerado de `littleGame/actions/AddObjectAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { LittleAction } from "./LittleAction";
import { LittleGameManager } from "../LittleGameManager";
import type { Scenario } from "../model/Scenario";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { LittleLiving } from "../model/LittleLiving";

export class AddObjectAction extends LittleAction {
  declare _scene: Scenario;
  declare _pkg: PackageIn;

  constructor() {
    super();
  }

  parsePackege(scene: Scenario, pkg: PackageIn = null): void {
    this._scene = scene;
    this._pkg = pkg;
    var id: number = this._pkg.readInt();
    var living: LittleLiving = this._scene.findLiving(id);
    if (living) {
      living.act(this);
    }
  }

  execute(): void {
    var type: string = this._pkg.readUTF();
    LittleGameManager.Instance.addObject(this._scene, type, this._pkg);
    this.finish();
  }

}
$class(AddObjectAction, "littleGame.actions.AddObjectAction", {
  fields(this: AddObjectAction) {
    this._scene ??= null;
    this._pkg ??= null;
  },
});
