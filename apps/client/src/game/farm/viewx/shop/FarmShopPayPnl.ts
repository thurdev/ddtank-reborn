// Gerado de `farm/viewx/shop/FarmShopPayPnl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ShopItemCell } from "../../../shop/view/ShopItemCell";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { ShopType } from "../../../ddt/data/ShopType";
import { Sprite } from "@ddt/flash/display/Sprite";
import { CellFactory } from "../../../bagAndInfo/cell/CellFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";

export class FarmShopPayPnl extends BaseAlerFrame {
  declare _addBtn: BaseButton;
  declare _removeBtn: BaseButton;
  declare _alertTips: FilterFrameText;
  declare _payNumtxt: TextInput;
  declare _payNumBg: DisplayObject;
  declare _shopPayItem: ShopItemCell;
  declare _cellBg: DisplayObject;
  declare _goodsID: number;
  declare _payNum: number;
  declare _alertTips2: FilterFrameText;
  declare _totalBg: Bitmap;
  declare _group: SelectedButtonGroup;
  declare _gold: SelectedCheckButton;
  declare _gift: SelectedCheckButton;
  declare _money: SelectedCheckButton;
  declare _spendValue: number;
  declare _shopItemInfo: ShopItemInfo;
  declare _shopType: number;
  declare _myCreditTxt: FilterFrameText;
  declare _myCreditNum: FilterFrameText;

  static readonly GOLD: number = 0;
  static readonly GIFT: number = 1;
  static readonly MONEY: number = 2;
  static readonly MaxNum: number = 50;

  constructor() {
    super();
    this.moveEnable = false;
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.showCancel = false;
    _loc1_.submitLabel = LanguageMgr.GetTranslation("ddt.farms.shopPayButton");
    _loc1_.title = LanguageMgr.GetTranslation("ddt.farms.shopPayTitle");
    _loc1_.bottomGap = 33;
    this.info = _loc1_;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._payNumBg = ComponentFactory.Instance.creat("farm.shop.payPanelInputBg");
    this.addToContent(this._payNumBg);
    this._addBtn = ComponentFactory.Instance.creatComponentByStylename("farm.shop.shopUpButton");
    this.addToContent(this._addBtn);
    this._removeBtn = ComponentFactory.Instance.creatComponentByStylename("farm.shop.shopDownButton");
    this.addToContent(this._removeBtn);
    this._totalBg = ComponentFactory.Instance.creatBitmap("assets.farmShop.payBg");
    this.addToContent(this._totalBg);
    this._alertTips = ComponentFactory.Instance.creatComponentByStylename("farm.text.shopPayAlertTips");
    this.addToContent(this._alertTips);
    this._alertTips2 = ComponentFactory.Instance.creatComponentByStylename("farm.text.shopPayAlertTips2");
    this.addToContent(this._alertTips2);
    this._payNumtxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.shopPayNumInput");
    this.addToContent(this._payNumtxt);
    this._payNumtxt.textField.restrict = "0-9";
    this._payNumtxt.text = "1";
    this._payNum = 1;
    this._cellBg = ComponentFactory.Instance.creat("asset.farm.baseImage5");
    PositionUtils.setPos(this._cellBg, "farm.shopPayCell.point");
    this.addToContent(this._cellBg);
    this._gold = ComponentFactory.Instance.creatComponentByStylename("farm.shopPayView.gold");
    this._gift = ComponentFactory.Instance.creatComponentByStylename("farm.shopPayView.gift");
    this._money = ComponentFactory.Instance.creatComponentByStylename("farm.shopPayView.money");
    this._group = new SelectedButtonGroup();
    this._group.addSelectItem(this._gold);
    this._group.addSelectItem(this._gift);
    this._group.addSelectItem(this._money);
    this.addToContent(this._gold);
    this.addToContent(this._gift);
    this.addToContent(this._money);
    this._alertTips.text = LanguageMgr.GetTranslation("ddt.farms.shopPayAlert");
  }

