// Gerado de `hotSpring/view/HotSpringMainView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomListView } from "./RoomListView";
import { SmallBoxButton } from "../../ddt/view/bossbox/SmallBoxButton";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BossBoxManager } from "../../ddt/manager/BossBoxManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { HotSpringRoomListEvent } from "../event/HotSpringRoomListEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { EquipType } from "../../ddt/data/EquipType";
import type { HotSpringRoomListModel } from "../model/HotSpringRoomListModel";
import type { HotSpringRoomListController } from "../controller/HotSpringRoomListController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { HotSpringRoomInfo } from "../../ddt/data/HotSpringRoomInfo";
import type { Point } from "@ddt/flash/geom/Point";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { QuickBuyFrame } from "../../ddt/command/QuickBuyFrame";

export class HotSpringMainView extends Sprite {
  declare _model: HotSpringRoomListModel;
  declare _controller: HotSpringRoomListController;
  declare _roomList: RoomListView;
  declare _boxButton: SmallBoxButton;
  declare _title: Bitmap;
  declare _bigBG: Bitmap;
  declare _freeBG: Bitmap;
  declare _roomListBG: Bitmap;
  declare _quickEnterBtn: SimpleBitmapButton;
  declare _creatRoomBtn: SimpleBitmapButton;
  declare _firstPageBtn: SimpleBitmapButton;
  declare _preBtn: SimpleBitmapButton;
  declare _nextBtn: SimpleBitmapButton;
  declare _lastPagBtn: SimpleBitmapButton;
  declare _roomCurCount: FilterFrameText;
  declare _roomCount: FilterFrameText;
  declare _chatFrame: Sprite;
  declare _roomVO: HotSpringRoomInfo;

  constructor(param1: HotSpringRoomListController, param2: HotSpringRoomListModel) {
    super();
    $init(this);
    this._controller = param1;
    this._model = param2;
    this.initialize();
  }

  initialize(): void {
    SoundManager.instance.playMusic("062");
    this.initBackground();
    this.initButton();
    this._roomCurCount = ComponentFactory.Instance.creat("asset.HotSpringMainView.roomCurCount");
    this.addChild(this._roomCurCount);
    this._roomCount = ComponentFactory.Instance.creat("asset.HotSpringMainView.roomCount");
    this.addChild(this._roomCount);
    this._roomList = new RoomListView(this._controller, this._model);
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("asset.HotSpringMainView.roomListPos");
    this._roomList.x = _loc1_.x;
    this._roomList.y = _loc1_.y;
    this.addChild(this._roomList);
    if (BossBoxManager.instance.isShowBoxButton()) {
      this._boxButton = new SmallBoxButton(SmallBoxButton.HOTSPRING_ROOM_POINT);
      this.addChild(this._boxButton);
    }
    this.roomListUpdateView();
    ChatManager.Instance.state = ChatManager.CHAT_HOTSPRING_VIEW;
    this._chatFrame = ChatManager.Instance.view;
    this.addChild(this._chatFrame);
    this.setEvent();
  }

  initBackground(): void {
    this._title = ComponentFactory.Instance.creatBitmap("asset.HotSpringMainView.titleBGAsset");
    this.addChild(this._title);
    this._bigBG = ComponentFactory.Instance.creatBitmap("asset.HotSpringMainView.IMGBGAsset");
    this.addChild(this._bigBG);
    this._freeBG = ComponentFactory.Instance.creatBitmap("asset.HotSpringMainView.freeIMGAsset");
    this.addChild(this._freeBG);
    this._roomListBG = ComponentFactory.Instance.creatBitmap("asset.HotSpringMainView.roomListBGAsset");
    this.addChild(this._roomListBG);
  }

  initButton(): void {
    this._quickEnterBtn = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.quickEnterBtn");
    this.addChild(this._quickEnterBtn);
    this._creatRoomBtn = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.creatRoomBtn");
    this.addChild(this._creatRoomBtn);
    this._creatRoomBtn.enable = false;
    this._firstPageBtn = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.firstPageBtn");
    this.addChild(this._firstPageBtn);
    this._preBtn = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.preBtn");
    this.addChild(this._preBtn);
    this._nextBtn = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.nextBtn");
    this.addChild(this._nextBtn);
    this._lastPagBtn = ComponentFactory.Instance.creatComponentByStylename("asset.HotSpringMainView.lastPagBtn");
    this.addChild(this._lastPagBtn);
  }

