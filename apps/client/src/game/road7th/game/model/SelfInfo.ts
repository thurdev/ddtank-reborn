// Gerado de `road7th/game/model/SelfInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class SelfInfo extends EventDispatcher {
  declare _sex: boolean;

  constructor() {
    super();
    $init(this);
  }

  get sex(): boolean {
    return this._sex;
  }

  set sex(value: boolean) {
    if (this._sex == value) {
      return;
    }
    this._sex = value;
  }

}
$class(SelfInfo, "road7th.game.model.SelfInfo", {
  fields(this: SelfInfo) {
    this._sex ??= false;
  },
  describe: "a:sex:Boolean:readwrite",
});