  set goodsID(param1: number) {
    param1 |= 0;
    var _loc2_: number = 0;
    if (this._shopPayItem) {
      this._shopPayItem.dispose();
    }
    this._goodsID = param1;
    this._shopItemInfo = ShopManager.Instance.getShopItemByGoodsID(this._goodsID);
    if (!this._shopItemInfo) {
      this._shopItemInfo = ShopManager.Instance.getGoodsByTemplateID(this._goodsID);
    }
    this._shopPayItem = this.creatItemCell();
    PositionUtils.setPos(this._shopPayItem, "farm.shopPayCell.point");
    this._shopPayItem.cellSize = 54;
    this._shopPayItem.info = this._shopItemInfo.TemplateInfo;
    this.addToContent(this._shopPayItem);
    this._gold.enable = false;
    this._gift.enable = false;
    this._money.enable = false;
    this._gold.text = LanguageMgr.GetTranslation("gold");
    this._gift.text = LanguageMgr.GetTranslation("ddtMoney");
    this._money.text = LanguageMgr.GetTranslation("money");
    if (this._shopItemInfo) {
      _loc2_ = 1;
      if (this._shopItemInfo.getItemPrice(_loc2_).goldValue) {
        this._gold.enable = true;
        this._group.selectIndex = FarmShopPayPnl.GOLD;
      }
      if (this._shopItemInfo.getItemPrice(_loc2_).giftValue) {
        this._gift.enable = true;
        this._group.selectIndex = FarmShopPayPnl.GIFT;
      }
      if (this._shopItemInfo.getItemPrice(_loc2_).moneyValue) {
        this._money.enable = true;
        this._group.selectIndex = FarmShopPayPnl.MONEY;
      }
    }
    this.alertMoney();
  }

  alertMoney(): void {
    var _loc1_: string = "";
    if (this._shopType == ShopType.FARM_PETEGG_TYPE) {
      this._spendValue = this._shopItemInfo.getItemPrice(1).ddtPetScoreValue * this._payNum;
      this._alertTips2.text = String(this._spendValue) + " " + LanguageMgr.GetTranslation("ddt.farm.petScore");
      return;
    }
    switch (this._group.selectIndex) {
      case FarmShopPayPnl.MONEY:
        this._spendValue = this._shopItemInfo.getItemPrice(1).moneyValue * this._payNum;
        _loc1_ = String(this._spendValue) + LanguageMgr.GetTranslation("money");
        break;
      case FarmShopPayPnl.GOLD:
        this._spendValue = this._shopItemInfo.getItemPrice(1).goldValue * this._payNum;
        _loc1_ = String(this._spendValue) + LanguageMgr.GetTranslation("gold");
        break;
      case FarmShopPayPnl.GIFT:
        this._spendValue = this._shopItemInfo.getItemPrice(1).giftValue * this._payNum;
        _loc1_ = String(this._spendValue) + LanguageMgr.GetTranslation("gift");
    }
    this._alertTips2.text = _loc1_;
  }

