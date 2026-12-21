// Gerado de `character/CharacterEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class CharacterEvent extends Event {
  declare _data: any;

  static readonly ADD_ACTION: string = "addAction";
  static readonly REMOVE_ACTION: string = "removeAction";

  constructor(type: string, data: any = null) {
    var $pre__data: any = null;
    $pre__data = data;
    super(...$pre(new.target, { "_data": $pre__data }, [type, undefined, undefined]) as [any, any, any]);
    $init(this);
  }

  get data(): any {
    return this._data;
  }

}
$class(CharacterEvent, "character.CharacterEvent", {
  fields(this: CharacterEvent) {
    this._data ??= null;
  },
  describe: "a:data:Object:readonly",
});
