// Gerado de `room/view/RoomViewerItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PlayerPortraitView } from "../../ddt/view/PlayerPortraitView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { RoomManager } from "../RoomManager";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { GameManager } from "../../game/GameManager";
import { RoomInfo } from "../model/RoomInfo";
import { RoomEvent } from "../../ddt/events/RoomEvent";
import { RoomPlayerEvent } from "../events/RoomPlayerEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { PlayerTipManager } from "../../ddt/manager/PlayerTipManager";
import { Point } from "@ddt/flash/geom/Point";
import { IMController } from "../../im/IMController";
import type { ScaleLeftRightImage } from "../../com/pickgliss/ui/image/ScaleLeftRightImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { RoomPlayer } from "../model/RoomPlayer";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { GameInfo } from "../../game/model/GameInfo";
import type { Event } from "@ddt/flash/events/Event";

export class RoomViewerItem extends Sprite {
  declare _bg: ScaleLeftRightImage;
  declare _bgWidth: number;
  declare _waitingBitmap: Bitmap;
  declare _closeBitmap: Bitmap;
  declare _headFigureFrame: Bitmap;
  declare _info: RoomPlayer;
  declare _portrait: PlayerPortraitView;
  declare _kickOutBtn: SimpleBitmapButton;
  declare _viewInfoBtn: SimpleBitmapButton;
  declare _addFriendBtn: SimpleBitmapButton;
  declare _nameTxt: FilterFrameText;
  declare _place: number;
  declare _opened: boolean;
  declare _loadingMode: boolean;

  static readonly LONG: number = 170;
  static readonly SHORT: number = 110;

  constructor(param1: number = 8, param2: number = 170) {
    param1 |= 0; param2 >>>= 0;
    super();
    $init(this);
    this._place = param1;
    this._bgWidth = param2;
    this.init();
  }

  init(): void {
    this.buttonMode = true;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("room.ViewerItemBg");
    this._waitingBitmap = ComponentFactory.Instance.creatBitmap("asset.room.ViewerWaiting");
    this._closeBitmap = ComponentFactory.Instance.creatBitmap("asset.room.ViewerClose");
    this._headFigureFrame = ComponentFactory.Instance.creatBitmap("asset.room.ViewerHeadFigureFrame");
    this._viewInfoBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.RoomPlayerItem.ViewInfoButton");
    this._kickOutBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.RoomPlayerItem.kickOutButton");
    this._addFriendBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.RoomPlayerItem.addFriendButton");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("room.ViewerItemNameTxt");
    this._viewInfoBtn.transparentEnable = this._kickOutBtn.transparentEnable = this._addFriendBtn.transparentEnable = true;
    this._portrait = new PlayerPortraitView("right");
    this._portrait.isShowFrame = false;
    this._portrait.scaleX = this._portrait.scaleY = 0.6;
    PositionUtils.setPos(this._portrait, "asset.room.ViewerItemPortraitPos");
    this._addFriendBtn.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.addFriend");
    this._viewInfoBtn.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.view");
    this._kickOutBtn.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.exitRoom");
    this._bg.width = this._bgWidth;
    if (this._bgWidth == RoomViewerItem.SHORT) {
      this._addFriendBtn.x -= RoomViewerItem.LONG - RoomViewerItem.SHORT;
      this._viewInfoBtn.x -= RoomViewerItem.LONG - RoomViewerItem.SHORT;
      this._kickOutBtn.x -= RoomViewerItem.LONG - RoomViewerItem.SHORT;
      this._nameTxt.width -= RoomViewerItem.LONG - RoomViewerItem.SHORT;
    }
    this.setCenterPos(this._waitingBitmap);
    this.addChild(this._bg);
    this.addChild(this._waitingBitmap);
    this.initEvents();
  }

  set opened(param1: boolean) {
    this._opened = param1;
    if (this._opened && this._info == null) {
      if (this.contains(this._closeBitmap)) {
        this.removeChild(this._closeBitmap);
      }
      this.setCenterPos(this._waitingBitmap);
      this.addChildAt(this._waitingBitmap, 1);
      this.buttonMode = true;
    }
    else if (this._info == null) {
      if (this.contains(this._waitingBitmap)) {
        this.removeChild(this._waitingBitmap);
      }
      this.setCenterPos(this._closeBitmap);
      this.addChildAt(this._closeBitmap, 1);
      if (!RoomManager.Instance.current.selfRoomPlayer.isHost) {
        this.buttonMode = false;
      }
    }
  }

