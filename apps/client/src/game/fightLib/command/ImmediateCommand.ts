// Gerado de `fightLib/command/ImmediateCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseFightLibCommand } from "./BaseFightLibCommand";

export class ImmediateCommand extends BaseFightLibCommand {
  constructor() {
    super();
  }

  excute(): void {
    super.excute();
    this.finish();
  }

}
$class(ImmediateCommand, "fightLib.command.ImmediateCommand");
