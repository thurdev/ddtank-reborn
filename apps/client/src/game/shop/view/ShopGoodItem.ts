// Gerado de `shop/view/ShopGoodItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ISelectable } from "../../com/pickgliss/ui/controls/ISelectable";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "./ShopItemCell";
import { TimelineMax } from "../../com/greensock/TimelineMax";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TweenEvent } from "../../com/greensock/events/TweenEvent";
import { TweenLite } from "../../com/greensock/TweenLite";
import { TweenMax } from "../../com/greensock/TweenMax";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { EquipType } from "../../ddt/data/EquipType";
import { LabyrinthFrame } from "../../labyrinth/view/LabyrinthFrame";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { Price } from "../../ddt/data/goods/Price";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ShopGiftsManager } from "../manager/ShopGiftsManager";
import { ShopBuyManager } from "../manager/ShopBuyManager";
import { ItemEvent } from "../../ddt/events/ItemEvent";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShopGoodItem extends Sprite {
  declare _payPaneGivingBtn: BaseButton;
  declare _payPaneBuyBtn: BaseButton;
  declare _payPaneGetBtn: BaseButton;
  declare _itemBg: ScaleFrameImage;
  declare _shopItemCellBg: Bitmap;
  declare _itemCell: ShopItemCell;
  declare _itemCellBtn: Sprite;
  declare _itemCountTxt: FilterFrameText;
  declare _itemNameTxt: FilterFrameText;
  declare _itemPriceTxt: FilterFrameText;
  declare _labelIcon: ScaleFrameImage;
  declare _payType: ScaleFrameImage;
  declare _selected: boolean;
  declare _shopItemInfo: ShopItemInfo;
  declare _shopItemCellTypeBg: ScaleFrameImage;
  declare _timeline: TimelineMax;
  declare _isMouseOver: boolean;
  declare _lightMc: MovieClip;

  static readonly PAYTYPE_FREE: number = 1;
  static readonly PAYTYPE_GIFT: number = 3;
  static readonly PAYTYPE_MEDAL: number = 4;
  static readonly PAYTYPE_MONEY: number = 2;
  static readonly LIMIT_LABEL: number = 6;
  static readonly FREE_LIMIT_LABEL: number = 7;

  constructor() {
    super();
    $init(this);
    this.initContent();
    this.addEvent();
  }

  get payPaneGivingBtn(): BaseButton {
    return this._payPaneGivingBtn;
  }

  get payPaneBuyBtn(): BaseButton {
    return this._payPaneBuyBtn;
  }

  get payPaneGetBtn(): BaseButton {
    return this._payPaneGetBtn;
  }

  get itemBg(): ScaleFrameImage {
    return this._itemBg;
  }

  get itemCell(): ShopItemCell {
    return this._itemCell;
  }

  get itemCellBtn(): Sprite {
    return this._itemCellBtn;
  }

  initContent(): void {
    this._itemBg = ComponentFactory.Instance.creatComponentByStylename("shop.GoodItemBg");
    this._payType = ComponentFactory.Instance.creatComponentByStylename("shop.GoodPayTypeLabel");
    this._payType.mouseChildren = false;
    this._payType.mouseEnabled = false;
    this._payPaneGivingBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PayPaneGivingBtn");
    this._payPaneBuyBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PayPaneBuyBtn");
    this._payPaneGetBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PayPaneGetBtn");
    this._itemNameTxt = ComponentFactory.Instance.creatComponentByStylename("shop.GoodItemName");
    this._itemPriceTxt = ComponentFactory.Instance.creatComponentByStylename("shop.GoodItemPrice");
    this._itemCountTxt = ComponentFactory.Instance.creatComponentByStylename("shop.GoodItemCount");
    this._itemCell = this.creatItemCell();
    this._labelIcon = ComponentFactory.Instance.creatComponentByStylename("shop.GoodLabelIcon");
    this._labelIcon.mouseChildren = false;
    this._labelIcon.mouseEnabled = false;
    this._shopItemCellTypeBg = ComponentFactory.Instance.creatComponentByStylename("shop.ShopItemCellTypeBg");
    this._itemCellBtn = new Sprite();
    this._itemCellBtn.buttonMode = true;
    this._itemCellBtn.addChild(this._itemCell);
    this._itemCellBtn.addChild(this._shopItemCellTypeBg);
    this._itemBg.setFrame(1);
    this._labelIcon.setFrame(1);
    this._payType.setFrame(1);
    this.addChild(this._itemBg);
    this.addChild(this._payPaneBuyBtn);
    this.addChild(this._payPaneGetBtn);
    this.addChild(this._payType);
    this.addChild(this._itemCellBtn);
    this.addChild(this._labelIcon);
    this.addChild(this._itemNameTxt);
    this.addChild(this._itemPriceTxt);
    this.addChild(this._itemCountTxt);
    this._timeline = new TimelineMax();
    this._timeline.addEventListener(TweenEvent.COMPLETE, $m(this, "__timelineComplete"));
    var _loc1_: TweenLite = TweenLite.to(this._labelIcon, 0.25, { "alpha": 0, "y": "-30" });
    this._timeline.append(_loc1_);
    var _loc2_: TweenLite = TweenLite.to(this._itemCountTxt, 0.25, { "alpha": 0, "y": "-30" });
    this._timeline.append(_loc2_, -0.25);
    var _loc3_: TweenMax = TweenMax.from(this._shopItemCellTypeBg, 0.1, { "autoAlpha": 0, "y": "5" });
    this._timeline.append(_loc3_, -0.2);
    this._timeline.stop();
  }

  creatItemCell(): ShopItemCell {
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 75, 75);
    _loc1_.graphics.endFill();
    return $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
  }

  get shopItemInfo(): ShopItemInfo {
    return this._shopItemInfo;
  }

  set shopItemInfo(param1: ShopItemInfo) {
    if (this._shopItemInfo) {
      this._shopItemInfo.removeEventListener(Event.CHANGE, $m(this, "__updateShopItem"));
    }
    if (param1 == null) {
      this._shopItemInfo = null;
      this._itemCell.info = null;
    }
    else {
      this._shopItemInfo = param1;
      if (this._shopItemInfo) {
        PlayerManager.Instance.Self.removeEventListener(PlayerInfo.UPDATE_SHOP_FINALLY_TIME, $m(this, "updateGottenTime"));
      }
      this._itemCell.info = param1.TemplateInfo;
    }
    if (this._itemCell.info != null) {
      this._itemCell.visible = true;
      this._itemCellBtn.visible = true;
      this._itemCellBtn.buttonMode = true;
      this._payType.visible = true;
      this._itemPriceTxt.visible = true;
      this._itemNameTxt.visible = true;
      this._itemCountTxt.visible = true;
      this._payPaneGivingBtn.visible = true;
      this._payPaneBuyBtn.visible = true;
      this._payPaneGetBtn.visible = false;
      this._itemNameTxt.text = String(this._itemCell.info.Name);
      this.initPrice();
      if (this._shopItemInfo.ShopID == 1) {
        this._itemBg.setFrame(1);
      }
      else if (this._shopItemInfo.ShopID == 94) {
        this._itemBg.setFrame(4);
      }
      else {
        this._itemBg.setFrame(2);
      }
      if (EquipType.dressAble(this._shopItemInfo.TemplateInfo)) {
        this._shopItemCellTypeBg.setFrame(1);
      }
      else {
        this._shopItemCellTypeBg.setFrame(2);
      }
      this._labelIcon.visible = this._shopItemInfo.Label == 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      this._labelIcon.setFrame(this._shopItemInfo.Label);
      this._shopItemInfo.addEventListener(Event.CHANGE, $m(this, "__updateShopItem"));
      PlayerManager.Instance.Self.addEventListener(PlayerInfo.UPDATE_SHOP_FINALLY_TIME, $m(this, "updateGottenTime"));
      if (this._shopItemInfo.isFree && !LabyrinthFrame.flag) {
        this._payPaneGivingBtn.visible = false;
        this._payPaneBuyBtn.visible = false;
        this._payType.visible = false;
        this._itemPriceTxt.visible = false;
        this._itemCellBtn.buttonMode = false;
        this._payPaneGetBtn.visible = true;
        this.updateGottenTime();
      }
    }
    else {
      this._itemBg.setFrame(1);
      this._itemCellBtn.visible = false;
      this._labelIcon.visible = false;
      this._payType.visible = false;
      this._itemPriceTxt.visible = false;
      this._itemNameTxt.visible = false;
      this._itemCountTxt.visible = false;
      this._payPaneGivingBtn.visible = false;
      this._payPaneBuyBtn.visible = false;
      this._payPaneGetBtn.visible = false;
      PlayerManager.Instance.Self.removeEventListener(PlayerInfo.UPDATE_SHOP_FINALLY_TIME, $m(this, "updateGottenTime"));
    }
    this.updateCount();
  }

  setItemName(): void {
    if (this._itemCell.info != null) {
      if (this._itemCell.info.Name.length > 16) {
        this._itemNameTxt.text = this._itemCell.info.Name.substr(0, 16) + "...";
        return;
      }
      this._itemNameTxt.text = String(this._itemCell.info.Name);
    }
  }

  setItemCellSize(): void {
    this._payType.visible = false;
    this._itemCell.x = 1;
    this._itemCell.y = -2;
    this._itemCell.width = 72;
  }

  updateGottenTime(param1: Event = null): void {
    var _loc2_: Date = TimeManager.Instance.Now();
    var _loc3_: Date = PlayerManager.Instance.Self.shopFinallyGottenTime;
    if (_loc3_.fullYear == _loc2_.fullYear && _loc3_.month == _loc2_.month && _loc3_.date == _loc2_.date) {
      this._payPaneGetBtn.enable = false;
    }
    else {
      this._payPaneGetBtn.enable = true;
    }
  }

  __updateShopItem(param1: Event): void {
    this.updateCount();
  }

  checkType(): number {
    if (this._shopItemInfo) {
      return this._shopItemInfo.ShopID == 1 ? int(int(1)) : int(int(2));
    }
    return 1;
  }

  initPrice(): void {
    switch (this._shopItemInfo.getItemPrice(1).PriceType) {
      case Price.MONEY:
        this._payType.setFrame(ShopGoodItem.PAYTYPE_MONEY);
        this._itemPriceTxt.text = String(this._shopItemInfo.getItemPrice(1).moneyValue);
        break;
      case Price.GIFT:
        this._payType.setFrame(ShopGoodItem.PAYTYPE_GIFT);
        this._itemPriceTxt.text = String(this._shopItemInfo.getItemPrice(1).giftValue);
        this._payPaneGivingBtn.visible = false;
        break;
      case Price.MEDAL:
        this._payType.setFrame(ShopGoodItem.PAYTYPE_MEDAL);
        this._itemPriceTxt.text = String(this._shopItemInfo.getItemPrice(1).getOtherValue(EquipType.MEDAL));
        this._payPaneGivingBtn.visible = false;
        break;
      case Price.SCORE:
        this._payType.setFrame(ShopGoodItem.PAYTYPE_MEDAL);
        this._itemPriceTxt.text = String(this._shopItemInfo.getItemPrice(1).getOtherValue(EquipType.MEDAL));
        this._payPaneGivingBtn.visible = false;
    }
  }

  updateCount(): void {
    if (this._shopItemInfo) {
      if (this._shopItemInfo.Label && (this._shopItemInfo.Label == ShopGoodItem.LIMIT_LABEL || this._shopItemInfo.Label == ShopGoodItem.FREE_LIMIT_LABEL)) {
        if (this._itemBg && this._labelIcon && this._itemCountTxt) {
          this._itemCountTxt.text = String(this._shopItemInfo.LimitCount);
        }
      }
      else if (this._itemBg && this._labelIcon && this._itemCountTxt) {
        this._itemCountTxt.visible = false;
        this._itemCountTxt.text = "0";
      }
    }
  }

  addEvent(): void {
    this._payPaneBuyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
    this._payPaneGivingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
    this._payPaneGetBtn.addEventListener(MouseEvent.CLICK, $m(this, "__payPaneGetBtnClick"));
    this._itemCellBtn.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    this._itemCellBtn.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemMouseOver"));
    this._itemCellBtn.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemMouseOut"));
    this._itemBg.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemMouseOver"));
    this._itemBg.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemMouseOut"));
  }

  removeEvent(): void {
    this._payPaneBuyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
    this._payPaneGivingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__payPanelClick"));
    this._payPaneGetBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__payPaneGetBtnClick"));
    this._itemCellBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
    this._itemCellBtn.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemMouseOver"));
    this._itemCellBtn.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemMouseOut"));
    this._itemBg.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemMouseOver"));
    this._itemBg.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemMouseOut"));
  }

  __payPanelClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    if (this._shopItemInfo && this._shopItemInfo.LimitCount == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.countOver"));
      return;
    }
    if (this._shopItemInfo != null) {
      SoundManager.instance.play("008");
      if (param1.currentTarget == this._payPaneGivingBtn) {
        ShopGiftsManager.Instance.buy(this._shopItemInfo.GoodsID);
      }
      else {
        ShopBuyManager.Instance.buy(this._shopItemInfo.GoodsID);
      }
    }
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_SELECT, this._shopItemInfo, 0));
  }

  __payPanelGivingClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("AlertDialog.ErrotTip"));
  }

  __payPaneGetBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("shop.view.ShopRightView.getSimpleAlert.title"), LanguageMgr.GetTranslation("shop.view.ShopRightView.getSimpleAlert.msg"), "", LanguageMgr.GetTranslation("cancel"), true, false, false, 2);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_SELECT, this._shopItemInfo, 0));
  }

  __onResponse(param1: FrameEvent): void {
    var _loc3_: any[] = null;
    var _loc4_: any[] = null;
    var _loc5_: any[] = null;
    var _loc6_: any[] = null;
    var _loc7_: any[] = null;
    var _loc8_: number = 0;
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      _loc3_ = new Array();
      _loc4_ = new Array();
      _loc5_ = new Array();
      _loc6_ = new Array();
      _loc7_ = new Array();
      _loc8_ = 0;
      while (_loc8_ < 1) {
        _loc3_.push(this._shopItemInfo.GoodsID);
        _loc4_.push(1);
        _loc5_.push("");
        _loc6_.push("");
        _loc7_.push("");
        _loc8_++;
      }
      SocketManager.Instance.out.sendBuyGoods(_loc3_, _loc4_, _loc5_, _loc7_, _loc6_);
    }
  }

  __itemClick(param1: MouseEvent): void {
    if (!this._shopItemInfo) {
      return;
    }
    if (this._shopItemInfo.isFree) {
      return;
    }
    SoundManager.instance.play("008");
    if (this._shopItemInfo.LimitCount == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIModel.countOver"));
      return;
    }
    this.dispatchEvent(new ItemEvent(ItemEvent.ITEM_CLICK, this._shopItemInfo, 1));
  }

  __itemMouseOver(param1: MouseEvent): void {
    if (this._shopItemInfo && this._shopItemInfo.isFree) {
      return;
    }
    if (!this._itemCell.info) {
      return;
    }
    if (this._lightMc) {
      this.addChild(this._lightMc);
    }
    this.parent.addChild(this);
    this._isMouseOver = true;
    this._timeline.play();
  }

  __itemMouseOut(param1: MouseEvent): void {
    ObjectUtils.disposeObject(this._lightMc);
    if (this._shopItemInfo && this._shopItemInfo.isFree) {
      return;
    }
    if (!this._shopItemInfo) {
      return;
    }
    this._isMouseOver = false;
    this.__timelineComplete();
  }

  setItemLight(param1: MovieClip): void {
    if (this._lightMc == param1) {
      return;
    }
    this._lightMc = param1;
    this._lightMc.mouseChildren = false;
    this._lightMc.mouseEnabled = false;
    this._lightMc.x = 3;
    this._lightMc.y = 3;
    this._lightMc.gotoAndPlay(1);
  }

  __timelineComplete(param1: TweenEvent = null): void {
    if (this._timeline.currentTime < this._timeline.totalDuration) {
      return;
    }
    if (this._isMouseOver) {
      return;
    }
    this._timeline.reverse();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  set autoSelect(param1: boolean) {
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    this._itemBg.setFrame(!!this._selected ? int(int(3)) : int(int(this.checkType())));
  }

  dispose(): void {
    this.removeEvent();
    if (this._shopItemInfo) {
      this._shopItemInfo.removeEventListener(Event.CHANGE, $m(this, "__updateShopItem"));
    }
    ObjectUtils.disposeAllChildren(this);
    PlayerManager.Instance.Self.removeEventListener(PlayerInfo.UPDATE_SHOP_FINALLY_TIME, $m(this, "updateGottenTime"));
    this._timeline.removeEventListener(TweenEvent.COMPLETE, $m(this, "__timelineComplete"));
    this._timeline = null;
    ObjectUtils.disposeObject(this._lightMc);
    this._lightMc = null;
    ObjectUtils.disposeObject(this._itemBg);
    this._itemBg = null;
    ObjectUtils.disposeObject(this._shopItemCellBg);
    this._shopItemCellBg = null;
    ObjectUtils.disposeObject(this._itemCell);
    this._itemCell = null;
    ObjectUtils.disposeObject(this._shopItemCellTypeBg);
    this._shopItemCellTypeBg = null;
    this._itemCountTxt = null;
    this._itemNameTxt = null;
    this._itemPriceTxt = null;
    this._labelIcon = null;
    this._payType = null;
    this._itemCellBtn = null;
    this._shopItemInfo = null;
    this._payPaneGivingBtn = null;
    this._payPaneBuyBtn = null;
  }

}
$class(ShopGoodItem, "shop.view.ShopGoodItem", {
  implements: [ISelectable, Disposeable],
  fields(this: ShopGoodItem) {
    this._payPaneGivingBtn ??= null;
    this._payPaneBuyBtn ??= null;
    this._payPaneGetBtn ??= null;
    this._itemBg ??= null;
    this._shopItemCellBg ??= null;
    this._itemCell ??= null;
    this._itemCellBtn ??= null;
    this._itemCountTxt ??= null;
    this._itemNameTxt ??= null;
    this._itemPriceTxt ??= null;
    this._labelIcon ??= null;
    this._payType ??= null;
    this._selected ??= false;
    this._shopItemInfo ??= null;
    this._shopItemCellTypeBg ??= null;
    this._timeline ??= null;
    this._isMouseOver ??= false;
    this._lightMc ??= null;
  },
  describe: "a:payPaneGivingBtn:com.pickgliss.ui.controls::BaseButton:readonly;a:payPaneBuyBtn:com.pickgliss.ui.controls::BaseButton:readonly;a:payPaneGetBtn:com.pickgliss.ui.controls::BaseButton:readonly;a:itemBg:com.pickgliss.ui.image::ScaleFrameImage:readonly;a:itemCell:shop.view::ShopItemCell:readonly;a:itemCellBtn:flash.display::Sprite:readonly;a:shopItemInfo:ddt.data.goods::ShopItemInfo:readwrite;a:autoSelect:Boolean:writeonly;a:selected:Boolean:readwrite",
});