  set loadingMode(param1: boolean) {
    if (param1) {
      this._loadingMode = param1;
      if (this.contains(this._viewInfoBtn)) {
        this.removeChild(this._viewInfoBtn);
      }
      if (this.contains(this._kickOutBtn)) {
        this.removeChild(this._kickOutBtn);
      }
      if (this.contains(this._addFriendBtn)) {
        this.removeChild(this._addFriendBtn);
      }
    }
  }

  setCenterPos(param1: DisplayObject): void {
    param1.x = (this._bgWidth - param1.width) / 2;
    param1.y = (this._bg.height - param1.height) / 2;
  }

  get info(): RoomPlayer {
    return this._info;
  }

  set info(param1: RoomPlayer) {
    var _loc2_: GameInfo = null;
    if (param1 != null && param1.isSelf) {
      MainToolBar.Instance.setRoomStartState();
      MainToolBar.Instance.setReturnEnable(true);
    }
    this._kickOutBtn.enable = RoomManager.Instance.current.selfRoomPlayer.isHost;
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    if (this._info) {
      if (this.contains(this._closeBitmap)) {
        this.removeChild(this._closeBitmap);
      }
      if (this.contains(this._waitingBitmap)) {
        this.removeChild(this._waitingBitmap);
      }
      if (!this._loadingMode) {
        this.addChild(this._viewInfoBtn);
        this.addChild(this._kickOutBtn);
        this.addChild(this._addFriendBtn);
      }
      _loc2_ = GameManager.Instance.Current;
      if (!this._loadingMode && _loc2_ != null && _loc2_.hasNextMission && (RoomManager.Instance.current.type == RoomInfo.DUNGEON_ROOM || RoomManager.Instance.current.type == RoomInfo.ACADEMY_DUNGEON_ROOM || RoomManager.Instance.current.type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON)) {
        _loc2_.livingToViewer(this._info.playerInfo.ID, this._info.playerInfo.ZoneID);
      }
      this._info.place = this._place;
      this._portrait.info = this._info.playerInfo;
      this._nameTxt.text = this._info.playerInfo.NickName;
      this.addChild(this._headFigureFrame);
      this.addChild(this._portrait);
      this.addChild(this._nameTxt);
      if (this._info == RoomManager.Instance.current.selfRoomPlayer) {
        this.dispatchEvent(new RoomEvent(RoomEvent.VIEWER_ITEM_INFO_SET, [1]));
      }
      return;
    }
    if (this.contains(this._headFigureFrame)) {
      this.removeChild(this._headFigureFrame);
    }
    if (this.contains(this._portrait)) {
      this.removeChild(this._portrait);
    }
    if (this.contains(this._nameTxt)) {
      this.removeChild(this._nameTxt);
    }
    if (this.contains(this._viewInfoBtn)) {
      this.removeChild(this._viewInfoBtn);
    }
    if (this.contains(this._kickOutBtn)) {
      this.removeChild(this._kickOutBtn);
    }
    if (this.contains(this._addFriendBtn)) {
      this.removeChild(this._addFriendBtn);
    }
    this.setCenterPos(this._waitingBitmap);
    this.addChildAt(this._waitingBitmap, 1);
    this.dispatchEvent(new RoomEvent(RoomEvent.VIEWER_ITEM_INFO_SET, [0]));
  }

  __infoStateChange(param1: RoomPlayerEvent): void {
  }

  initEvents(): void {
    this._viewInfoBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._addFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._kickOutBtn.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__changePlace"));
    RoomManager.Instance.current.addEventListener(RoomEvent.STARTED_CHANGED, $m(this, "__updateBtns"));
    RoomManager.Instance.current.selfRoomPlayer.addEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__updateBtns"));
  }

