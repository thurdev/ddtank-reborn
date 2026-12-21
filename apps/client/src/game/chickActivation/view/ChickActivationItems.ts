// Gerado de `chickActivation/view/ChickActivationItems.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ChickActivationManager } from "../ChickActivationManager";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { ChickActivationInfo } from "../data/ChickActivationInfo";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class ChickActivationItems extends Sprite {
  declare _arrData: any[];
  declare _items: Sprite;
  declare _itemsPanel: ScrollPanel;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._itemsPanel = ComponentFactory.Instance.creatComponentByStylename("chickActivationFrame.itemsScrollPanel");
    this.addChild(this._itemsPanel);
    this._items = new Sprite();
    this._itemsPanel.setView(this._items);
    this._itemsPanel.invalidateViewport();
  }

  update(param1: any[]): void {
    this._arrData = param1;
    this.updateView();
    this._itemsPanel.invalidateViewport();
  }

  updateView(): void {
    var _loc1_: number = 0;
    var _loc2_: BagCell = null;
    ObjectUtils.disposeAllChildren(this._items);
    if (this._arrData) {
      _loc1_ = 0;
      while (_loc1_ < this._arrData.length) {
        _loc2_ = this.createCell(this._arrData[_loc1_]);
        _loc2_.x = _loc1_ % 5 * 105;
        _loc2_.y = int(_loc1_ / 5) * 80 + 5;
        this._items.addChild(_loc2_);
        _loc1_++;
      }
    }
  }

  createCell(param1: ChickActivationInfo): BagCell {
    var _loc2_: InventoryItemInfo = ChickActivationManager.instance.model.getInventoryItemInfo(param1);
    if (_loc2_ == null) {
      return null;
    }
    var _loc3_: BagCell = new BagCell(0, _loc2_, true, ComponentFactory.Instance.creatBitmap("assets.chickActivation.itemBg"));
    _loc3_.width = 64;
    _loc3_.height = 64.1;
    _loc3_.setCount(_loc2_.Count);
    return _loc3_;
  }

  get arrData(): any[] {
    return this._arrData;
  }

  dispose(): void {
    if (this._items) {
      ObjectUtils.disposeAllChildren(this._items);
      ObjectUtils.disposeObject(this._items);
      this._items = null;
    }
    ObjectUtils.disposeObject(this._itemsPanel);
    this._itemsPanel = null;
    this._arrData = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ChickActivationItems, "chickActivation.view.ChickActivationItems", {
  implements: [Disposeable],
  fields(this: ChickActivationItems) {
    this._arrData ??= null;
    this._items ??= null;
    this._itemsPanel ??= null;
  },
  describe: "a:arrData:Array:readonly",
});
