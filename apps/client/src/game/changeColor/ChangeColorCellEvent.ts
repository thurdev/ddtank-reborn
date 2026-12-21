// Gerado de `changeColor/ChangeColorCellEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { BagCell } from "../bagAndInfo/cell/BagCell";

export class ChangeColorCellEvent extends Event {
  declare _data: BagCell;

  static readonly CLICK: string = "changeColorCellClickEvent";
  static readonly SETCOLOR: string = "setColor";

  constructor(param1: string, param2: BagCell, param3: boolean = false, param4: boolean = false) {
    super(param1, param3, param4);
    $init(this);
    this._data = param2;
  }

  get data(): BagCell {
    return this._data;
  }

}
$class(ChangeColorCellEvent, "changeColor.ChangeColorCellEvent", {
  fields(this: ChangeColorCellEvent) {
    this._data ??= null;
  },
  describe: "a:data:bagAndInfo.cell::BagCell:readonly",
});