  removeEvents(): void {
    this._viewInfoBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._addFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this._kickOutBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__changePlace"));
    RoomManager.Instance.current.removeEventListener(RoomEvent.STARTED_CHANGED, $m(this, "__updateBtns"));
    RoomManager.Instance.current.selfRoomPlayer.removeEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__updateBtns"));
  }

  __updateBtns(param1: Event): void {
    this.buttonMode = !RoomManager.Instance.current.started;
    if (this._info != null) {
      this.buttonMode = true;
    }
    this._kickOutBtn.enable = !RoomManager.Instance.current.started && RoomManager.Instance.current.selfRoomPlayer.isHost;
  }

  __changePlace(param1: MouseEvent): void {
    if (this._info) {
      PlayerInfoViewControl.view(this._info.playerInfo);
      SoundManager.instance.play("008");
      return;
    }
    if (RoomManager.Instance.current.started) {
      return;
    }
    if (RoomManager.Instance.current.selfRoomPlayer.isHost) {
      GameInSocketOut.sendGameRoomPlaceState(this._place, !!this._opened ? int(int(0)) : int(int(-1)));
    }
    else {
      if (!this._opened) {
        return;
      }
      if (RoomManager.Instance.current.selfRoomPlayer.isViewer) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("room.UnableToSwitchToAnotherViewer"));
      }
      else if (RoomManager.Instance.current.selfRoomPlayer.isReady) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("room.UnableToSwitchToAnotherViewerWhenIsReady"));
      }
      else {
        GameInSocketOut.sendGameRoomPlaceState(RoomManager.Instance.current.selfRoomPlayer.place, -1, true, this._place);
      }
    }
    SoundManager.instance.play("008");
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    switch (param1.currentTarget) {
      case this._viewInfoBtn:
        PlayerTipManager.show(this._info.playerInfo, this.localToGlobal(new Point(0, 0)).y);
        break;
      case this._addFriendBtn:
        IMController.Instance.addFriend(this._info.playerInfo.NickName);
        break;
      case this._kickOutBtn:
        GameInSocketOut.sendGameRoomKick(this._info.place);
    }
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg) {
      this._bg.dispose();
    }
    this._bg = null;
    if (this._waitingBitmap) {
      if (this._waitingBitmap.parent) {
        this._waitingBitmap.parent.removeChild(this._waitingBitmap);
      }
      this._waitingBitmap.bitmapData.dispose();
      this._waitingBitmap = null;
    }
    if (this._closeBitmap) {
      if (this._closeBitmap.parent) {
        this._closeBitmap.parent.removeChild(this._closeBitmap);
      }
      this._closeBitmap.bitmapData.dispose();
      this._closeBitmap = null;
    }
    if (this._headFigureFrame) {
      if (this._headFigureFrame.parent) {
        this._headFigureFrame.parent.removeChild(this._headFigureFrame);
      }
      this._headFigureFrame.bitmapData.dispose();
      this._headFigureFrame = null;
    }
    this._info = null;
    if (this._nameTxt) {
      this._nameTxt.dispose();
    }
    this._nameTxt = null;
    if (this._portrait) {
      this._portrait.dispose();
    }
    this._portrait = null;
    if (this._viewInfoBtn) {
      this._viewInfoBtn.dispose();
    }
    this._viewInfoBtn = null;
    if (this._addFriendBtn) {
      this._addFriendBtn.dispose();
    }
    this._addFriendBtn = null;
    if (this._kickOutBtn) {
      this._kickOutBtn.dispose();
    }
    this._kickOutBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomViewerItem, "room.view.RoomViewerItem", {
  implements: [Disposeable],
  fields(this: RoomViewerItem) {
    this._bg ??= null;
    this._bgWidth ??= 0;
    this._waitingBitmap ??= null;
    this._closeBitmap ??= null;
    this._headFigureFrame ??= null;
    this._info ??= null;
    this._portrait ??= null;
    this._kickOutBtn ??= null;
    this._viewInfoBtn ??= null;
    this._addFriendBtn ??= null;
    this._nameTxt ??= null;
    this._place ??= 0;
    this._opened ??= false;
    this._loadingMode ??= false;
  },
  describe: "a:opened:Boolean:writeonly;a:loadingMode:Boolean:writeonly;a:info:room.model::RoomPlayer:readwrite",
});
