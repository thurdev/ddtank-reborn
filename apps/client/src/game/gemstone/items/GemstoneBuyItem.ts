// Gerado de `gemstone/items/GemstoneBuyItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { GoodTipInfo } from "../../ddt/view/tips/GoodTipInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ShortcutBuyEvent } from "../../ddt/events/ShortcutBuyEvent";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { BagStore } from "../../ddt/bagStore/BagStore";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { BagCell } from "../../bagAndInfo/cell/BagCell";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { QuickBuyFrame } from "../../ddt/command/QuickBuyFrame";

export class GemstoneBuyItem extends Sprite {
  declare _itemID: number;
  declare _needDispatchEvent: boolean;
  declare _storeTab: number;
  declare _itemInfo: ItemTemplateInfo;
  declare _shopItemInfo: ShopItemInfo;
  declare tipData: GoodTipInfo;
  declare _cell: BagCell;
  declare _txt: FilterFrameText;
  declare _btn: SimpleBitmapButton;

  constructor() {
    super();
    $init(this);
  }

  setup(param1: number, param2: number, param3: boolean = false): void {
    param1 |= 0; param2 |= 0;
    this._itemID = param1;
    this._storeTab = param2;
    this._needDispatchEvent = param3;
    this.initliziItemTemplate();
  }

  initliziItemTemplate(): void {
    this._itemInfo = ItemManager.Instance.getTemplateById(this._itemID);
    this._shopItemInfo = ShopManager.Instance.getMoneyShopItemByTemplateID(this._itemID);
    var _loc1_: GoodTipInfo = new GoodTipInfo();
    _loc1_.itemInfo = this._itemInfo;
    _loc1_.isBalanceTip = false;
    _loc1_.typeIsSecond = false;
    this.tipData = _loc1_;
    this._btn = ComponentFactory.Instance.creatComponentByStylename("gemstone.buy.btn");
    this.addChild(this._btn);
    this.mouseChildren = false;
    this.buttonMode = true;
    this.useHandCursor = true;
    this.addEventListener(MouseEvent.CLICK, $m(this, "clickHander"));
  }

  clickHander(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: QuickBuyFrame = ComponentFactory.Instance.creatComponentByStylename("ddtcore.QuickFrame");
    _loc2_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    _loc2_.itemID = this._itemID;
    _loc2_.buyFrom = this._storeTab;
    _loc2_.addEventListener(ShortcutBuyEvent.SHORTCUT_BUY, $m(this, "__shortCutBuyHandler"));
    _loc2_.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "removeFromStageHandler"));
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  removeFromStageHandler(param1: Event): void {
    BagStore.instance.reduceTipPanelNumber();
  }

  __shortCutBuyHandler(param1: ShortcutBuyEvent): void {
    param1.stopImmediatePropagation();
    if (this._needDispatchEvent) {
      this.dispatchEvent(new ShortcutBuyEvent(param1.ItemID, param1.ItemNum));
    }
  }

  setText(param1: string): void {
    this._txt.text = param1;
  }

  dispose(): void {
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GemstoneBuyItem, "gemstone.items.GemstoneBuyItem", {
  fields(this: GemstoneBuyItem) {
    this._itemID ??= 0;
    this._needDispatchEvent ??= false;
    this._storeTab ??= 0;
    this._itemInfo ??= null;
    this._shopItemInfo ??= null;
    this.tipData ??= null;
    this._cell ??= null;
    this._txt ??= null;
    this._btn ??= null;
  },
});
