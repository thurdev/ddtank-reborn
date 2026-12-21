// Gerado de `bagAndInfo/bag/BankBagView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BagView } from "./BagView";
import { BankBagListView } from "./BankBagListView";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import { BagEquipListView } from "./BagEquipListView";
import { BagProListView } from "./BagProListView";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BagCell } from "../cell/BagCell";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { RetrieveController } from "../../equipretrieve/RetrieveController";
import { EquipType } from "../../ddt/data/EquipType";
import { Point } from "@ddt/flash/geom/Point";
import { CellMenu } from "./CellMenu";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { BagInfo } from "../../ddt/data/BagInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { Event } from "@ddt/flash/events/Event";
import type { CellEvent } from "../../ddt/events/CellEvent";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { FrameEvent } from "../../com/pickgliss/events/FrameEvent";

export class BankBagView extends BagView {
  declare _bank: BankBagListView;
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
    this._bank.addEventListener("itemclick", $m(this, "__bankCellClick"));
    this._bank.addEventListener("doubleclick", $m(this, "__bankCellDoubleClick"));
    this._proplist.addEventListener("doubleclick", $m(this, "__cellDoubleClick"));
    this._equiplist.addEventListener("change", $m(this, "__listChange"));
    this._proplist.addEventListener("change", $m(this, "__listChange"));
  }

  removeEvents(): void {
    super.removeEvents();
    this._bank.removeEventListener("itemclick", $m(this, "__bankCellClick"));
    this._bank.removeEventListener("doubleclick", $m(this, "__bankCellDoubleClick"));
    this._proplist.removeEventListener("doubleclick", $m(this, "__cellDoubleClick"));
    this._equiplist.removeEventListener("change", $m(this, "__listChange"));
    this._proplist.removeEventListener("change", $m(this, "__listChange"));
  }

  initBackGround(): void {
    this.BG = ComponentFactory.Instance.creatComponentByStylename("consortion.bankBag.bg");
    this._bank = new BankBagListView(51);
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
    var _loc1_: any = BankBagView.LIST_WIDTH;
    this._proplist.width = Number(_loc1_);
    this._equiplist.width = Number(_loc1_);
    _loc1_ = BankBagView.LIST_HEIGHT;
    this._proplist.height = Number(_loc1_);
    this._equiplist.height = Number(_loc1_);
    this._proplist.visible = false;
    this._lists = [this._equiplist, this._proplist];
    this._currentList = this._equiplist;
    this.addChild(this._equiplist);
    this.addChild(this._proplist);
  }

  __listChange(param1: Event): void {
    if (param1.currentTarget == this._equiplist) {
      this.setBagType(0);
    }
    else {
      this.setBagType(1);
    }
  }

  __cellDoubleClick(param1: CellEvent): void {
    SoundManager.instance.play("008");
    var _loc3_: number = this._bank.checkConsortiaStoreCell();
    if (_loc3_ > 0) {
      if (_loc3_ == 3) {
        MessageTipManager.getInstance().show("test11");
      }
      return;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    param1.stopImmediatePropagation();
    var _loc4_: BagCell = $as(param1.data, BagCell);
    var _loc6_: InventoryItemInfo = $as(_loc4_.info, InventoryItemInfo);
    var _loc5_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(_loc6_.TemplateID);
    var _loc2_: number = !!PlayerManager.Instance.Self.Sex ? int(1) : int(2);
    if (!_loc4_.locked) {
      SocketManager.Instance.out.sendMoveGoods(_loc6_.BagType, _loc6_.Place, 51, -1);
    }
  }

  ___trieveBtnClick(param1: MouseEvent): void {
    super.___trieveBtnClick(param1);
    RetrieveController.Instance.isBagOpen = false;
  }

  __bankCellClick(param1: CellEvent): void {
    var _loc2_: any = null;
    var _loc3_: any = null;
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
    if (param1 && (param1.CategoryID == 10 || param1.CategoryID == 11 || param1.CategoryID == 12 || param1.CategoryID == 20 || param1.CategoryID == 23)) {
      return 1;
    }
    return 0;
  }

  setData(param1: SelfInfo): void {
    this._equiplist.setData(param1.Bag);
    this._proplist.setData(param1.PropBag);
    this._bank.setData(param1.BankBag);
  }

  __cellClick(param1: CellEvent): void {
    var _loc2_: any = null;
    var _loc4_: any = null;
    var _loc3_: any = null;
    if (!this._sellBtn.isActive) {
      param1.stopImmediatePropagation();
      _loc2_ = $as(param1.data, BagCell);
      if (_loc2_) {
        _loc4_ = $as(_loc2_.info, InventoryItemInfo);
      }
      if (_loc4_ == null) {
        return;
      }
      if (!_loc2_.locked) {
        SoundManager.instance.play("008");
        if (_loc4_.getRemainDate() <= 0 && !EquipType.isProp(_loc4_) || EquipType.isPackage(_loc4_) || _loc4_.getRemainDate() <= 0 && _loc4_.TemplateID == 10200 || EquipType.canBeUsed(_loc4_)) {
          _loc3_ = this.localToGlobal(new Point(_loc2_.x, _loc2_.y));
          CellMenu.instance.show(_loc2_, _loc3_.x + 35, _loc3_.y + 107);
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
    AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), _loc2_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, 2).addEventListener("response", $m(this, "__frameEvent$BankBagView"));
  }

  __frameEvent$BankBagView(param1: FrameEvent): void {
    var _loc3_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc3_.removeEventListener("response", $m(this, "__frameEvent$BankBagView"));
    _loc3_.dispose();
    var _loc2_: BagInfo = PlayerManager.Instance.Self.getBag(BagInfo.BANKBAG);
    switch (int(param1.responseCode)) {
      case 0:
      case 1:
        PlayerManager.Instance.Self.PropBag.sortBag(3, _loc2_, 0, _loc2_.items.length, false);
        break;
      case 2:
      case 3:
      case 4:
        PlayerManager.Instance.Self.PropBag.sortBag(3, _loc2_, 0, _loc2_.items.length, true);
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
$class(BankBagView, "bagAndInfo.bag.BankBagView", {
  fields(this: BankBagView) {
    this._bank ??= null;
    this.BG ??= null;
    this.title ??= null;
    this.smallBg ??= null;
    this.numBg ??= null;
  },
});
