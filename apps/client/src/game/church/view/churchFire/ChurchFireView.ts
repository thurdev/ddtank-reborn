// Gerado de `church/view/churchFire/ChurchFireView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { WeddingRoomEvent } from "../../events/WeddingRoomEvent";
import { ChurchFireCell } from "./ChurchFireCell";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { EquipType } from "../../../ddt/data/EquipType";
import type { ChurchRoomController } from "../../controller/ChurchRoomController";
import type { ChurchRoomModel } from "../../model/ChurchRoomModel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";

export class ChurchFireView extends Sprite {
  declare _controller: ChurchRoomController;
  declare _model: ChurchRoomModel;
  declare _fireBg: Bitmap;
  declare _fireClose: BaseButton;
  declare _fireGlodLabel: FilterFrameText;
  declare _fireGlod: FilterFrameText;
  declare _fireGoldIcon: Bitmap;
  declare _fireIcon21002: Bitmap;
  declare _fireIcon21006: Bitmap;
  declare All_Fires: any[];
  declare All_FireIcons: any[];
  declare _fireListBox: HBox;
  declare _fireUseGold: number;
  declare _fireListFilter: any[];
  declare _alert: BaseAlerFrame;

  static readonly FIRE_USE_GOLD: number = 200;

  constructor(param1: ChurchRoomController, param2: ChurchRoomModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
    this.getFireList();
  }

  setView(): void {
    this._fireBg = ComponentFactory.Instance.creatBitmap("asset.church.room.fireBgAsset");
    this.addChild(this._fireBg);
    this._fireClose = ComponentFactory.Instance.creat("church.room.fireCloseAsset");
    this._fireClose.buttonMode = true;
    this.addChild(this._fireClose);
    this._fireGlodLabel = ComponentFactory.Instance.creat("church.room.fireGlodLabelAsset");
    this._fireGlodLabel.text = LanguageMgr.GetTranslation("church.view.churchFire.ChurchFireView");
    this.addChild(this._fireGlodLabel);
    this._fireGlod = ComponentFactory.Instance.creat("church.room.fireGlodAsset");
    this._fireGlod.text = PlayerManager.Instance.Self.Gold.toString();
    this.addChild(this._fireGlod);
    this._fireGoldIcon = ComponentFactory.Instance.creatBitmap("asset.church.room.fireGoldIconAsset");
    this.addChild(this._fireGoldIcon);
    this._fireListBox = ComponentFactory.Instance.creat("church.room.fireListBoxAsset");
    this.addChild(this._fireListBox);
    this._fireUseGold = ChurchFireView.FIRE_USE_GOLD;
    this._fireIcon21002 = ComponentFactory.Instance.creatBitmap("asset.church.room.fireIcon21002");
    this._fireIcon21002.smoothing = true;
    this._fireIcon21006 = ComponentFactory.Instance.creatBitmap("asset.church.room.fireIcon21006");
    this._fireIcon21006.smoothing = true;
    this.All_Fires = this._model.fireTemplateIDList;
    this.All_FireIcons = [this._fireIcon21002, this._fireIcon21006];
  }