  setEvent(): void {
    this._firstPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._lastPagBtn.addEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._creatRoomBtn.addEventListener(MouseEvent.CLICK, $m(this, "createRoom"));
    this._quickEnterBtn.addEventListener(MouseEvent.CLICK, $m(this, "quickEnterRoom"));
    this._roomList.addEventListener(HotSpringRoomListEvent.ROOM_LIST_UPDATE_VIEW, $m(this, "roomListUpdateView"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_ENTER_CONFIRM, $m(this, "roomEnterConfirmSucceed"));
  }

  removeEvent(): void {
    this._firstPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._lastPagBtn.removeEventListener(MouseEvent.CLICK, $m(this, "getPageList"));
    this._creatRoomBtn.removeEventListener(MouseEvent.CLICK, $m(this, "createRoom"));
    this._quickEnterBtn.removeEventListener(MouseEvent.CLICK, $m(this, "quickEnterRoom"));
    this._roomList.removeEventListener(HotSpringRoomListEvent.ROOM_LIST_UPDATE_VIEW, $m(this, "roomListUpdateView"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.HOTSPRING_ROOM_ENTER_CONFIRM, $m(this, "roomEnterConfirmSucceed"));
  }

  roomListUpdateView(param1: HotSpringRoomListEvent = null): void {
    this._roomCurCount.text = this._roomList.pageCount > 0 ? this._roomList.pageIndex.toString() : "0";
    this._roomCount.text = "/" + this._roomList.pageCount.toString();
    this._firstPageBtn.enable = this._preBtn.enable = this._roomList.pageCount > 0 && this._roomList.pageIndex > 1;
    this._nextBtn.enable = this._lastPagBtn.enable = this._roomList.pageCount > 0 && this._roomList.pageIndex < this._roomList.pageCount;
  }

  getPageList(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._firstPageBtn:
        this._roomList.pageIndex = 1;
        break;
      case this._preBtn:
        this._roomList.pageIndex = this._roomList.pageIndex - 1 > 0 ? int(int(this._roomList.pageIndex - 1)) : int(int(1));
        break;
      case this._nextBtn:
        this._roomList.pageIndex = this._roomList.pageIndex + 1 <= this._roomList.pageCount ? int(int(this._roomList.pageIndex + 1)) : int(int(this._roomList.pageCount));
        break;
      case this._lastPagBtn:
        this._roomList.pageIndex = this._roomList.pageCount;
    }
  }

  createRoom(param1: MouseEvent): void {
  }

  roomEnterConfirmSucceed(param1: CrazyTankSocketEvent): void {
    var _loc4_: BaseAlerFrame = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    this._roomVO = this._model.roomList.get(_loc3_);
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._roomVO.roomType != 3) {
      if (this._roomVO.roomID <= 4) {
        _loc4_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.hotSpring.comfirm"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        _loc4_.moveEnable = false;
        _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
      }
      else {
        _loc4_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.hotSpring.comfirm1"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        _loc4_.moveEnable = false;
        _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
      }
    }
  }

  __alertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    ObjectUtils.disposeObject(_loc2_);
    if (_loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.confirmRoomEnter();
    }
  }

  confirmRoomEnter(): void {
    var _loc1_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.Gold < 10000) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      _loc1_.moveEnable = false;
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
      return;
    }
    if (this._controller) {
      this._controller.roomEnter(this._roomVO.roomID, "");
    }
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

  quickEnterRoom(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._controller.quickEnterRoom();
  }

  RoomEnterPassword(param1: string, param2: HotSpringRoomInfo): void {
  }

  show(): void {
    this._controller.addChild(this);
    this._controller.hotSpringEnter();
  }

  hide(): void {
    this._controller.removeChild(this);
  }

  dispose(): void {
    this.removeEvent();
    if (this._quickEnterBtn) {
      ObjectUtils.disposeObject(this._quickEnterBtn);
    }
    this._quickEnterBtn = null;
    if (this._creatRoomBtn) {
      ObjectUtils.disposeObject(this._creatRoomBtn);
    }
    this._creatRoomBtn = null;
    if (this._firstPageBtn) {
      ObjectUtils.disposeObject(this._firstPageBtn);
    }
    this._firstPageBtn = null;
    if (this._preBtn) {
      ObjectUtils.disposeObject(this._preBtn);
    }
    this._preBtn = null;
    if (this._nextBtn) {
      ObjectUtils.disposeObject(this._nextBtn);
    }
    this._nextBtn = null;
    if (this._lastPagBtn) {
      ObjectUtils.disposeObject(this._lastPagBtn);
    }
    this._lastPagBtn = null;
    if (this._roomCurCount) {
      ObjectUtils.disposeObject(this._roomCurCount);
    }
    this._roomCurCount = null;
    if (this._roomCount) {
      ObjectUtils.disposeObject(this._roomCount);
    }
    this._roomCount = null;
    if (this._roomList) {
      ObjectUtils.disposeObject(this._roomList);
    }
    this._roomList = null;
    if (this._boxButton) {
      ObjectUtils.disposeObject(this._boxButton);
    }
    this._boxButton = null;
    this._model = null;
    this._controller = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._bigBG) {
      ObjectUtils.disposeObject(this._bigBG);
    }
    this._bigBG = null;
    if (this._freeBG) {
      ObjectUtils.disposeObject(this._freeBG);
    }
    this._freeBG = null;
    if (this._roomListBG) {
      ObjectUtils.disposeObject(this._roomListBG);
    }
    this._roomListBG = null;
    if (this._chatFrame) {
      ObjectUtils.disposeObject(this._chatFrame);
    }
    this._chatFrame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HotSpringMainView, "hotSpring.view.HotSpringMainView", {
  implements: [Disposeable],
  fields(this: HotSpringMainView) {
    this._model ??= null;
    this._controller ??= null;
    this._roomList ??= null;
    this._boxButton ??= null;
    this._title ??= null;
    this._bigBG ??= null;
    this._freeBG ??= null;
    this._roomListBG ??= null;
    this._quickEnterBtn ??= null;
    this._creatRoomBtn ??= null;
    this._firstPageBtn ??= null;
    this._preBtn ??= null;
    this._nextBtn ??= null;
    this._lastPagBtn ??= null;
    this._roomCurCount ??= null;
    this._roomCount ??= null;
    this._chatFrame ??= null;
    this._roomVO ??= null;
  },
});
