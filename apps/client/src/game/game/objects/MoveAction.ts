// Gerado de `game/objects/MoveAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class MoveAction {
  declare _type: number;

  constructor() {
    $init(this);
  }

  get type(): number {
    return this._type;
  }

  execute(): void {
    switch (this._type) {
      case 1:
    }
  }

}
$class(MoveAction, "game.objects.MoveAction", {
  fields(this: MoveAction) {
    this._type ??= 0;
  },
  describe: "a:type:int:readonly",
});
