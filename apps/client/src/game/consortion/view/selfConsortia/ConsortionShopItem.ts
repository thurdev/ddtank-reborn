// Gerado de `consortion/view/selfConsortia/ConsortionShopItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $vector } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BaseCell } from "../../../bagAndInfo/cell/BaseCell";
import { ConsortionShopItemBtn } from "./ConsortionShopItemBtn";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { EquipType } from "../../../ddt/data/EquipType";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";

export class ConsortionShopItem extends Sprite {
  declare _info: ShopItemInfo;
  declare _enable: boolean;
  declare _time: number;
  declare _bg: Bitmap;
  declare _cell: BaseCell;
  declare _limitCount: FilterFrameText;
  declare _nameTxt: FilterFrameText;
  declare _selfRichBg: Bitmap;
  declare _selfRichTxt: FilterFrameText;
  declare _btnArr: ConsortionShopItemBtn[];

  constructor(param1: boolean) {
    super();
    $init(this);
    this._enable = param1;
    this.initView();
  }

  get height(): number {
    return this._bg.height;
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consortion.shopItem.BG");
    this._nameTxt = ComponentFactory.Instance.creat("consortion.shopItem.name");
    this._selfRichBg = ComponentFactory.Instance.creatBitmap("asset.consortion.shop.selfRichOfferBg");
    this._selfRichTxt = ComponentFactory.Instance.creat("consortion.shop.selfRichOffer");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 48, 48);
    _loc1_.graphics.endFill();
    this._cell = new BaseCell(_loc1_);
    PositionUtils.setPos(this._cell, "consortion.shopItem.CellPos");
    this._limitCount = ComponentFactory.Instance.creatComponentByStylename("consortion.shopItem.limitCount");
    this.addChild(this._bg);
    this.addChild(this._cell);
    this.addChild(this._limitCount);
    this.addChild(this._nameTxt);
    this.addChild(this._selfRichBg);
    this._selfRichBg.visible = false;
    this.addChild(this._selfRichTxt);
    this._selfRichTxt.visible = false;
    this._btnArr = $vector(3, null);
    this.setFilters = this._enable;
    this._limitCount.visible = false;
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      if (this._btnArr[_loc1_]) {
        this._btnArr[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
      }
      _loc1_++;
    }
    if (this._info) {
      this._info.removeEventListener(Event.CHANGE, $m(this, "__limitChange"));
    }
  }

  __limitChange(param1: Event): void {
    this._limitCount.text = String(this._info.LimitCount);
  }

  set setFilters(param1: boolean) {
    if (param1) {
      this._bg.filters = null;
    }
    else {
      this._bg.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
  }

  set info(param1: ShopItemInfo) {
    if (this._info == param1 || !param1) {
      return;
    }
    if (this._info) {
      this._info.removeEventListener(Event.CHANGE, $m(this, "__limitChange"));
    }
    this._info = param1;
    this._info.addEventListener(Event.CHANGE, $m(this, "__limitChange"));
    this.upView();
  }

  set neededRich(param1: number) {
    param1 |= 0;
    this._selfRichTxt.text = String(param1);
  }

  upView(): void {
    this._cell.info = this._info.TemplateInfo;
    this._nameTxt.text = this._info.TemplateInfo.Name;
    this._limitCount.text = String(this._info.LimitCount);
    this._limitCount.visible = this._info.TemplateInfo.CategoryID == EquipType.NECKLACE ? (this._info.TemplateID == 14011 ? Boolean(Boolean(false)) : Boolean(Boolean(true))) : Boolean(Boolean(false));
    this._limitCount.visible = this._info.LimitCount > -1;
    this._selfRichBg.visible = true;
    this._selfRichTxt.visible = true;
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      if (this._info.getItemPrice(_loc1_ + 1).IsValid) {
        this._btnArr[_loc1_] = new ConsortionShopItemBtn();
        this.addChild(this._btnArr[_loc1_]);
        PositionUtils.setPos(this._btnArr[_loc1_], "consortion.shopItem.btnPos" + _loc1_);
        this._btnArr[_loc1_].setValue(this._info.getItemPrice(_loc1_ + 1).toString(), this._info.getTimeToString(_loc1_ + 1));
        this._btnArr[_loc1_].addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
      }
      _loc1_++;
    }
  }

  __clickHandler(param1: MouseEvent): void {
    var _loc3_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: ConsortionShopItemBtn = $as(param1.currentTarget, ConsortionShopItemBtn);
    this._time = this._btnArr.indexOf(_loc2_) + 1;
    if (this.checkMoney()) {
      _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.common.AddPricePanel.pay"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    }
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    if (_loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    ObjectUtils.disposeObject(_loc2_);
    _loc2_ = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (this._info) {
        this.sendConsortiaShop();
      }
    }
  }

  sendConsortiaShop(): void {
    var _loc1_: any[] = [this._info.GoodsID];
    var _loc2_: any[] = [this._time];
    var _loc3_: any[] = [""];
    var _loc4_: any[] = [false];
    var _loc5_: any[] = [""];
    var _loc6_: any[] = [-1];
    SocketManager.Instance.out.sendBuyGoods(_loc1_, _loc2_, _loc3_, _loc6_, _loc4_, _loc5_);
  }

  checkMoney(): boolean {
    var _loc1_: BaseAlerFrame = null;
    var _loc2_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return false;
    }
    if (this._info.LimitCount == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.countOver"));
      return false;
    }
    if (!this._enable) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.consortiashop.ConsortiaShopItem.checkMoney"));
      return false;
    }
    if (PlayerManager.Instance.Self.Gold < this._info.getItemPrice(this._time).goldValue) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      _loc1_.moveEnable = false;
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
      return false;
    }
    if (PlayerManager.Instance.Self.Money < this._info.getItemPrice(this._time).moneyValue) {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.consortia.consortiashop.ConsortiaShopItem.Money"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onNoMoneyResponse"));
      return false;
    }
    if (PlayerManager.Instance.Self.Offer < this._info.getItemPrice(this._time).gesteValue) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ConsortiaShopItem.gongXunbuzu"));
      return false;
    }
    return true;
  }

  __quickBuyResponse(param1: FrameEvent): void {
    var _loc3_: QuickBuyFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
    _loc2_.dispose();
    if (_loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    _loc2_ = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      _loc3_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      _loc3_.itemID = EquipType.GOLD_BOX;
      _loc3_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  __onNoMoneyResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onNoMoneyResponse"));
    _loc2_.disposeChildren = true;
    _loc2_.dispose();
    _loc2_ = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  dispose(): void {
    this.removeEvent();
    this._info = null;
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      if (this._btnArr[_loc1_]) {
        ObjectUtils.disposeObject(this._btnArr[_loc1_]);
      }
      this._btnArr[_loc1_] = null;
      _loc1_++;
    }
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._limitCount = null;
    this._cell = null;
    this._nameTxt = null;
    this._selfRichBg = null;
    this._selfRichTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ConsortionShopItem, "consortion.view.selfConsortia.ConsortionShopItem", {
  implements: [Disposeable],
  fields(this: ConsortionShopItem) {
    this._info ??= null;
    this._enable ??= false;
    this._time ??= 0;
    this._bg ??= null;
    this._cell ??= null;
    this._limitCount ??= null;
    this._nameTxt ??= null;
    this._selfRichBg ??= null;
    this._selfRichTxt ??= null;
    this._btnArr ??= null;
  },
  describe: "a:height:Number:readonly;a:setFilters:Boolean:writeonly;a:info:ddt.data.goods::ShopItemInfo:writeonly;a:neededRich:int:writeonly",
});
