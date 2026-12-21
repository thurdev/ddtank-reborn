// Gerado de `fightLib/command/WaittingCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseFightLibCommand } from "./BaseFightLibCommand";
import { FightLibCommandEvent } from "../FightLibCommandEvent";

export class WaittingCommand extends BaseFightLibCommand {
  declare _finishFun: Function;

  constructor(param1: Function) {
    super();
    this._finishFun = param1;
  }

  finish(): void {
    if (this._finishFun != null) {
      this._finishFun();
    }
    super.finish();
  }

  excute(): void {
    super.excute();
    this.dispatchEvent(new FightLibCommandEvent(FightLibCommandEvent.WAIT));
  }

  dispose(): void {
    this._finishFun = null;
    super.dispose();
  }

}
$class(WaittingCommand, "fightLib.command.WaittingCommand", {
  fields(this: WaittingCommand) {
    this._finishFun ??= null;
  },
});