  creatItemCell(): ShopItemCell {
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 75, 75);
    _loc1_.graphics.endFill();
    return $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
  }

  initEvent(): void {
    this._addBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectPayNum"));
    this._removeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectPayNum"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this._payNumtxt.addEventListener(Event.CHANGE, $m(this, "__txtInputCheck"));
    this._group.addEventListener(Event.CHANGE, $m(this, "__selectedChange"));
  }

  removeEvent(): void {
    this._addBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectPayNum"));
    this._removeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectPayNum"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    this._payNumtxt.removeEventListener(Event.CHANGE, $m(this, "__txtInputCheck"));
    this._group.addEventListener(Event.CHANGE, $m(this, "__selectedChange"));
  }

  set shopType(param1: number) {
    param1 |= 0;
    this._shopType = param1;
    if (param1 == ShopType.FARM_PETEGG_TYPE) {
      this.isPetSocrePay();
    }
    this.alertMoney();
  }

  isPetSocrePay(): void {
    this._gold.visible = false;
    this._gift.visible = false;
    this._money.visible = false;
    this._myCreditTxt = ComponentFactory.Instance.creatComponentByStylename("farm.text.myCreditTxt");
    this._myCreditNum = ComponentFactory.Instance.creatComponentByStylename("farm.text.myCreditNum");
    this.info.title = LanguageMgr.GetTranslation("ddt.farm.affirmExchange");
    this._myCreditTxt.text = LanguageMgr.GetTranslation("ddt.farm.possessScore");
    this._myCreditNum.text = String(PlayerManager.Instance.Self.petScore) + " " + LanguageMgr.GetTranslation("ddt.farm.petScore");
    this.addToContent(this._myCreditTxt);
    this.addToContent(this._myCreditNum);
    this.height = 235;
    this._alertTips2.y = 136;
    this._alertTips.y = 136;
    this._totalBg.y = 130;
  }

  __selectedChange(param1: Event): void {
    SoundManager.instance.play("008");
    this.alertMoney();
  }

  __txtInputCheck(param1: Event): void {
    this._payNum = int(parseInt(this._payNumtxt.text));
    this.checkInput();
    this.alertMoney();
  }

  checkInput(): void {
    if (this._payNum <= 1) {
      this._payNum = 1;
    }
    else if (this._payNum > FarmShopPayPnl.MaxNum) {
      this._payNum = FarmShopPayPnl.MaxNum;
    }
    this._payNumtxt.text = this._payNum.toString();
  }

  __framePesponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (this._shopItemInfo) {
          if (this._shopType == ShopType.FARM_PETEGG_TYPE) {
            this.sendFarmShopCreditPay();
          }
          else {
            this.sendFarmShop();
          }
        }
    }
  }

  sendFarmShopCreditPay(): void {
    var _loc1_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.petScore < this._spendValue) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("ddt.farm.scoreNotEnough"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND, null, "farmSimpleAlertOne", 60, false);
      _loc1_.moveEnable = false;
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
      _loc1_.titleOuterRectPosString = "155,12,5";
      return;
    }
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    var _loc4_: any[] = [];
    var _loc5_: any[] = [];
    var _loc6_: any[] = [];
    var _loc7_: any[] = [];
    var _loc8_: number = 0;
    while (_loc8_ < this._payNum) {
      _loc2_.push(this._shopItemInfo.GoodsID);
      _loc3_.push(1);
      _loc4_.push("");
      _loc5_.push(false);
      _loc6_.push("");
      _loc7_.push(-1);
      _loc8_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc2_, _loc3_, _loc4_, _loc7_, _loc5_, _loc6_);
    this.dispose();
  }

  sendFarmShop(): void {
    var _loc1_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    switch (this._group.selectIndex) {
      case FarmShopPayPnl.MONEY:
        if (PlayerManager.Instance.Self.Money < this._spendValue) {
          _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.content"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND, null, "farmSimpleAlertOne", 60, false);
          _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
          _loc1_.titleOuterRectPosString = "162,10,5";
          return;
        }
        break;
      case FarmShopPayPnl.GOLD:
        if (PlayerManager.Instance.Self.Gold < this._spendValue) {
          _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND, null, "farmSimpleAlert", 60, false);
          _loc1_.moveEnable = false;
          _loc1_.titleOuterRectPosString = "184,10,5";
          _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
          return;
        }
        break;
      case FarmShopPayPnl.GIFT:
    }
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    var _loc4_: any[] = [];
    var _loc5_: any[] = [];
    var _loc6_: any[] = [];
    var _loc7_: any[] = [];
    var _loc8_: number = 0;
    while (_loc8_ < this._payNum) {
      _loc2_.push(this._shopItemInfo.GoodsID);
      _loc3_.push(1);
      _loc4_.push("");
      _loc5_.push(false);
      _loc6_.push("");
      _loc7_.push(-1);
      _loc8_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc2_, _loc3_, _loc4_, _loc7_, _loc5_, _loc6_);
    this.dispose();
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      if (this._shopType == ShopType.FARM_PETEGG_TYPE) {
        _loc2_.dispose();
        this.dispose();
        return;
      }
      switch (this._group.selectIndex) {
        case FarmShopPayPnl.MONEY:
          LeavePageManager.leaveToFillPath();
          break;
        case FarmShopPayPnl.GOLD:
          this.okFastPurchaseGold();
          break;
        case FarmShopPayPnl.GIFT:
      }
    }
    _loc2_.dispose();
    this.dispose();
  }

  okFastPurchaseGold(): void {
    var _loc1_: QuickBuyFrame = ComponentFactory.Instance.creatComponentByStylename("ddtcore.QuickFrame");
    _loc1_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    _loc1_.itemID = EquipType.GOLD_BOX;
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __selectPayNum(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._addBtn:
        ++this._payNum;
        break;
      case this._removeBtn:
        if (this._payNum < 1) {
          this._payNum == 1;
        }
        else {
          --this._payNum;
        }
    }
    this.checkInput();
    this.alertMoney();
  }

  dispose(): void {
    this.removeEvent();
    if (this._addBtn) {
      ObjectUtils.disposeObject(this._addBtn);
      this._addBtn = null;
    }
    if (this._cellBg) {
      ObjectUtils.disposeObject(this._cellBg);
      this._cellBg = null;
    }
    if (this._shopPayItem) {
      ObjectUtils.disposeObject(this._shopPayItem);
      this._shopPayItem = null;
    }
    if (this._payNumBg) {
      ObjectUtils.disposeObject(this._payNumBg);
      this._payNumBg = null;
    }
    if (this._payNumtxt) {
      ObjectUtils.disposeObject(this._payNumtxt);
      this._payNumtxt = null;
    }
    if (this._myCreditTxt) {
      ObjectUtils.disposeObject(this._myCreditTxt);
      this._myCreditTxt = null;
    }
    if (this._myCreditNum) {
      ObjectUtils.disposeObject(this._myCreditNum);
      this._myCreditNum = null;
    }
    if (this._alertTips) {
      ObjectUtils.disposeObject(this._alertTips);
      this._alertTips = null;
    }
    if (this._removeBtn) {
      ObjectUtils.disposeObject(this._removeBtn);
      this._removeBtn = null;
    }
    if (this._money) {
      ObjectUtils.disposeObject(this._money);
      this._money = null;
    }
    if (this._gift) {
      ObjectUtils.disposeObject(this._gift);
      this._gift = null;
    }
    if (this._gold) {
      ObjectUtils.disposeObject(this._gold);
      this._gold = null;
    }
    if (this._group) {
      ObjectUtils.disposeObject(this._group);
      this._group = null;
    }
    if (this._totalBg) {
      ObjectUtils.disposeObject(this._totalBg);
      this._totalBg = null;
    }
    if (this._alertTips2) {
      ObjectUtils.disposeObject(this._alertTips2);
      this._alertTips2 = null;
    }
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmShopPayPnl, "farm.viewx.shop.FarmShopPayPnl", {
  fields(this: FarmShopPayPnl) {
    this._addBtn ??= null;
    this._removeBtn ??= null;
    this._alertTips ??= null;
    this._payNumtxt ??= null;
    this._payNumBg ??= null;
    this._shopPayItem ??= null;
    this._cellBg ??= null;
    this._goodsID ??= 0;
    this._payNum = 1;
    this._alertTips2 ??= null;
    this._totalBg ??= null;
    this._group ??= null;
    this._gold ??= null;
    this._gift ??= null;
    this._money ??= null;
    this._spendValue ??= 0;
    this._shopItemInfo ??= null;
    this._shopType ??= 0;
    this._myCreditTxt ??= null;
    this._myCreditNum ??= null;
  },
  describe: "a:goodsID:int:writeonly;a:shopType:int:writeonly",
});
