// Gerado de `com/pickgliss/ui/controls/list/ListDataEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ModelEvent } from "../../../events/ModelEvent";

export class ListDataEvent extends ModelEvent {
  declare index0: number;
  declare index1: number;
  declare removedItems: any[];

  constructor(param1: any, param2: number, param3: number, param4: any[]) {
    param2 |= 0; param3 |= 0;
    super(param1);
    this.index0 = param2;
    this.index1 = param3;
    this.removedItems = param4.concat();
  }

  getIndex0(): number {
    return this.index0;
  }

  getIndex1(): number {
    return this.index1;
  }

  getRemovedItems(): any[] {
    return this.removedItems.concat();
  }

}
$class(ListDataEvent, "com.pickgliss.ui.controls.list.ListDataEvent", {
  fields(this: ListDataEvent) {
    this.index0 ??= 0;
    this.index1 ??= 0;
    this.removedItems ??= null;
  },
});
