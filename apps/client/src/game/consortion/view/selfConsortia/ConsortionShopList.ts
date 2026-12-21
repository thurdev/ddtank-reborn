// Gerado de `consortion/view/selfConsortia/ConsortionShopList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ConsortionShopItem } from "./ConsortionShopItem";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";

export class ConsortionShopList extends Sprite {
  declare _shopId: number;
  declare _items: any[];
  declare _list: VBox;
  declare _panel: ScrollPanel;

  constructor() {
    super();
    $init(this);
    this.init();
    this.addEvent();
  }

  init(): void {
    this._items = new Array();
    this._list = ComponentFactory.Instance.creat("consortion.shop.list");
    this._panel = ComponentFactory.Instance.creat("consortion.shop.panel");
    this._panel.setView(this._list);
    this.addChild(this._panel);
  }

  addEvent(): void {
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.clearList();
    ObjectUtils.disposeAllChildren(this);
    this._panel = null;
    this._list = null;
    this._items = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  list(param1: ShopItemInfo[], param2: number, param3: number, param4: boolean = false): void {
    param2 |= 0; param3 |= 0;
    var _loc6_: ConsortionShopItem = null;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: ConsortionShopItem = null;
    this.clearList();
    this._shopId = param2 + 10;
    var _loc5_: number = 0;
    while (_loc5_ < param1.length) {
      _loc6_ = new ConsortionShopItem(param4);
      this._list.addChild(_loc6_);
      _loc6_.info = param1[_loc5_];
      _loc6_.neededRich = param3;
      this._items.push(_loc6_);
      _loc5_++;
    }
    if (param1.length < 6) {
      _loc7_ = 6 - param1.length;
      _loc8_ = 0;
      while (_loc8_ < _loc7_) {
        _loc9_ = new ConsortionShopItem(param4);
        this._list.addChild(_loc9_);
        this._items.push(_loc9_);
        _loc8_++;
      }
    }
  }

  clearList(): void {
    var _loc1_: number = 0;
    if (this._items && this._list) {
      _loc1_ = 0;
      while (_loc1_ < this._items.length) {
        this._items[_loc1_].dispose();
        _loc1_++;
      }
      this._list.disposeAllChildren();
    }
    this._items = new Array();
  }

}
$class(ConsortionShopList, "consortion.view.selfConsortia.ConsortionShopList", {
  implements: [Disposeable],
  fields(this: ConsortionShopList) {
    this._shopId ??= 0;
    this._items ??= null;
    this._list ??= null;
    this._panel ??= null;
  },
});
