// Gerado de `com/pickgliss/events/ListItemEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { IListCell } from "../ui/controls/cell/IListCell";

export class ListItemEvent extends Event {
  declare cell: IListCell;
  declare cellValue: any;
  declare index: number;

  static readonly LIST_ITEM_CLICK: string = "listItemClick";
  static readonly LIST_ITEM_DOUBLE_CLICK: string = "listItemDoubleclick";
  static readonly LIST_ITEM_MOUSE_DOWN: string = "listItemMouseDown";
  static readonly LIST_ITEM_MOUSE_UP: string = "listItemMouseUp";
  static readonly LIST_ITEM_ROLL_OVER: string = "listItemRollOver";
  static readonly LIST_ITEM_ROLL_OUT: string = "listItemRollOut";

  constructor(param1: IListCell, param2: any, param3: string, param4: number) {
    param4 |= 0;
    var $pre_cell: IListCell = null;
    $pre_cell = param1;
    var $pre_cellValue: any = undefined;
    $pre_cellValue = param2;
    var $pre_index: number = 0;
    $pre_index = param4;
    super(...$pre(new.target, { "cell": $pre_cell, "cellValue": $pre_cellValue, "index": $pre_index }, [param3]) as [any]);
    $init(this);
  }

}
$class(ListItemEvent, "com.pickgliss.events.ListItemEvent", {
  fields(this: ListItemEvent) {
    this.cell ??= null;
    this.cellValue ??= undefined;
    this.index ??= 0;
  },
  describe: "v:cell:com.pickgliss.ui.controls.cell::IListCell;v:cellValue:*;v:index:int",
});
