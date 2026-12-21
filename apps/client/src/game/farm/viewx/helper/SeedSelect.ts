// Gerado de `farm/viewx/helper/SeedSelect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ChatBasePanel } from "../../../ddt/view/chat/ChatBasePanel";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { HelperSetItem } from "./HelperSetItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { ShopType } from "../../../ddt/data/ShopType";
import { SelectComposeItemEvent } from "../../view/compose/event/SelectComposeItemEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { FieldVO } from "../../modelx/FieldVO";
import type { ShopItemCell } from "../../../shop/view/ShopItemCell";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";

export class SeedSelect extends ChatBasePanel {
  declare _list: VBox;
  declare _bg: ScaleBitmapImage;
  declare _panel: ScrollPanel;
  declare _itemList: HelperSetItem[];
  declare _filedVO: FieldVO[];
  declare _result: ShopItemCell;
  declare _seedId: number;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._itemList = [];
    this._filedVO = [];
    this._bg = ComponentFactory.Instance.creatComponentByStylename("farm.SeedListBg");
    this._list = ComponentFactory.Instance.creatComponentByStylename("farm.helper.SeedList");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("farm.helper.Seedselect");
    this._panel.height = 100;
    this._panel.setView(this._list);
    this.addChild(this._bg);
    this.addChild(this._panel);
    this.setList();
  }

  set result(param1: ShopItemCell) {
    this._result = param1;
  }

  get result(): ShopItemCell {
    return this._result;
  }

  setList(): void {
    var _loc3_: HelperSetItem = null;
    var _loc1_: ShopItemInfo[] = ShopManager.Instance.getValidGoodByType(ShopType.FARM_SEED_TYPE);
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      _loc3_ = new HelperSetItem();
      _loc3_.info = _loc1_[_loc2_];
      _loc3_.addEventListener(SelectComposeItemEvent.SELECT_SEED, $m(this, "__itemClick"));
      this._itemList.push(_loc3_);
      this._list.addChild(_loc3_);
      _loc2_++;
    }
    this._panel.invalidateViewport();
  }

  __itemClick(param1: SelectComposeItemEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new SelectComposeItemEvent(SelectComposeItemEvent.SELECT_SEED, param1.data));
  }

  dispose(): void {
    var _loc1_: number = 0;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    while (_loc1_ < this._itemList.length) {
      this._itemList[_loc1_].removeEventListener(SelectComposeItemEvent.SELECT_SEED, $m(this, "__itemClick"));
      ObjectUtils.disposeObject(this._itemList[_loc1_]);
      this._itemList[_loc1_] = null;
      _loc1_++;
    }
    this._itemList = null;
  }

}
$class(SeedSelect, "farm.viewx.helper.SeedSelect", {
  implements: [Disposeable],
  fields(this: SeedSelect) {
    this._list ??= null;
    this._bg ??= null;
    this._panel ??= null;
    this._itemList ??= null;
    this._filedVO ??= null;
    this._result ??= null;
    this._seedId ??= 0;
  },
  describe: "a:result:shop.view::ShopItemCell:readwrite",
});
