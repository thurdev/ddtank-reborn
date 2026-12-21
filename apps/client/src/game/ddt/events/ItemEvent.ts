// Gerado de `ddt/events/ItemEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ItemEvent extends Event {
  declare _item: any;
  declare _index: number;

  static readonly ITEM_SELECT: string = "itemSelect";
  static readonly ITEM_CLICK: string = "itemClick";
  static readonly ITEM_OVER: string = "itemOver";
  static readonly ITEM_OUT: string = "itemOut";
  static readonly ITEM_MOVE: string = "itemMove";

  constructor(param1: string, param2: any, param3: number) {
    param3 >>>= 0;
    super(param1);
    $init(this);
    this._item = param2;
    this._index = param3;
  }

  get item(): any {
    return this._item;
  }

  get index(): number {
    return this._index;
  }

}
$class(ItemEvent, "ddt.events.ItemEvent", {
  fields(this: ItemEvent) {
    this._item ??= null;
    this._index ??= 0;
  },
  describe: "a:item:Object:readonly;a:index:uint:readonly",
});
