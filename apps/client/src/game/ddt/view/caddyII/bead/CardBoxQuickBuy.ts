// Gerado de `ddt/view/caddyII/bead/CardBoxQuickBuy.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { QuickBuyItem } from "./QuickBuyItem";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { EquipType } from "../../../data/EquipType";
import { PositionUtils } from "../../../utils/PositionUtils";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { NumberSelecter } from "../../../command/NumberSelecter";
import { ShopManager } from "../../../manager/ShopManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../../manager/SoundManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { AlertManager } from "../../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { SocketManager } from "../../../manager/SocketManager";
import { LeavePageManager } from "../../../manager/LeavePageManager";
import type { Image } from "../../../../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";

export class CardBoxQuickBuy extends BaseAlerFrame {
  declare _item: QuickBuyItem;
  declare _font1: Image;
  declare _font2: Image;
  declare _moneyBG: Image;
  declare _moneyTxt: FilterFrameText;
  declare _money: number;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy");
    _loc1_.submitLabel = LanguageMgr.GetTranslation("store.view.shortcutBuy.buyBtn");
    _loc1_.showCancel = false;
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this._item = new QuickBuyItem();
    this._item.itemID = EquipType.MYSTICAL_CARDBOX;
    PositionUtils.setPos(this._item, "cardBoxQuickBuy.pos");
    this._item.count = 1;
    this._font1 = ComponentFactory.Instance.creatComponentByStylename("bead.quickFont1");
    PositionUtils.setPos(this._font1, "cardBoxQuickBuy.font1pos");
    this._font2 = ComponentFactory.Instance.creatComponentByStylename("bead.quickFont2");
    PositionUtils.setPos(this._font2, "cardBoxQuickBuy.font2pos");
    this._moneyBG = ComponentFactory.Instance.creatComponentByStylename("bead.quickMoneyBG");
    PositionUtils.setPos(this._moneyBG, "cardBoxQuickBuy.moneyBGpos");
    this._moneyTxt = ComponentFactory.Instance.creatComponentByStylename("bead.moneyTxt");
    PositionUtils.setPos(this._moneyTxt, "cardBoxQuickBuy.moneyTxtpos");
    this.addToContent(this._item);
    this.addToContent(this._font1);
    this.addToContent(this._font2);
    this.addToContent(this._moneyBG);
    this.addToContent(this._moneyTxt);
    this._numberChange(null);
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._item.removeEventListener(Event.CHANGE, $m(this, "_numberChange"));
    this._item.removeEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
    this._item.addEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._item.addEventListener(Event.CHANGE, $m(this, "_numberChange"));
    this._item.addEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
    this._item.addEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
  }

  _numberChange(param1: Event): void {
    this.money = this._item.count * ShopManager.Instance.getMoneyShopItemByTemplateID(this._item.info.TemplateID).getItemPrice(1).moneyValue;
  }

  _numberEnter(param1: Event): void {
    if (this.money > 0) {
      this.buy();
      ObjectUtils.disposeObject(this);
    }
    else {
      this._showTip();
    }
  }

  _numberClose(param1: Event): void {
    ObjectUtils.disposeObject(this);
  }

  set money(param1: number) {
    param1 |= 0;
    this._money = param1;
    this._moneyTxt.text = String(this._money);
  }

  get money(): number {
    return this._money;
  }

  _response(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (this.money > 0) {
        if (PlayerManager.Instance.Self.Money < this.money) {
          ObjectUtils.disposeObject(this);
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
          _loc2_.moveEnable = false;
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
          return;
        }
        this.buy();
        ObjectUtils.disposeObject(this);
      }
      else {
        this._showTip();
      }
    }
    else {
      ObjectUtils.disposeObject(this);
    }
  }

  _showTip(): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bead.quickNumber"));
  }

  buy(): void {
    var _loc1_: any[] = [];
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    var _loc4_: any[] = [];
    var _loc5_: any[] = [];
    var _loc6_: any[] = [];
    var _loc7_: number = 0;
    while (_loc7_ < this._item.count) {
      _loc1_.push(ShopManager.Instance.getMoneyShopItemByTemplateID(this._item.info.TemplateID).GoodsID);
      _loc2_.push(1);
      _loc3_.push("");
      _loc4_.push(false);
      _loc5_.push("");
      _loc6_.push(-1);
      _loc7_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc1_, _loc2_, _loc3_, _loc6_, _loc4_, _loc5_, 5);
  }

  _responseI(param1: FrameEvent): void {
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.showFillFrame();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  dispose(): void {
    this.removeEvent();
    if (this._item) {
      ObjectUtils.disposeObject(this._item);
    }
    this._item = null;
    if (this._font1) {
      ObjectUtils.disposeObject(this._font1);
    }
    this._font1 = null;
    if (this._font2) {
      ObjectUtils.disposeObject(this._font2);
    }
    this._font2 = null;
    if (this._moneyBG) {
      ObjectUtils.disposeObject(this._moneyBG);
    }
    this._moneyBG = null;
    if (this._moneyTxt) {
      ObjectUtils.disposeObject(this._moneyTxt);
    }
    this._moneyTxt = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardBoxQuickBuy, "ddt.view.caddyII.bead.CardBoxQuickBuy", {
  fields(this: CardBoxQuickBuy) {
    this._item ??= null;
    this._font1 ??= null;
    this._font2 ??= null;
    this._moneyBG ??= null;
    this._moneyTxt ??= null;
    this._money ??= 0;
  },
  describe: "a:money:int:readwrite",
});
