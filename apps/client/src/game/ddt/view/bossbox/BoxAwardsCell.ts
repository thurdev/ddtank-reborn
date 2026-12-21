// Gerado de `ddt/view/bossbox/BoxAwardsCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { IListCell } from "../../../com/pickgliss/ui/controls/cell/IListCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { List } from "../../../com/pickgliss/ui/controls/list/List";

export class BoxAwardsCell extends BaseCell {
  declare _itemName: FilterFrameText;
  declare count_txt: FilterFrameText;

  constructor() {
    super(ComponentFactory.Instance.creat("asset.timeBox.goodsCellShow"));
    this.initII();
    this.addEvent();
  }

  createChildren(): void {
    super.createChildren();
    this._picPos = new Point(5, 5);
  }

  initII(): void {
    var _loc1_: any = ComponentFactory.Instance.creat("asset.timeBox.GoodsCellBG");
    var _loc2_: any = ComponentFactory.Instance.creat("asset.timeBox.GoodsCellShin");
    var _loc3_: any = ComponentFactory.Instance.creat("asset.timeBox.goodsCellShow");
    this.addChild(_loc1_);
    this.addChild(_loc2_);
    this.addChild(_loc3_);
    this._itemName = ComponentFactory.Instance.creat("roulette.GoodsCellName");
    this._itemName.mouseEnabled = false;
    this._itemName.multiline = true;
    this._itemName.wordWrap = true;
    this.addChild(this._itemName);
    this.count_txt = ComponentFactory.Instance.creat("bossbox.boxCellCount");
    this.addChild(this.count_txt);
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  getCellValue(): any {
  }

  setCellValue(param1: any): void {
  }

  addEvent(): void {
    this.addEventListener(Event.CHANGE, $m(this, "__setItemName"));
  }

  set count(param1: number) {
    param1 |= 0;
    this.count_txt.parent.removeChild(this.count_txt);
    this.addChild(this.count_txt);
    if (param1 <= 1) {
      this.count_txt.text = "";
      return;
    }
    this.count_txt.text = String(param1);
  }

  __setItemName(param1: Event): void {
    this.itemName = this._info.Name;
  }

  set itemName(param1: string) {
    this._itemName.text = param1;
    this._itemName.y = (44 - this._itemName.textHeight) / 2;
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(Event.CHANGE, $m(this, "__setItemName"));
    if (this._itemName) {
      ObjectUtils.disposeObject(this._itemName);
    }
    this._itemName = null;
    if (this.count_txt) {
      ObjectUtils.disposeObject(this.count_txt);
    }
    this.count_txt = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BoxAwardsCell, "ddt.view.bossbox.BoxAwardsCell", {
  implements: [IListCell],
  fields(this: BoxAwardsCell) {
    this._itemName ??= null;
    this.count_txt ??= null;
  },
  describe: "a:count:int:writeonly;a:itemName:String:writeonly",
});
