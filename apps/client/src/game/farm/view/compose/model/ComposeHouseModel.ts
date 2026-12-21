// Gerado de `farm/view/compose/model/ComposeHouseModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { DictionaryData } from "../../../../road7th/data/DictionaryData";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class ComposeHouseModel extends EventDispatcher {
  declare _items: DictionaryData;
  declare _foodComposeList: Dictionary;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  get foodComposeList(): Dictionary {
    return this._foodComposeList;
  }

  set foodComposeList(param1: Dictionary) {
    this._foodComposeList = param1;
  }

  get items(): DictionaryData {
    return this._items;
  }

  set items(param1: DictionaryData) {
    this._items = param1;
  }

}
$class(ComposeHouseModel, "farm.view.compose.model.ComposeHouseModel", {
  fields(this: ComposeHouseModel) {
    this._items ??= null;
    this._foodComposeList ??= null;
  },
  describe: "a:foodComposeList:flash.utils::Dictionary:readwrite;a:items:road7th.data::DictionaryData:readwrite",
});