  removeView(): void {
    this.All_Fires = null;
    this.All_FireIcons = null;
    if (this._fireBg) {
      if (this._fireBg.parent) {
        this._fireBg.parent.removeChild(this._fireBg);
      }
      this._fireBg.bitmapData.dispose();
      this._fireBg.bitmapData = null;
    }
    this._fireBg = null;
    if (this._fireClose) {
      if (this._fireClose.parent) {
        this._fireClose.parent.removeChild(this._fireClose);
      }
      this._fireClose.dispose();
    }
    this._fireClose = null;
    if (this._fireGlodLabel) {
      if (this._fireGlodLabel.parent) {
        this._fireGlodLabel.parent.removeChild(this._fireGlodLabel);
      }
      this._fireGlodLabel.dispose();
    }
    this._fireGlodLabel = null;
    if (this._fireGlod) {
      if (this._fireGlod.parent) {
        this._fireGlod.parent.removeChild(this._fireGlod);
      }
      this._fireGlod.dispose();
    }
    this._fireGlod = null;
    if (this._fireGoldIcon) {
      if (this._fireGoldIcon.parent) {
        this._fireGoldIcon.parent.removeChild(this._fireGoldIcon);
      }
      this._fireGoldIcon.bitmapData.dispose();
      this._fireGoldIcon.bitmapData = null;
    }
    this._fireGoldIcon = null;
    ObjectUtils.disposeObject(this._fireIcon21002);
    this._fireIcon21002 = null;
    ObjectUtils.disposeObject(this._fireIcon21006);
    this._fireIcon21006 = null;
    if (this._fireListBox) {
      if (this._fireListBox.parent) {
        this._fireListBox.parent.removeChild(this._fireListBox);
      }
      this._fireListBox.dispose();
    }
    this._fireListBox = null;
    this._fireListFilter = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setEvent(): void {
    this._fireClose.addEventListener(MouseEvent.CLICK, $m(this, "onCloseClick"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "updateGold"));
    this._model.addEventListener(WeddingRoomEvent.ROOM_FIRE_ENABLE_CHANGE, $m(this, "fireEnableChange"));
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    this._fireClose.removeEventListener(MouseEvent.CLICK, $m(this, "onCloseClick"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "updateGold"));
    this._model.removeEventListener(WeddingRoomEvent.ROOM_FIRE_ENABLE_CHANGE, $m(this, "fireEnableChange"));
    if (this._fireListBox) {
      while (_loc1_ < this._fireListBox.numChildren) {
        this._fireListBox.getChildAt(_loc1_).removeEventListener(MouseEvent.CLICK, $m(this, "itemClickHandler"));
        _loc1_++;
      }
    }
  }

  getFireList(): void {
    var _loc2_: ChurchFireCell = null;
    var _loc1_: number = 0;
    while (_loc1_ < this.All_Fires.length) {
      _loc2_ = new ChurchFireCell(this.All_FireIcons[_loc1_], ShopManager.Instance.getGoldShopItemByTemplateID(this.All_Fires[_loc1_]), this.All_Fires[_loc1_]);
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "itemClickHandler"));
      this._fireListBox.addChild(_loc2_);
      _loc1_++;
    }
  }

  itemClickHandler(param1: MouseEvent): void {
    if (PlayerManager.Instance.Self.Gold < this._fireUseGold) {
      SoundManager.instance.play("008");
      if (!this._alert) {
        this._alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.room.RoomIIView2.notenoughmoney.title"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        this._alert.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
        this._alert.moveEnable = false;
        return;
      }
    }
    var _loc2_: ChurchFireCell = $as(param1.currentTarget, ChurchFireCell);
    this._controller.useFire(PlayerManager.Instance.Self.ID, _loc2_.fireTemplateID);
    SocketManager.Instance.out.sendUseFire(PlayerManager.Instance.Self.ID, _loc2_.fireTemplateID);
  }

  _responseV(param1: FrameEvent): void {
    this._alert.removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
    this._alert.dispose();
    this._alert = null;
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.okFastPurchaseGold();
    }
  }

  okFastPurchaseGold(): void {
    var _loc1_: QuickBuyFrame = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
    _loc1_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
    _loc1_.itemID = EquipType.GOLD_BOX;
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  updateGold(param1: PlayerPropertyEvent): void {
    this._fireGlod.text = PlayerManager.Instance.Self.Gold.toString();
  }

  fireEnableChange(param1: WeddingRoomEvent): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    this.setButtnEnable(this._fireListBox, this._model.fireEnable);
    if (this._model.fireEnable) {
      while (_loc2_ < this._fireListBox.numChildren) {
        this._fireListBox.getChildAt(_loc2_).removeEventListener(MouseEvent.CLICK, $m(this, "itemClickHandler"));
        this._fireListBox.getChildAt(_loc2_).addEventListener(MouseEvent.CLICK, $m(this, "itemClickHandler"));
        _loc2_++;
      }
    }
    else {
      while (_loc3_ < this._fireListBox.numChildren) {
        this._fireListBox.getChildAt(_loc3_).removeEventListener(MouseEvent.CLICK, $m(this, "itemClickHandler"));
        _loc3_++;
      }
    }
  }

  setButtnEnable(param1: Sprite, param2: boolean): void {
    param1.mouseEnabled = param2;
    this._fireListFilter = ComponentFactory.Instance.creatFilters("grayFilter");
    param1.filters = !!param2 ? [] : this._fireListFilter;
  }

  onCloseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dispose(): void {
    this.removeEvent();
    this.removeView();
  }

}
$class(ChurchFireView, "church.view.churchFire.ChurchFireView", {
  implements: [Disposeable],
  fields(this: ChurchFireView) {
    this._controller ??= null;
    this._model ??= null;
    this._fireBg ??= null;
    this._fireClose ??= null;
    this._fireGlodLabel ??= null;
    this._fireGlod ??= null;
    this._fireGoldIcon ??= null;
    this._fireIcon21002 ??= null;
    this._fireIcon21006 ??= null;
    this.All_Fires ??= null;
    this.All_FireIcons ??= null;
    this._fireListBox ??= null;
    this._fireUseGold ??= 0;
    this._fireListFilter ??= null;
    this._alert ??= null;
  },
});
