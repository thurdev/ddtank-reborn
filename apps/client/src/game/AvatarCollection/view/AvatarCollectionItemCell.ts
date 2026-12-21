// Gerado de `AvatarCollection/view/AvatarCollectionItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { EquipType } from "../../ddt/data/EquipType";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { AvatarCollectionItemVo } from "../data/AvatarCollectionItemVo";
import type { QuickBuyFrame } from "../../ddt/command/QuickBuyFrame";

export class AvatarCollectionItemCell extends Sprite {
  declare _bg: Bitmap;
  declare _itemCell: BagCell;
  declare _btn: SimpleBitmapButton;
  declare _buyBtn: SimpleBitmapButton;
  declare _data: AvatarCollectionItemVo;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.avatarColl.itemCell.bg");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 74, 74);
    _loc1_.graphics.endFill();
    this._itemCell = new BagCell(1, null, true, _loc1_, false);
    this._btn = ComponentFactory.Instance.creatComponentByStylename("avatarColl.itemCell.btn");
    this._btn.alpha = 0.8;
    this._btn.visible = false;
    this._buyBtn = ComponentFactory.Instance.creatComponentByStylename("avatarColl.itemCell.buyBtn");
    this._buyBtn.alpha = 0.8;
    this._buyBtn.visible = false;
    this.addChild(this._bg);
    this.addChild(this._itemCell);
    this.addChild(this._btn);
    this.addChild(this._buyBtn);
  }

  initEvent(): void {
    this._btn.addEventListener(MouseEvent.CLICK, $m(this, "clickHandler"), false, 0, true);
    this._buyBtn.addEventListener(MouseEvent.CLICK, $m(this, "buyClickHandler"), false, 0, true);
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "overHandler"), false, 0, true);
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "outHandler"), false, 0, true);
  }

  buyClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("avatarCollection.buyConfirm.tipTxt", this._data.buyPrice), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND, null, "SimpleAlert", 60, false, AlertManager.SELECTBTN);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "onBuyConfirmResponse"));
  }

  onBuyConfirmResponse(param1: FrameEvent): void {
    var _loc3_: boolean = false;
    var _loc4_: any[] = null;
    var _loc5_: any[] = null;
    var _loc6_: any[] = null;
    var _loc7_: any[] = null;
    var _loc8_: any[] = null;
    var _loc9_: any[] = null;
    var _loc10_: any[] = null;
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "onBuyConfirmResponse"));
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      _loc3_ = _loc2_.isBand;
      if (_loc3_ && PlayerManager.Instance.Self.Gift < this._data.buyPrice) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.transfer.StoreIITransferBG.lijinbuzu"));
        return;
      }
      if (!_loc3_ && PlayerManager.Instance.Self.Money < this._data.buyPrice) {
        LeavePageManager.showFillFrame();
        return;
      }
      SocketManager.Instance.addEventListener(CrazyTankSocketEvent.BUY_GOODS, $m(this, "onBuyedGoods"));
      _loc4_ = [this._data.goodsId];
      _loc5_ = [1];
      _loc6_ = [""];
      _loc7_ = [""];
      _loc8_ = [""];
      _loc9_ = [this._data.isDiscount];
      _loc10_ = [_loc2_.isBand];
      SocketManager.Instance.out.sendBuyGoods(_loc4_, _loc5_, _loc6_, _loc8_, _loc7_, null, 0, _loc9_, _loc10_);
    }
    _loc2_.dispose();
  }

  onBuyedGoods(param1: CrazyTankSocketEvent): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.BUY_GOODS, $m(this, "onBuyedGoods"));
    param1.pkg.position = uint(SocketManager.PACKAGE_CONTENT_START_INDEX);
    var _loc2_: number = param1.pkg.readInt();
    if (_loc2_ != 0) {
      this.sendActive();
    }
  }

  overHandler(param1: MouseEvent): void {
    if (this._data && !this._data.isActivity && !this._buyBtn.visible) {
      this._btn.visible = true;
    }
  }

  outHandler(param1: MouseEvent): void {
    if (this._data && !this._data.isHas) {
      this._btn.visible = false;
    }
  }

  clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (!this._data.isHas) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("avatarCollection.doActive.donnotHas"));
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("avatarCollection.activeItem.promptTxt", this._data.needGold), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND);
    _loc2_.moveEnable = false;
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__activeConfirm"), false, 0, true);
  }

  __activeConfirm(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__activeConfirm"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.sendActive();
    }
  }

  sendActive(): void {
    if (!this.checkGoldEnough()) {
      this.refreshView(this._data);
      return;
    }
    SocketManager.Instance.out.sendAvatarCollectionActive(this._data.id, this._data.itemId, this._data.sex);
  }

  checkGoldEnough(): boolean {
    var _loc1_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.Gold < this._data.needGold) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc1_.moveEnable = false;
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
      return false;
    }
    return true;
  }

  _responseV(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.okFastPurchaseGold();
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  okFastPurchaseGold(): void {
    var _loc1_: QuickBuyFrame = ComponentFactory.Instance.creatComponentByStylename("ddtcore.QuickFrame");
    _loc1_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    _loc1_.itemID = EquipType.GOLD_BOX;
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  refreshView(param1: AvatarCollectionItemVo): void {
    this._data = param1;
    if (!this._data) {
      this._itemCell.info = null;
      this._itemCell.tipStyle = null;
      this._itemCell.tipData = null;
      this._btn.visible = false;
      this._buyBtn.visible = false;
      return;
    }
    this._itemCell.info = this._data.itemInfo;
    this._itemCell.tipStyle = "AvatarCollection.view.AvatarCollectionItemTip";
    this._itemCell.tipData = this._data;
    if (this._data.isActivity) {
      this._btn.visible = false;
      this._buyBtn.visible = false;
      this._itemCell.lightPic();
    }
    else if (this._data.isHas) {
      this._btn.visible = true;
      this._buyBtn.visible = false;
      this._itemCell.lightPic();
    }
    else {
      if (this._data.canBuyStatus == 1) {
        this._buyBtn.visible = true;
      }
      else {
        this._buyBtn.visible = false;
      }
      this._btn.visible = false;
      this._itemCell.grayPic();
    }
  }

  removeEvent(): void {
    this._btn.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandler"));
    this._buyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "buyClickHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "overHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "outHandler"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._itemCell = null;
    this._btn = null;
    this._data = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionItemCell, "AvatarCollection.view.AvatarCollectionItemCell", {
  implements: [Disposeable],
  fields(this: AvatarCollectionItemCell) {
    this._bg ??= null;
    this._itemCell ??= null;
    this._btn ??= null;
    this._buyBtn ??= null;
    this._data ??= null;
  },
});
