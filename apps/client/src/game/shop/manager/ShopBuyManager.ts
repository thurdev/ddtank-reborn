// Gerado de `shop/manager/ShopBuyManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { ItemPrice } from "../../ddt/data/goods/ItemPrice";
import { EquipType } from "../../ddt/data/EquipType";
import { BuySingleGoodsView } from "../view/BuySingleGoodsView";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FarmShopPayPnl } from "../../farm/viewx/shop/FarmShopPayPnl";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BuyMultiGoodsView } from "../view/BuyMultiGoodsView";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class ShopBuyManager {
  declare view: DisplayObject;
  declare farmview: DisplayObject;

  static _instance: ShopBuyManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): ShopBuyManager {
    if (ShopBuyManager._instance == null) {
      ShopBuyManager._instance = new ShopBuyManager();
    }
    return ShopBuyManager._instance;
  }

  static calcPrices(param1: ShopCarItemInfo[]): any[] {
    var _loc2_: ItemPrice = new ItemPrice(null, null, null);
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    while (_loc7_ < param1.length) {
      _loc2_.addItemPrice(param1[_loc7_].getCurrentPrice());
      _loc7_++;
    }
    _loc3_ = _loc2_.goldValue;
    _loc4_ = _loc2_.moneyValue;
    _loc5_ = _loc2_.giftValue;
    _loc6_ = _loc2_.getOtherValue(EquipType.MEDAL);
    return [_loc3_, _loc4_, _loc5_, _loc6_];
  }

  buy(param1: number): void {
    param1 |= 0;
    this.view = new BuySingleGoodsView();
    (this.view as BuySingleGoodsView).goodsID = param1;
    LayerManager.Instance.addToLayer(this.view, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  buyFarmShop(param1: number, param2: number = 88): void {
    param1 |= 0; param2 |= 0;
    this.farmview = ComponentFactory.Instance.creatComponentByStylename("farm.farmShopPayPnl.shopPay");
    (this.farmview as FarmShopPayPnl).goodsID = param1;
    (this.farmview as FarmShopPayPnl).shopType = param2;
    LayerManager.Instance.addToLayer(this.farmview, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  buyAvatar(param1: PlayerInfo): void {
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: ShopItemInfo = null;
    var _loc6_: ShopCarItemInfo = null;
    var _loc2_: any[] = [];
    var _loc3_: ShopCarItemInfo[] = [];
    if (param1.Bag.items.get(0)) {
      _loc2_.push(param1.Bag.items.get(0));
    }
    if (param1.Bag.items.get(1)) {
      _loc2_.push(param1.Bag.items.get(1));
    }
    if (param1.Bag.items.get(2)) {
      _loc2_.push(param1.Bag.items.get(2));
    }
    if (param1.Bag.items.get(3)) {
      _loc2_.push(param1.Bag.items.get(3));
    }
    if (param1.Bag.items.get(4)) {
      _loc2_.push(param1.Bag.items.get(4));
    }
    if (param1.Bag.items.get(5)) {
      _loc2_.push(param1.Bag.items.get(5));
    }
    if (param1.Bag.items.get(11)) {
      _loc2_.push(param1.Bag.items.get(11));
    }
    if (param1.Bag.items.get(13)) {
      _loc2_.push(param1.Bag.items.get(13));
    }
    for (_loc4_ of $each(_loc2_)) {
      _loc5_ = ShopManager.Instance.getMoneyShopItemByTemplateID(_loc4_.TemplateID, true);
      if (_loc5_ == null) {
        _loc5_ = ShopManager.Instance.getGiftShopItemByTemplateID(_loc4_.TemplateID, true);
      }
      if (_loc5_ == null) {
        _loc5_ = ShopManager.Instance.getMedalShopItemByTemplateID(_loc4_.TemplateID, true);
      }
      if (_loc5_ != null) {
        _loc6_ = new ShopCarItemInfo(_loc5_.GoodsID, _loc5_.TemplateID);
        ObjectUtils.copyProperties(_loc6_, _loc5_);
        _loc6_.Color = _loc4_.Color;
        _loc6_.skin = _loc4_.Skin;
        _loc3_.push(_loc6_);
      }
    }
    if (_loc3_.length == 0 || _loc3_.length < _loc2_.length) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.buyAvatarFail"));
    }
    if (_loc3_.length > 0) {
      this.buyMutiGoods(_loc3_);
    }
  }

  buyMutiGoods(param1: ShopCarItemInfo[]): void {
    this.view = new BuyMultiGoodsView();
    (this.view as BuyMultiGoodsView).setGoods(param1);
    (this.view as BuyMultiGoodsView).show();
  }

  get isShow(): boolean {
    return this.view && this.view.parent;
  }

  dispose(): void {
    if (this.view && this.view.parent) {
      (this.view as typeof this.view & Disposeable).dispose();
      this.view = null;
    }
    if (this.farmview && this.farmview.parent) {
      (this.farmview as typeof this.farmview & Disposeable).dispose();
      this.farmview = null;
    }
  }

}
$class(ShopBuyManager, "shop.manager.ShopBuyManager", {
  fields(this: ShopBuyManager) {
    this.view ??= null;
    this.farmview ??= null;
  },
  describe: "a:isShow:Boolean:readonly",
});
