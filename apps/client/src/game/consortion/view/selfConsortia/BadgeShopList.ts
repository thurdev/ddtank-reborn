// Gerado de `consortion/view/selfConsortia/BadgeShopList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { BadgeShopItem } from "./BadgeShopItem";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { BadgeInfo } from "../../data/BadgeInfo";

export class BadgeShopList extends Sprite {
  declare _items: any[];
  declare _list: VBox;
  declare _panel: ScrollPanel;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._items = new Array();
    this._list = new VBox();
    this._panel = ComponentFactory.Instance.creat("consortion.badgeShop.panel");
    this._panel.setView(this._list);
    this.addChild(this._panel);
  }

  setList(param1: any[]): void {
    var _loc2_: BadgeShopItem = null;
    var _loc3_: BadgeInfo = null;
    var _loc4_: BadgeShopItem = null;
    for (_loc2_ of $each(this._items)) {
      _loc2_.dispose();
    }
    this._items = [];
    for (_loc3_ of $each(param1)) {
      _loc4_ = new BadgeShopItem(_loc3_);
      this._list.addChild(_loc4_);
      this._items.push(_loc4_);
    }
  }

  dispose(): void {
    var _loc1_: BadgeShopItem = null;
    for (_loc1_ of $each(this._items)) {
      _loc1_.dispose();
    }
    this._items = null;
    this._list.dispose();
    this._list = null;
    this._panel.dispose();
    this._panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BadgeShopList, "consortion.view.selfConsortia.BadgeShopList", {
  implements: [Disposeable],
  fields(this: BadgeShopList) {
    this._items ??= null;
    this._list ??= null;
    this._panel ??= null;
  },
});
