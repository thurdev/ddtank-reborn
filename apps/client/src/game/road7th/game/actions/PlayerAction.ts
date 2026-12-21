// Gerado de `road7th/game/actions/PlayerAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PlayerAction {
  declare type: string;
  declare stopAtEnd: boolean;
  declare frames: any[];
  declare repeat: boolean;
  declare replaceSame: boolean;

  constructor(type: string, frames: any[], replaceSame: boolean, repeat: boolean, stopAtEnd: boolean) {
    $init(this);
    this.type = type;
    this.frames = frames;
    this.replaceSame = replaceSame;
    this.repeat = repeat;
    this.stopAtEnd = stopAtEnd;
  }

  canReplace(action: PlayerAction): boolean {
    if (this.type == "handclip" && action.type == "walk") {
      return false;
    }
    return action.type != this.type || this.replaceSame;
  }

  toString(): string {
    return this.type;
  }

}
$class(PlayerAction, "road7th.game.actions.PlayerAction", {
  fields(this: PlayerAction) {
    this.type ??= null;
    this.stopAtEnd ??= false;
    this.frames ??= null;
    this.repeat ??= false;
    this.replaceSame ??= false;
  },
  describe: "v:type:String;v:stopAtEnd:Boolean;v:frames:Array;v:repeat:Boolean;v:replaceSame:Boolean",
});
