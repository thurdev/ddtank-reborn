// Gerado de `littleGame/actions/LittleAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { LittleLiving } from "../model/LittleLiving";
import type { Scenario } from "../model/Scenario";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class LittleAction {
  declare _isFinished: boolean;
  declare _isPrepare: boolean;
  declare _type: string;
  declare _living: LittleLiving;

  constructor() {
    $init(this);
  }

  initializeLiving(living: LittleLiving): void {
    this._living = living;
  }

  parsePackege(scene: Scenario, pkg: PackageIn = null): void {
  }

  connect(action: LittleAction): boolean {
    return false;
  }

  canReplace(action: LittleAction): boolean {
    return false;
  }

  get isFinished(): boolean {
    return this._isFinished;
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
  }

  execute(): void {
    this.finish();
  }

  finish(): void {
    this._isFinished = true;
    this._living = null;
  }

  cancel(): void {
    this._living = null;
  }

}
$class(LittleAction, "littleGame.actions.LittleAction", {
  fields(this: LittleAction) {
    this._isFinished = false;
    this._isPrepare = false;
    this._type ??= null;
    this._living ??= null;
  },
  describe: "a:isFinished:Boolean:readonly",
});
