// Gerado de `fightLib/command/CreateMonsterCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseFightLibCommand } from "./BaseFightLibCommand";
import { SocketManager } from "../../ddt/manager/SocketManager";

export class CreateMonsterCommand extends BaseFightLibCommand {
  constructor() {
    super();
  }

  excute(): void {
    SocketManager.Instance.out.createMonster();
    super.excute();
    this.finish();
  }

  undo(): void {
    SocketManager.Instance.out.deleteMonster();
    super.undo();
  }

}
$class(CreateMonsterCommand, "fightLib.command.CreateMonsterCommand");
