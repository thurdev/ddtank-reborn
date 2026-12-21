// Gerado de `road7th/game/actions/BaseAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class BaseAction {
  declare _isFinished: boolean;
  declare _isPrepare: boolean;

  constructor() {
    $init(this);
    this._isFinished = false;
  }

  connect(action: BaseAction): boolean {
    return false;
  }

  canReplace(action: BaseAction): boolean {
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
    this.executeAtOnce();
    this._isFinished = true;
  }

  executeAtOnce(): void {
    this.prepare();
    this._isFinished = true;
  }

  cancel(): void {
  }

}
$class(BaseAction, "road7th.game.actions.BaseAction", {
  fields(this: BaseAction) {
    this._isFinished ??= false;
    this._isPrepare ??= false;
  },
  describe: "a:isFinished:Boolean:readonly",
});
