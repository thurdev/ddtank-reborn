// Gerado de `consortion/view/selfConsortia/ConsortionBankBagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BagView } from "../../../bagAndInfo/bag/BagView";
import { ConsortionBankListView } from "./ConsortionBankListView";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { Event } from "@ddt/flash/events/Event";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { BagEquipListView } from "../../../bagAndInfo/bag/BagEquipListView";
import { BagProListView } from "../../../bagAndInfo/bag/BagProListView";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { RetrieveController } from "../../../equipretrieve/RetrieveController";
import { EquipType } from "../../../ddt/data/EquipType";
import { Point } from "@ddt/flash/geom/Point";
import { CellMenu } from "../../../bagAndInfo/bag/CellMenu";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { SelfInfo } from "../../../ddt/data/player/SelfInfo";

export class ConsortionBankBagView extends BagView {
  declare _bank: ConsortionBankListView;
  declare BG: Scale9CornerImage;
  declare title: Bitmap;
  declare smallBg: MutipleImage;
  declare numBg: Bitmap;

  static LIST_WIDTH: number = 330;
  static LIST_HEIGHT: number = 320;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this.setData(PlayerManager.Instance.Self);
    PositionUtils.setPos(this._equipBtn, "consortion.bank.equipPos");
    PositionUtils.setPos(this._propBtn, "consortion.bank.propPos");
    PositionUtils.setPos(this._cardBtn, "consortion.bank.cardPos");
  }

  set_breakBtn_enable(): void {
    if (this._keySetBtn && this._isSkillCanUse()) {
      this._keySetBtn.enable = true;
    }
    if (this._sortBagBtn) {
      this._sortBagBtn.enable = true;
    }
  }

  set_text_location(): void {
    if (this._goldText) {
      this._goldText.y += 31;
    }
    if (this._moneyText) {
      this._moneyText.y += 31;
    }
    if (this._giftText) {
      this._giftText.y += 31;
    }
    if (this._medalField) {
      this._medalField.y += 31;
    }
  }

  set_btn_location(): void {
    this._goldButton.y += 32;
    this._giftButton.y += 32;
    this._moneyButton.y += 32;
    this._medalButton.y += 32;
    this._sellBtn.y += 32;
    this._continueBtn.y += 32;
    this._breakBtn.y += 32;
    this._keySetBtn.y += 32;
  }

  initEvent(): void {
    super.initEvent();
    this._bank.addEventListener(CellEvent.ITEM_CLICK, $m(this, "__bankCellClick"));
    this._bank.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__bankCellDoubleClick"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._proplist.addEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._equiplist.addEventListener(Event.CHANGE, $m(this, "__listChange"));
    this._proplist.addEventListener(Event.CHANGE, $m(this, "__listChange"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__upConsortiaStroeLevel"));
  }

  removeEvents(): void {
    super.removeEvents();
    this._bank.removeEventListener(CellEvent.ITEM_CLICK, $m(this, "__bankCellClick"));
    this._bank.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__bankCellDoubleClick"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._proplist.removeEventListener(CellEvent.DOUBLE_CLICK, $m(this, "__cellDoubleClick"));
    this._equiplist.removeEventListener(Event.CHANGE, $m(this, "__listChange"));
    this._proplist.removeEventListener(Event.CHANGE, $m(this, "__listChange"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__upConsortiaStroeLevel"));
  }

  initBackGround(): void {
    this.BG = ComponentFactory.Instance.creatComponentByStylename("consortion.bankBag.bg");
    this._bank = new ConsortionBankListView(11, PlayerManager.Instance.Self.consortiaInfo.StoreLevel);
    PositionUtils.setPos(this._bank, "consortion.bank.Pos");
    this.title = ComponentFactory.Instance.creatBitmap("asset.consortion.bank.title");
    this.smallBg = ComponentFactory.Instance.creatComponentByStylename("consortion.bankBag.mutiple");
    this._bgShape = new Shape();
    this._bgShape.graphics.beginFill(15262671, 1);
    this._bgShape.graphics.drawRoundRect(0, 0, 327, 328, 2, 2);
    this._bgShape.graphics.endFill();
    this._bgShape.x = 10;
    this._bgShape.y = 80;
    this.addChild(this.BG);
    this.addChild(this._bgShape);
    this.addChild(this._bank);
    this.addChild(this.title);
    this.addChild(this.smallBg);
  }

  initBagList(): void {
    this._equiplist = new BagEquipListView(0, 31, 79, 7, this._equipBagPage);
    this._proplist = new BagProListView(1, 0, 48);
    PositionUtils.setPos(this._equiplist, "consortion.bank.listPos");
    PositionUtils.setPos(this._proplist, "consortion.bank.listPos");
    this._equiplist.width = this._proplist.width = ConsortionBankBagView.LIST_WIDTH;
    this._equiplist.height = this._proplist.height = ConsortionBankBagView.LIST_HEIGHT;
    this._proplist.visible = false;
    this._lists = [this._equiplist, this._proplist];
    this._currentList = this._equiplist;
    this.addChild(this._equiplist);
    this.addChild(this._proplist);
  }

  __listChange(param1: Event): void {
    if (param1.currentTarget == this._equiplist) {
      this.setBagType(BagInfo.EQUIPBAG);
    }
    else {
      this.setBagType(BagInfo.PROPBAG);
    }
  }

  __cellDoubleClick(param1: CellEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: number = this._bank.checkConsortiaStoreCell();
    if (_loc2_ > 0) {
      if (_loc2_ == 1) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.ConsortiaClubView.cellDoubleClick"));
      }
      else if (_loc2_ == 2 || _loc2_ == 3) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.ConsortiaClubView.cellDoubleClick.msg"));
      }
      return;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    param1.stopImmediatePropagation();
    var _loc3_: BagCell = $as(param1.data, BagCell);
    var _loc4_: InventoryItemInfo = $as(_loc3_.info, InventoryItemInfo);
    var _loc5_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(_loc4_.TemplateID);
    var _loc6_: number = !!PlayerManager.Instance.Self.Sex ? int(int(1)) : int(int(2));
    if (!_loc3_.locked) {
      SocketManager.Instance.out.sendMoveGoods(_loc4_.BagType, _loc4_.Place, BagInfo.CONSORTIA, -1);
    }
  }

  ___trieveBtnClick(param1: MouseEvent): void {
    super.___trieveBtnClick(param1);
    RetrieveController.Instance.isBagOpen = false;
  }

  __bankCellClick(param1: CellEvent): void {
    var _loc2_: BagCell = null;
    var _loc3_: InventoryItemInfo = null;
    if (!this._sellBtn.isActive) {
      param1.stopImmediatePropagation();
      _loc2_ = $as(param1.data, BagCell);
      if (_loc2_) {
        _loc3_ = $as(_loc2_.info, InventoryItemInfo);
      }
      if (_loc3_ == null) {
        return;
      }
      if (!_loc2_.locked) {
        SoundManager.instance.play("008");
        _loc2_.dragStart();
      }
    }
  }

  __bankCellDoubleClick(param1: CellEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: BagCell = $as(param1.data, BagCell);
    var _loc3_: InventoryItemInfo = _loc2_.itemInfo;
    SocketManager.Instance.out.sendMoveGoods(_loc3_.BagType, _loc3_.Place, this.getItemBagType(_loc3_), -1, _loc3_.Count);
  }

  getItemBagType(param1: InventoryItemInfo): number {
    if (EquipType.isBelongToPropBag(param1)) {
      return BagInfo.PROPBAG;
    }
    return BagInfo.EQUIPBAG;
  }

  __upConsortiaStroeLevel(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("StoreLevel")) {
      this.__addToStageHandler(null);
    }
  }

  __addToStageHandler(param1: Event): void {
    this._bank.upLevel(PlayerManager.Instance.Self.consortiaInfo.StoreLevel);
  }

  setData(param1: SelfInfo): void {
    this._equiplist.setData(param1.Bag);
    this._proplist.setData(param1.PropBag);
    this._bank.setData(param1.ConsortiaBag);
  }

  __cellClick(param1: CellEvent): void {
    var _loc2_: BagCell = null;
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: Point = null;
    if (!this._sellBtn.isActive) {
      param1.stopImmediatePropagation();
      _loc2_ = $as(param1.data, BagCell);
      if (_loc2_) {
        _loc3_ = $as(_loc2_.info, InventoryItemInfo);
      }
      if (_loc3_ == null) {
        return;
      }
      if (!_loc2_.locked) {
        SoundManager.instance.play("008");
        if (_loc3_.getRemainDate() <= 0 && !EquipType.isProp(_loc3_) || EquipType.isPackage(_loc3_) || _loc3_.getRemainDate() <= 0 && _loc3_.TemplateID == 10200 || EquipType.canBeUsed(_loc3_)) {
          _loc4_ = this.localToGlobal(new Point(_loc2_.x, _loc2_.y));
          CellMenu.instance.show(_loc2_, _loc4_.x + 35, _loc4_.y + 107);
        }
        else {
          _loc2_.dragStart();
        }
      }
    }
  }

  __sortBagClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: string = LanguageMgr.GetTranslation("bagAndInfo.consortionBag.sortBagClick.isSegistration");
    AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), _loc2_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND).addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent$ConsortionBankBagView"));
  }

  __frameEvent$ConsortionBankBagView(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent$ConsortionBankBagView"));
    _loc2_.dispose();
    var _loc3_: BagInfo = PlayerManager.Instance.Self.getBag(BagInfo.CONSORTIA);
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        PlayerManager.Instance.Self.PropBag.sortBag(BagView.CONSORTION, _loc3_, 0, _loc3_.items.length, true);
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        PlayerManager.Instance.Self.PropBag.sortBag(BagView.CONSORTION, _loc3_, 0, _loc3_.items.length, false);
    }
  }

  dispose(): void {
    super.dispose();
    if (this._bank) {
      this._bank.dispose();
    }
    this._bank = null;
    if (this.BG) {
      ObjectUtils.disposeObject(this.BG);
    }
    this.BG = null;
    if (this.title) {
      ObjectUtils.disposeObject(this.title);
    }
    this.title = null;
    if (this.smallBg) {
      ObjectUtils.disposeObject(this.smallBg);
    }
    this.smallBg = null;
    if (this.numBg) {
      ObjectUtils.disposeObject(this.numBg);
    }
    this.numBg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionBankBagView, "consortion.view.selfConsortia.ConsortionBankBagView", {
  fields(this: ConsortionBankBagView) {
    this._bank ??= null;
    this.BG ??= null;
    this.title ??= null;
    this.smallBg ??= null;
    this.numBg ??= null;
  },
});
