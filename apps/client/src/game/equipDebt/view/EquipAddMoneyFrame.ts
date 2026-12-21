// Gerado de `equipDebt/view/EquipAddMoneyFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EquipAddMoneyItem } from "./EquipAddMoneyItem";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { EquipDebtManager } from "../EquipDebtManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Event } from "@ddt/flash/events/Event";

export class EquipAddMoneyFrame extends BaseAlerFrame {
  declare _bg: Scale9CornerImage;
  declare _innerBg1: Bitmap;
  declare _innerBg: Bitmap;
  declare _commodityNumberText: FilterFrameText;
  declare _commodityPricesText1: FilterFrameText;
  declare _commodityPricesText2: FilterFrameText;
  declare _commodityPricesText3: FilterFrameText;
  declare _equipAddMoneyBt: BaseButton;
  declare _cartScroll: ScrollPanel;
  declare _cartList: VBox;

  constructor() {
    super();
    this.initView();
  }

  initView(): void {
    var _loc1_: AlertInfo = null;
    this._cartList = new VBox();
    _loc1_ = new AlertInfo(LanguageMgr.GetTranslation("ddt.vip.vipView.EquipRenewal"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false);
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this.escEnable = true;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("EquipDebt.AddMoneyViewBg");
    this._innerBg1 = ComponentFactory.Instance.creatBitmap("asset.shop.CheckOutViewBg1");
    this._innerBg = ComponentFactory.Instance.creatBitmap("asset.shop.CheckOutViewBg");
    this._commodityNumberText = ComponentFactory.Instance.creatComponentByStylename("equipDebt.AddMoneyViewText0");
    this._commodityPricesText1 = ComponentFactory.Instance.creatComponentByStylename("equipDebt.AddMoneyViewText1");
    this._commodityPricesText2 = ComponentFactory.Instance.creatComponentByStylename("equipDebt.AddMoneyViewText2");
    this._commodityPricesText3 = ComponentFactory.Instance.creatComponentByStylename("equipDebt.AddMoneyViewText3");
    this._equipAddMoneyBt = ComponentFactory.Instance.creatComponentByStylename("equipDebt.AddMoneyViewBtn");
    this._equipAddMoneyBt.visible = true;
    this._cartScroll = ComponentFactory.Instance.creatComponentByStylename("equipDebt.AddMoneyViewScroll");
    this._cartScroll.setView(this._cartList);
    this._cartScroll.vScrollProxy = ScrollPanel.ON;
    this._cartList.spacing = 5;
    this._cartList.strictSize = 80;
    this._cartList.isReverAdd = true;
    this.addToContent(this._bg);
    this.addToContent(this._innerBg1);
    this.addToContent(this._innerBg);
    this.addToContent(this._cartScroll);
    this.addToContent(this._equipAddMoneyBt);
    this.addToContent(this._commodityNumberText);
    this.addToContent(this._commodityPricesText1);
    this.addToContent(this._commodityPricesText2);
    this.addToContent(this._commodityPricesText3);
    this.setEvent();
    this.updataText();
  }

  set Equiplist(param1: any[]) {
    var _loc3_: EquipAddMoneyItem = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new EquipAddMoneyItem();
      _loc3_.info = param1[_loc2_];
      this._cartList.addChild(_loc3_);
      _loc3_.addEventListener(_loc3_.CLOSE, $m(this, "closeItem"));
      _loc3_.addEventListener(_loc3_.CHANG, $m(this, "chageItem"));
      _loc2_++;
    }
    this._cartScroll.invalidateViewport();
    this.updataText();
  }

  closeItem(param1: Event): void {
    this._cartList.removeChild((param1.currentTarget as EquipAddMoneyItem));
    this.updataText();
  }

  chageItem(param1: Event): void {
    this.updataText();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.NONE_BLOCKGOUND);
  }

  updataText(): void {
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc1_: number = this._cartList.numChildren;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    while (_loc5_ < this._cartList.numChildren) {
      _loc6_ = (this._cartList.getChildAt(_loc5_) as EquipAddMoneyItem).shopID;
      _loc7_ = (this._cartList.getChildAt(_loc5_) as EquipAddMoneyItem).getshopInfo(0).getItemPrice(_loc6_).moneyValue;
      _loc8_ = (this._cartList.getChildAt(_loc5_) as EquipAddMoneyItem).getshopInfo(0).getItemPrice(_loc6_).giftValue;
      _loc9_ = (this._cartList.getChildAt(_loc5_) as EquipAddMoneyItem).getshopInfo(0).getItemPrice(_loc6_).medalValue;
      _loc2_ += _loc7_;
      _loc3_ += _loc8_;
      _loc4_ += _loc9_;
      _loc5_++;
    }
    this._commodityNumberText.text = _loc1_.toString();
    this._commodityPricesText1.text = _loc2_.toString();
    this._commodityPricesText2.text = _loc3_.toString();
    this._commodityPricesText3.text = _loc4_.toString();
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._equipAddMoneyBt.addEventListener(MouseEvent.CLICK, $m(this, "clickAddMoneyBt"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._equipAddMoneyBt.removeEventListener(MouseEvent.CLICK, $m(this, "clickAddMoneyBt"));
  }

  onFrameResponse(param1: FrameEvent): void {
    EquipDebtManager.Instance.dispose();
  }

  clickAddMoneyBt(param1: MouseEvent): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: any[] = new Array();
    var _loc3_: number = 0;
    while (_loc3_ < this._cartList.numChildren) {
      _loc4_ = (this._cartList.getChildAt(_loc3_) as EquipAddMoneyItem).info.BagType;
      _loc5_ = (this._cartList.getChildAt(_loc3_) as EquipAddMoneyItem).info.Place;
      _loc6_ = (this._cartList.getChildAt(_loc3_) as EquipAddMoneyItem).getshopInfo(0).GoodsID;
      _loc7_ = (this._cartList.getChildAt(_loc3_) as EquipAddMoneyItem).shopID;
      _loc2_.push([_loc4_, _loc5_, _loc6_, _loc7_, false]);
      _loc3_++;
    }
    SocketManager.Instance.out.sendGoodsContinue(_loc2_);
    EquipDebtManager.Instance.dispose();
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._cartScroll.dispose();
  }

}
$class(EquipAddMoneyFrame, "equipDebt.view.EquipAddMoneyFrame", {
  fields(this: EquipAddMoneyFrame) {
    this._bg ??= null;
    this._innerBg1 ??= null;
    this._innerBg ??= null;
    this._commodityNumberText ??= null;
    this._commodityPricesText1 ??= null;
    this._commodityPricesText2 ??= null;
    this._commodityPricesText3 ??= null;
    this._equipAddMoneyBt ??= null;
    this._cartScroll ??= null;
    this._cartList ??= null;
  },
  describe: "a:Equiplist:Array:writeonly",
});
