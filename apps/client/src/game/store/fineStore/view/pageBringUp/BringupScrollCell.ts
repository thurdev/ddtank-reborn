// Gerado de `store/fineStore/view/pageBringUp/BringupScrollCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../../../com/pickgliss/ui/controls/cell/IListCell";
import type { List } from "../../../../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BringupScrollCell extends Sprite {
  declare _data: any;

  static _bringupContent: Sprite = null;

  constructor() {
    super();
    $init(this);
    if (BringupScrollCell._bringupContent != null) {
      this.addChild(BringupScrollCell._bringupContent);
    }
  }

  dispose(): void {
  }

  getCellValue(): any {
    return {};
  }

  setCellValue(param1: any): void {
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
    this.addChild(BringupScrollCell._bringupContent);
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(BringupScrollCell, "store.fineStore.view.pageBringUp.BringupScrollCell", {
  implements: [Disposeable, IListCell],
  fields(this: BringupScrollCell) {
    this._data ??= null;
  },
});
