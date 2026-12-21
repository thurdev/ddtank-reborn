// Gerado de `fightLib/command/TimeCommand.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $pre } from "@ddt/flash/as3";
import { BaseFightLibCommand } from "./BaseFightLibCommand";
import { setTimeout } from "@ddt/flash/utils/functions";

export class TimeCommand extends BaseFightLibCommand {
  declare _delay: number;

  constructor(param1: number) {
    param1 |= 0;
    var $pre__delay: number = 0;
    $pre__delay = param1;
    super(...$pre(new.target, { "_delay": $pre__delay }, []) as []);
  }

  excute(): void {
    super.excute();
    setTimeout($m(this, "finish"), this._delay);
  }

}
$class(TimeCommand, "fightLib.command.TimeCommand", {
  fields(this: TimeCommand) {
    this._delay ??= 0;
  },
});
