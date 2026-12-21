// Gerado de `ddt/view/bossbox/BoxVipTipsInfoCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Point } from "@ddt/flash/geom/Point";
import { CellEvent } from "../../events/CellEvent";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class BoxVipTipsInfoCell extends BaseCell {
  declare _itemName: FilterFrameText;
  declare _di: Bitmap;
  declare _isSelect: boolean;
  declare _sunShinBg: Bitmap;

  constructor() {
    super(ComponentFactory.Instance.creat("asset.timeBox.goodsCellShow"));
    this.initView();
  }

  set isSelect(param1: boolean) {
    this._isSelect = param1;
    this.grayFilters = !this._isSelect;
    if (this._isSelect) {
      this._sunShinBg = ComponentFactory.Instance.creat("asset.timeBox.GoodsCellShinEnable");
      this.addChild(this._sunShinBg);
    }
    else if (this._sunShinBg) {
      ObjectUtils.disposeObject(this._sunShinBg);
      this._sunShinBg = null;
    }
  }

  createChildren(): void {
    super.createChildren();
    this._picPos = new Point(5, 5);
  }

  initView(): void {
    this._di = ComponentFactory.Instance.creat("asset.timeBox.GoodsCellBG");
    var _loc1_: any = ComponentFactory.Instance.creat("asset.timeBox.GoodsCellShin");
    var _loc2_: any = ComponentFactory.Instance.creat("asset.timeBox.goodsCellShow");
    this.addChild(this._di);
    this.addChild(_loc1_);
    this.addChild(_loc2_);
    this._itemName = ComponentFactory.Instance.creat("BoxVipTips.ItemName");
    this.addChild(this._itemName);
  }

  onMouseClick(param1: MouseEvent): void {
    this.dispatchEvent(new CellEvent(CellEvent.ITEM_CLICK, this));
  }

  set itemName(param1: string) {
    this._itemName.text = param1;
  }

  dispose(): void {
    super.dispose();
    if (this._itemName) {
      ObjectUtils.disposeObject(this._itemName);
    }
    this._itemName = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BoxVipTipsInfoCell, "ddt.view.bossbox.BoxVipTipsInfoCell", {
  fields(this: BoxVipTipsInfoCell) {
    this._itemName ??= null;
    this._di ??= null;
    this._isSelect = false;
    this._sunShinBg ??= null;
  },
  describe: "a:isSelect:Boolean:writeonly;a:itemName:String:writeonly",
});
