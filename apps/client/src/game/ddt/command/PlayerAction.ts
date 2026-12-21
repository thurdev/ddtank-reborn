// Gerado de `ddt/command/PlayerAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PlayerAction {
  declare type: string;
  declare stopAtEnd: boolean;
  declare frames: any[];
  declare repeat: boolean;
  declare replaceSame: boolean;

  constructor(param1: string, param2: any[], param3: boolean, param4: boolean, param5: boolean) {
    $init(this);
    this.type = param1;
    this.frames = param2;
    this.replaceSame = param3;
    this.repeat = param4;
    this.stopAtEnd = param5;
  }

  canReplace(param1: PlayerAction): boolean {
    if (this.type == "handclip" && param1.type == "walk") {
      return false;
    }
    return param1.type != this.type || this.replaceSame;
  }

  toString(): string {
    return this.type;
  }

}
$class(PlayerAction, "ddt.command.PlayerAction", {
  fields(this: PlayerAction) {
    this.type ??= null;
    this.stopAtEnd ??= false;
    this.frames ??= null;
    this.repeat ??= false;
    this.replaceSame ??= false;
  },
  describe: "v:type:String;v:stopAtEnd:Boolean;v:frames:Array;v:repeat:Boolean;v:replaceSame:Boolean",
});
