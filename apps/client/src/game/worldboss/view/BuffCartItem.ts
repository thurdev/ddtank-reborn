// Gerado de `worldboss/view/BuffCartItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopPlayerCell } from "../../shop/view/ShopPlayerCell";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { WorldBossManager } from "../WorldBossManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { WorldBossRoomView } from "./WorldBossRoomView";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import type { WorldBossBuffInfo } from "../model/WorldBossBuffInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Image } from "../../com/pickgliss/ui/image/Image";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BitmapLoader } from "../../com/pickgliss/loader/BitmapLoader";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class BuffCartItem extends Sprite {
  declare _buffInfo: WorldBossBuffInfo;
  declare _bg: DisplayObject;
  declare _itemCellBg: DisplayObject;
  declare _verticalLine: Image;
  declare _itemName: FilterFrameText;
  declare _description: FilterFrameText;
  declare _cell: ShopPlayerCell;
  declare _buffIconLoader: BitmapLoader;
  declare _buffIcon: Bitmap;
  declare _payPaneBuyBtn: BaseButton;
  declare _itemPrice: FilterFrameText;
  declare _moneyBitmap: Bitmap;
  declare _isBuyText: FilterFrameText;
  declare _autoBuySelectedBtn: SelectedCheckButton;
  declare _isAlreadyBuy: boolean;
  declare _isAllSelected: boolean;

  constructor() {
    super();
    $init(this);
    this.drawBackground();
    this.drawNameField();
    this.drawCellField();
    this.init();
    this.addEvent();
  }

  drawBackground(): void {
    //         this._bg = ComponentFactory.Instance.creatComponentByStylename("ddtshop.CartItemBg");
    this._itemCellBg = ComponentFactory.Instance.creat("ddtshop.CartItemCellBg");
    this._verticalLine = ComponentFactory.Instance.creatComponentByStylename("ddtshop.VerticalLine");
    //         addChild(this._bg);
    this.addChild(this._verticalLine);
    this.addChild(this._itemCellBg);
  }

  drawNameField(): void {
    this._itemName = ComponentFactory.Instance.creatComponentByStylename("worldboss.buffCartItemName");
    this._description = ComponentFactory.Instance.creatComponentByStylename("worldboss.buffCartDescription");
    this.addChild(this._itemName);
    this.addChild(this._description);
  }

  drawCellField(): void {
    this._cell = $as(CellFactory.instance.createShopCartItemCell(), ShopPlayerCell);
    this._cell.x = 10;
    this._cell.y = 10;
    //         PositionUtils.setPos(this._cell,"ddtshop.CartItemCellPoint");
    this.addChild(this._cell);
  }

  init(): void {
    this._payPaneBuyBtn = ComponentFactory.Instance.creatComponentByStylename("ddtshop.PayPaneBuyBtn");
    PositionUtils.setPos(this._payPaneBuyBtn, "worldboss.buffCartItem.bugBtn");
    this.addChild(this._payPaneBuyBtn);
    this._moneyBitmap = ComponentFactory.Instance.creatBitmap("asset.shop.PayPanelMoneyIcon");
    PositionUtils.setPos(this._moneyBitmap, "worldboss.buffCartItem.moneyBitmapPos");
    this.addChild(this._moneyBitmap);
    this._itemPrice = ComponentFactory.Instance.creatComponentByStylename("worldboss.buff.price");
    this.addChild(this._itemPrice);
    this._isBuyText = ComponentFactory.Instance.creatComponentByStylename("worldbossBuffIsBuyText");
    this._isBuyText.text = LanguageMgr.GetTranslation("worldboss.buyBuff.haveBuy");
    this.addChild(this._isBuyText);
    this._isBuyText.visible = false;
    this._autoBuySelectedBtn = ComponentFactory.Instance.creatComponentByStylename("worldbossAutoBuySelected");
    this._autoBuySelectedBtn.text = LanguageMgr.GetTranslation("worldboss.buyBuff.autoBuy");
    this.addChild(this._autoBuySelectedBtn);
  }

  updateStatus(): void {
    var _loc1_: number = 0;
    while (_loc1_ < WorldBossManager.Instance.bossInfo.myPlayerVO.buffs.length) {
      if (this.buffID == WorldBossManager.Instance.bossInfo.myPlayerVO.buffs[_loc1_]) {
        this.changeStatusBuy();
        return;
      }
      _loc1_++;
    }
  }

  _buffIconComplete(param1: LoaderEvent): void {
    if (param1.loader.isSuccess) {
      param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "_buffIconComplete"));
      ObjectUtils.disposeObject(this._buffIcon);
      this._buffIcon = null;
      this._buffIcon = $as(param1.loader.content, Bitmap);
      this.addChild(this._buffIcon);
      PositionUtils.setPos(this._buffIcon, "worldboss.buffCartItem.Iconpos");
      this._buffIcon.height = 60;
      this._buffIcon.width = 60;
    }
  }

  addEvent(): void {
    this._autoBuySelectedBtn.addEventListener(Event.SELECT, $m(this, "__autoBuyBuff"));
    this._payPaneBuyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__payBuyBuff"));
  }

  __autoBuyBuff(param1: Event): void {
    var _loc2_: BaseAlerFrame = null;
    var _loc3_: BaseAlerFrame = null;
    if (this._autoBuySelectedBtn.selected) {
      if (PlayerManager.Instance.Self.Money < this._buffInfo.price) {
        _loc3_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc3_.moveEnable = false;
        _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
        this._autoBuySelectedBtn.selected = false;
        WorldBossManager.Instance.isBuyBuffAlert = false;
        return;
      }
      if (WorldBossManager.Instance.isBuyBuffAlert) {
        this.autoBuy();
        return;
      }
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("worldboss.buyBuff.autoBuyConfirm"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    }
    else {
      WorldBossManager.Instance.autoBuyBuffs.remove(this._buffInfo.ID);
    }
    this.dispatchEvent(new Event(Event.SELECT));
  }

  __onResponse(param1: FrameEvent): void {
    WorldBossManager.Instance.isBuyBuffAlert = true;
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
        WorldBossManager.Instance.isBuyBuffAlert = false;
        this._autoBuySelectedBtn.selected = false;
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.autoBuy();
    }
    (param1.currentTarget as Frame).dispose();
  }

  autoBuy(): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      this._autoBuySelectedBtn.selected = false;
      WorldBossManager.Instance.isBuyBuffAlert = false;
      return;
    }
    WorldBossManager.Instance.autoBuyBuffs.add(this._buffInfo.ID, this._buffInfo);
    this.dispatchEvent(new Event(Event.SELECT));
  }

  removeEvent(): void {
    this._autoBuySelectedBtn.removeEventListener(Event.SELECT, $m(this, "__autoBuyBuff"));
    this._payPaneBuyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__payBuyBuff"));
  }

  __selectedBuff(param1: Event): void {
    if (this._isAllSelected) {
      this._isAllSelected = false;
      return;
    }
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(Event.SELECT));
  }

  selected(param1: boolean): void {
    this._isAllSelected = true;
    this._autoBuySelectedBtn.selected = param1;
  }

  __payBuyBuff(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    var _loc3_: number = 0;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: ItemTemplateInfo = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._buffInfo.costID == -1) {
      if (PlayerManager.Instance.Self.Money >= this._buffInfo.price) {
        SocketManager.Instance.out.sendBuyWorldBossBuff([this._buffInfo.ID]);
      }
      else {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
      }
    }
    else {
      _loc3_ = 0;
      for (_loc4_ of $each(PlayerManager.Instance.Self.PropBag.findItemsByTempleteID(this._buffInfo.costID))) {
        _loc3_ += _loc4_.Count;
      }
      if (_loc3_ >= this._buffInfo.price) {
        SocketManager.Instance.out.sendBuyWorldBossBuff([this._buffInfo.ID]);
      }
      else {
        _loc5_ = ItemManager.Instance.getTemplateById(this._buffInfo.costID);
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("worldboss.buyBuff.lackItem", _loc5_.Name));
      }
    }
  }

  _responseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  set buffItemInfo(param1: WorldBossBuffInfo) {
    var _loc2_: ItemTemplateInfo = null;
    this._buffInfo = param1;
    this._itemName.text = this._buffInfo.name;
    this._description.text = this._buffInfo.decription;
    if (this._buffInfo.costID == -1) {
      this._itemPrice.text = LanguageMgr.GetTranslation("worldboss.buyBuff.eachMoney", this._buffInfo.price.toString(), "1");
    }
    else {
      _loc2_ = ItemManager.Instance.getTemplateById(this._buffInfo.costID);
      this._itemPrice.text = LanguageMgr.GetTranslation("worldboss.buyBuff.eachItem", this._buffInfo.price.toString(), _loc2_.Name, "1");
      PositionUtils.setPos(this._itemPrice, "worldboss.buffCartItem.costItemMoneyTxt");
      this._moneyBitmap.visible = false;
    }
    this._buffIconLoader = LoaderManager.Instance.creatLoader(WorldBossRoomView.getImagePath(this._buffInfo.ID), BaseLoader.BITMAP_LOADER);
    this._buffIconLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "_buffIconComplete"));
    LoaderManager.Instance.startLoad(this._buffIconLoader);
    this.updateStatus();
  }

  changeStatusBuy(): void {
    this._isAlreadyBuy = true;
    this._isBuyText.visible = true;
    this._autoBuySelectedBtn.visible = false;
    this._payPaneBuyBtn.visible = false;
  }

  get IsSelected(): boolean {
    return this._isAlreadyBuy || this._autoBuySelectedBtn.selected;
  }

  get price(): number {
    return this._buffInfo.price;
  }

  get buffID(): number {
    return this._buffInfo.ID;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._itemCellBg = null;
    this._verticalLine = null;
    this._itemName = null;
    this._cell = null;
    this._buffIconLoader = null;
    this._buffIcon = null;
    this._payPaneBuyBtn = null;
    this._itemPrice = null;
    this._moneyBitmap = null;
  }

}
$class(BuffCartItem, "worldboss.view.BuffCartItem", {
  implements: [Disposeable],
  fields(this: BuffCartItem) {
    this._buffInfo ??= null;
    this._bg ??= null;
    this._itemCellBg ??= null;
    this._verticalLine ??= null;
    this._itemName ??= null;
    this._description ??= null;
    this._cell ??= null;
    this._buffIconLoader ??= null;
    this._buffIcon ??= null;
    this._payPaneBuyBtn ??= null;
    this._itemPrice ??= null;
    this._moneyBitmap ??= null;
    this._isBuyText ??= null;
    this._autoBuySelectedBtn ??= null;
    this._isAlreadyBuy = false;
    this._isAllSelected = false;
  },
  describe: "a:buffItemInfo:worldboss.model::WorldBossBuffInfo:writeonly;a:IsSelected:Boolean:readonly;a:price:int:readonly;a:buffID:int:readonly",
});
