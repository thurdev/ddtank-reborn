// Gerado de `room/view/RoomPlayerItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ChatBallPlayer } from "../../ddt/view/chat/chatBall/ChatBallPlayer";
import { Badge } from "../../consortion/view/selfConsortia/Badge";
import { RoomPlayerItemPet } from "./RoomPlayerItemPet";
import { Point } from "@ddt/flash/geom/Point";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { RoomManager } from "../RoomManager";
import { RoomInfo } from "../model/RoomInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { RoomEvent } from "../../ddt/events/RoomEvent";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ChatEvent } from "../../ddt/view/chat/ChatEvent";
import { BagStore } from "../../ddt/bagStore/BagStore";
import { RoomPlayerEvent } from "../events/RoomPlayerEvent";
import { Event } from "@ddt/flash/events/Event";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { WebSpeedEvent } from "../../ddt/events/WebSpeedEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerTipManager } from "../../ddt/manager/PlayerTipManager";
import { IMController } from "../../im/IMController";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ChatData } from "../../ddt/view/chat/ChatData";
import { ChatInputView } from "../../ddt/view/chat/ChatInputView";
import { Helpers } from "../../ddt/utils/Helpers";
import { GradeContainer } from "../../ddt/view/common/GradeContainer";
import { GameManager } from "../../game/GameManager";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { FaceContainer } from "../../ddt/view/FaceContainer";
import type { RoomCharacter } from "../../ddt/view/character/RoomCharacter";
import type { LevelIcon } from "../../ddt/view/common/LevelIcon";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { MarriedIcon } from "../../ddt/view/common/MarriedIcon";
import type { AcademyIcon } from "../../ddt/view/academyCommon/academyIcon/AcademyIcon";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { RoomPlayer } from "../model/RoomPlayer";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { GameInfo } from "../../game/model/GameInfo";

export class RoomPlayerItem extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _guild: Bitmap;
  declare _hitArea: Sprite;
  declare _kickOutBtn: SimpleBitmapButton;
  declare _viewInfoBtn: SimpleBitmapButton;
  declare _addFriendBtn: SimpleBitmapButton;
  declare _hostPic: Bitmap;
  declare _guildName: FilterFrameText;
  declare _playerName: FilterFrameText;
  declare _vipName: GradientText;
  declare _signal: ScaleFrameImage;
  declare _signalExplain: ScaleFrameImage;
  declare _ready: Bitmap;
  declare _face: FaceContainer;
  declare _chatballview: ChatBallPlayer;
  declare _chracter: RoomCharacter;
  declare _levelIcon: LevelIcon;
  declare _vipIcon: VipLevelIcon;
  declare _marriedIcon: MarriedIcon;
  declare _academyIcon: AcademyIcon;
  declare _badge: Badge;
  declare _iconContainer: VBox;
  declare _info: RoomPlayer;
  declare _opened: boolean;
  declare _place: number;
  declare _roomPlayerItemPet: RoomPlayerItemPet;
  declare _petHeadFrameBg: Bitmap;
  declare _switchInEnabled: boolean;
  declare _characterContainer: Sprite;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._place = param1;
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc2_: Point = null;
    this._chatballview = new ChatBallPlayer();
    PositionUtils.setPos(this._chatballview, "room.PlayerItemChatBallPos");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.RoomPlayerItemGBAsset");
    this._bg.setFrame(1);
    this.addChild(this._bg);
    this._hitArea = ComponentFactory.Instance.creatCustomObject("asset.room.playerItemClickArea");
    var _loc1_: Rectangle = ComponentFactory.Instance.creatCustomObject("asset.roomPlayerItem.hitRect");
    this._hitArea.graphics.beginFill(0, 0);
    this._hitArea.graphics.drawRect(_loc1_.x, _loc1_.y, _loc1_.width, _loc1_.height);
    this._hitArea.graphics.endFill();
    this._hitArea.buttonMode = true;
    this.addChild(this._hitArea);
    this._playerName = ComponentFactory.Instance.creatComponentByStylename("room.playerItemNameTxt");
    this._viewInfoBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.RoomPlayerItem.ViewInfoButton");
    this._kickOutBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.RoomPlayerItem.kickOutButton");
    this._addFriendBtn = ComponentFactory.Instance.creatComponentByStylename("asset.room.view.RoomPlayerItem.addFriendButton");
    this._viewInfoBtn.transparentEnable = this._kickOutBtn.transparentEnable = this._addFriendBtn.transparentEnable = true;
    this._addFriendBtn.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.addFriend");
    this._viewInfoBtn.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.view");
    this._kickOutBtn.tipData = LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.exitRoom");
    this.addChild(this._viewInfoBtn);
    this.addChild(this._kickOutBtn);
    this.addChild(this._addFriendBtn);
    this._iconContainer = ComponentFactory.Instance.creatComponentByStylename("asset.roomPlayerItem.iconContainer");
    this.addChild(this._iconContainer);
    this._guildName = ComponentFactory.Instance.creatComponentByStylename("room.playerItemGuildNamtTxt");
    this.addChild(this._guildName);
    this._guild = ComponentFactory.Instance.creatBitmap("asset.room.view.roomPlayerItemGuildTxtAsset");
    this.addChild(this._guild);
    this._face = ComponentFactory.Instance.creatCustomObject("asset.room.playerItemFace");
    this.addChild(this._face);
    _loc2_ = ComponentFactory.Instance.creatCustomObject("room.roomPlayerItem.facePos");
    if (RoomManager.Instance.current.type == RoomInfo.CHALLENGE_ROOM) {
      if (this._place % 2 == 1) {
        this._face.scaleX = 1;
        this._face.x = _loc2_.x;
      }
      else {
        this._face.scaleX = -1;
        this._face.x = _loc2_.y;
      }
    }
    else {
      this._face.scaleX = -1;
      this._face.x = _loc2_.y;
    }
  }

  updatePet(): void {
    if (this._info && this._info.playerInfo && this._info.playerInfo.currentPet && this._info.playerInfo.currentPet.IsEquip) {
      if (!this._roomPlayerItemPet) {
        this._petHeadFrameBg = ComponentFactory.Instance.creatBitmap("asset.ddtroom.playerItem.petHeadFrame");
        PositionUtils.setPos(this._petHeadFrameBg, "asset.ddtroom.playerItem.petHeadFramePos");
        this.addChild(this._petHeadFrameBg);
        this._roomPlayerItemPet = new RoomPlayerItemPet(this._petHeadFrameBg.width, this._petHeadFrameBg.height);
        PositionUtils.setPos(this._roomPlayerItemPet, "assets.ddtroom.roomPlayerItemPetPos");
        this._roomPlayerItemPet.mouseChildren = false;
        this._roomPlayerItemPet.mouseEnabled = true;
        this._roomPlayerItemPet.useHandCursor = true;
        this._roomPlayerItemPet.buttonMode = true;
        this.addChild(this._roomPlayerItemPet);
      }
      this._roomPlayerItemPet.updateView(this._info.playerInfo.currentPet);
    }
    else {
      this.removePet();
    }
  }

  removePet(): void {
    if (this._petHeadFrameBg) {
      ObjectUtils.disposeObject(this._petHeadFrameBg);
    }
    this._petHeadFrameBg = null;
    if (this._roomPlayerItemPet) {
      ObjectUtils.disposeObject(this._roomPlayerItemPet);
    }
    this._roomPlayerItemPet = null;
  }

  set switchInEnabled(param1: boolean) {
    this._switchInEnabled = param1;
    if (this._switchInEnabled && this._opened) {
      this._hitArea.visible = this._switchInEnabled;
    }
  }

  initEvents(): void {
    this._viewInfoBtn.addEventListener(MouseEvent.CLICK, $m(this, "__viewClickHandler"));
    this._addFriendBtn.addEventListener(MouseEvent.CLICK, $m(this, "__addFriendHandler"));
    this._kickOutBtn.addEventListener(MouseEvent.CLICK, $m(this, "__kickOutHandler"));
    this._hitArea.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    RoomManager.Instance.current.addEventListener(RoomEvent.STARTED_CHANGED, $m(this, "__startHandler"));
    ChatManager.Instance.addEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    ChatManager.Instance.model.addEventListener(ChatEvent.ADD_CHAT, $m(this, "__getChat"));
    BagStore.instance.addEventListener(BagStore.OPEN_BAGSTORE, $m(this, "__openStoreHandler"));
    BagStore.instance.addEventListener(BagStore.CLOSE_BAGSTORE, $m(this, "__closeStoreHandler"));
    RoomManager.Instance.current.selfRoomPlayer.addEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__updateButton"));
    this._chatballview.addEventListener(Event.COMPLETE, $m(this, "onComplete"));
  }

  __showExplain(param1: MouseEvent): void {
    this._signalExplain.visible = true;
    this._signalExplain.setFrame(this._signal.getFrame);
  }

  __hideExplain(param1: MouseEvent): void {
    this._signalExplain.visible = false;
  }

  __closeStoreHandler(param1: Event): void {
    if (this._chracter) {
      this._chracter.playAnimation();
    }
  }

  __openStoreHandler(param1: Event): void {
    if (this._chracter) {
      this._chracter.stopAnimation();
    }
  }

  removeEvents(): void {
    this._viewInfoBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__viewClickHandler"));
    this._addFriendBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__addFriendHandler"));
    this._kickOutBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__kickOutHandler"));
    this._hitArea.removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
    RoomManager.Instance.current.removeEventListener(RoomEvent.STARTED_CHANGED, $m(this, "__startHandler"));
    ChatManager.Instance.removeEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    ChatManager.Instance.model.removeEventListener(ChatEvent.ADD_CHAT, $m(this, "__getChat"));
    BagStore.instance.removeEventListener(BagStore.OPEN_BAGSTORE, $m(this, "__openStoreHandler"));
    BagStore.instance.removeEventListener(BagStore.CLOSE_BAGSTORE, $m(this, "__closeStoreHandler"));
    RoomManager.Instance.current.selfRoomPlayer.removeEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__updateButton"));
    if (this._info) {
      this._info.removeEventListener(RoomPlayerEvent.READY_CHANGE, $m(this, "__infoStateChange"));
      this._info.removeEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__infoStateChange"));
      this._info.playerInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__playerInfoChange"));
      this._info.webSpeedInfo.removeEventListener(WebSpeedEvent.STATE_CHANE, $m(this, "__updateWebSpeed"));
    }
    this._chatballview.removeEventListener(Event.COMPLETE, $m(this, "onComplete"));
  }

  __viewClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    PlayerTipManager.show(this._info.playerInfo, this.localToGlobal(new Point(0, 0)).y);
  }

  __addFriendHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    IMController.Instance.addFriend(this._info.playerInfo.NickName);
  }

  __kickOutHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    GameInSocketOut.sendGameRoomKick(this._place);
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._info) {
      PlayerInfoViewControl.view(this._info.playerInfo);
    }
    else {
      if (this._switchInEnabled && !RoomManager.Instance.current.selfRoomPlayer.isHost) {
        GameInSocketOut.sendGameRoomPlaceState(RoomManager.Instance.current.selfRoomPlayer.place, -1, true, this._place);
        return;
      }
      if (this._opened) {
        if (RoomManager.Instance.current.type == RoomInfo.CHALLENGE_ROOM) {
          if (RoomManager.Instance.canCloseItem(this)) {
            GameInSocketOut.sendGameRoomPlaceState(this._place, !!this._opened ? int(int(0)) : int(int(-1)));
          }
          else {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIPlayerItem.position"));
          }
        }
        else {
          GameInSocketOut.sendGameRoomPlaceState(this._place, !!this._opened ? int(int(0)) : int(int(-1)));
        }
      }
      else if (PlayerManager.Instance.Self.Grade >= 6) {
        GameInSocketOut.sendGameRoomPlaceState(this._place, !!this._opened ? int(int(0)) : int(int(-1)));
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.room.cantOpenMuti"));
      }
    }
  }

  __startHandler(param1: RoomEvent): void {
    this.updateButtons();
  }

  __updateButton(param1: RoomPlayerEvent): void {
    this.updateButtons();
  }

  onComplete(param1: Event): void {
    if (this._chatballview.parent) {
      this._chatballview.parent.removeChild(this._chatballview);
    }
  }

  __infoStateChange(param1: RoomPlayerEvent): void {
    this.updatePlayerState();
    this.updateButtons();
  }

  __playerInfoChange(param1: PlayerPropertyEvent): void {
    this.updateInfoView();
  }

  __getFace(param1: ChatEvent): void {
    if (this._info == null) {
      return;
    }
    var _loc2_: any = param1.data;
    if (_loc2_["playerid"] == this._info.playerInfo.ID) {
      this._face.setFace(_loc2_["faceid"]);
    }
    this.addChild(this._face);
  }

  __getChat(param1: ChatEvent): void {
    if (this._info == null) {
      return;
    }
    var _loc2_: ChatData = (param1.data as ChatData).clone();
    if (_loc2_.senderID == this._info.playerInfo.ID && (_loc2_.channel == ChatInputView.CURRENT || _loc2_.channel == ChatInputView.TEAM)) {
      this.addChild(this._chatballview);
      _loc2_.msg = Helpers.deCodeString(_loc2_.msg);
      this._chatballview.setText(_loc2_.msg, this._info.playerInfo.paopaoType);
    }
  }

  set info(param1: RoomPlayer) {
    var _loc2_: GameInfo = null;
    var _loc3_: GradeContainer = null;
    if (this._info) {
      this._info.removeEventListener(RoomPlayerEvent.READY_CHANGE, $m(this, "__infoStateChange"));
      this._info.removeEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__infoStateChange"));
      this._info.playerInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__playerInfoChange"));
      this._info.webSpeedInfo.removeEventListener(WebSpeedEvent.STATE_CHANE, $m(this, "__updateWebSpeed"));
      this._info = null;
      this._face.clearFace();
    }
    this._info = param1;
    if (this._info == null) {
      if (RoomManager.Instance.current.selfRoomPlayer.isViewer) {
        this.switchInEnabled = true;
      }
    }
    if (this._info) {
      _loc2_ = GameManager.Instance.Current;
      if (_loc2_ != null && _loc2_.hasNextMission && (RoomManager.Instance.current.type == RoomInfo.DUNGEON_ROOM || RoomManager.Instance.current.type == RoomInfo.ACADEMY_DUNGEON_ROOM || RoomManager.Instance.current.type == RoomInfo.SPECIAL_ACTIVITY_DUNGEON)) {
        _loc2_.viewerToLiving(this._info.playerInfo.ID);
      }
      this._info.addEventListener(RoomPlayerEvent.READY_CHANGE, $m(this, "__infoStateChange"));
      this._info.addEventListener(RoomPlayerEvent.IS_HOST_CHANGE, $m(this, "__infoStateChange"));
      this._info.playerInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__playerInfoChange"));
      this._info.webSpeedInfo.addEventListener(WebSpeedEvent.STATE_CHANE, $m(this, "__updateWebSpeed"));
    }
    if (this._info && this._info.isSelf) {
      if (PlayerManager.Instance.Self.isUpGradeInGame && PlayerManager.Instance.Self.Grade > 15) {
        _loc3_ = new GradeContainer();
        _loc3_.playerGrade();
        _loc3_.x = 50;
        _loc3_.y = 30;
        this.addChild(_loc3_);
        PlayerManager.Instance.Self.isUpGradeInGame = false;
      }
    }
    this.updateView();
  }

  get info(): RoomPlayer {
    return this._info;
  }

  get place(): number {
    return this._place;
  }

  __updateWebSpeed(param1: WebSpeedEvent): void {
  }

  updateView(): void {
    this.updateBackground();
    this.updateInfoView();
    this.updateButtons();
    this.updatePlayerState();
  }

  updateBackground(): void {
    if (this._info) {
      if (RoomManager.Instance.current.isYellowBg()) {
        this._bg.setFrame(5);
      }
      else {
        this._bg.setFrame(this._info.team + 2);
      }
    }
    else {
      this._bg.setFrame(!!this._opened ? int(int(1)) : int(int(2)));
      if (this._chatballview.parent) {
        this._chatballview.parent.removeChild(this._chatballview);
      }
    }
  }

  updateInfoView(): void {
    ObjectUtils.disposeObject(this._vipIcon);
    this._vipIcon = null;
    ObjectUtils.disposeObject(this._marriedIcon);
    this._marriedIcon = null;
    ObjectUtils.disposeObject(this._academyIcon);
    this._academyIcon = null;
    ObjectUtils.disposeObject(this._badge);
    this._badge = null;
    if (this._ready && this._ready.visible) {
      this._ready.visible = false;
    }
    if (this._info) {
      if (this._characterContainer == null) {
        if (this._chracter == null) {
          this._chracter = this._info.roomCharater;
        }
        this._info.resetCharacter();
        this._chracter.x = 20;
        this._characterContainer = new Sprite();
        this._characterContainer.addChild(this._chracter);
        this._characterContainer.x = 121;
        this._characterContainer.y = 32;
        this._chracter.show(false, this._info.team == 2 ? int(int(1)) : int(int(-1)));
        this._chracter.setShowLight(true);
        this._chracter.showGun = true;
        this._chracter.playAnimation();
        if (this._info.team == 2) {
          this._characterContainer.x = 11;
        }
        this.addChildAt(this._characterContainer, 1);
      }
      if (this._levelIcon == null) {
        this._levelIcon = ComponentFactory.Instance.creatCustomObject("roomPlayerItemLevelIcon");
        this.addChild(this._levelIcon);
      }
      this._levelIcon.setInfo(this._info.playerInfo.Grade, this._info.playerInfo.Repute, this._info.playerInfo.WinCount, this._info.playerInfo.TotalCount, this._info.playerInfo.FightPower, this._info.playerInfo.Offer, true, false);
      if (this._info.isSelf) {
        this._levelIcon.allowClick();
      }
      if (this._info.playerInfo.ID == PlayerManager.Instance.Self.ID || this._info.playerInfo.IsVIP) {
        if (this._vipIcon == null) {
          this._vipIcon = ComponentFactory.Instance.creatCustomObject("asset.room.VipIcon");
          this._vipIcon.setInfo(this._info.playerInfo);
          this._iconContainer.addChild(this._vipIcon);
          if (!this._info.playerInfo.IsVIP) {
            this._vipIcon.filters = ComponentFactory.Instance.creatFilters("grayFilter");
          }
          else {
            this._vipIcon.filters = null;
          }
        }
      }
      else if (this._vipIcon) {
        this._vipIcon.dispose();
        this._vipIcon = null;
      }
      this._playerName.text = this._info.playerInfo.NickName;
      if (this._info.playerInfo.IsVIP) {
        ObjectUtils.disposeObject(this._vipName);
        this._vipName = VipController.instance.getVipNameTxt(106, this._info.playerInfo.typeVIP);
        this._vipName.x = this._playerName.x;
        this._vipName.y = this._playerName.y;
        this._vipName.text = this._playerName.text;
        this.addChild(this._vipName);
        DisplayUtils.removeDisplay(this._playerName);
      }
      else {
        this.addChild(this._playerName);
        DisplayUtils.removeDisplay(this._vipName);
      }
      this._guildName.text = !!Boolean(this._info.playerInfo.ConsortiaName) ? this._info.playerInfo.ConsortiaName : "";
      this._guild.visible = true;
      if (this._info.isReady) {
        if (!this._ready) {
          this._ready = ComponentFactory.Instance.creatBitmap("asset.room.view.roomPlayerItemReadyIconAsset");
        }
        this.addChild(this._ready);
        this._ready.visible = true;
      }
      else if (this._ready && this._ready.visible) {
        this._ready.visible = false;
      }
      if (this._info.playerInfo.SpouseID > 0) {
        if (this._marriedIcon == null) {
          this._marriedIcon = ComponentFactory.Instance.creatCustomObject("asset.room.MarriedIcon");
          this._iconContainer.addChild(this._marriedIcon);
        }
        this._marriedIcon.tipData = { "nickName": this._info.playerInfo.SpouseName, "gender": this._info.playerInfo.Sex };
      }
      else {
        if (this._marriedIcon != null) {
          this._marriedIcon.dispose();
        }
        this._marriedIcon = null;
      }
      if (this._info.playerInfo.shouldShowAcademyIcon()) {
        if (!this._academyIcon) {
          this._academyIcon = ComponentFactory.Instance.creatCustomObject("room.roomPlayerItem.AcademyIcon");
          this._iconContainer.addChild(this._academyIcon);
        }
        this._academyIcon.tipData = this._info.playerInfo;
      }
      else if (this._academyIcon) {
        this._academyIcon.dispose();
        this._academyIcon = null;
      }
      if (this._info.playerInfo.ConsortiaID > 0 && this._info.playerInfo.badgeID > 0) {
        if (this._badge == null) {
          this._badge = new Badge();
          this._badge.showTip = true;
          this._iconContainer.addChild(this._badge);
        }
        this._badge.badgeID = this._info.playerInfo.badgeID;
        this._badge.tipData = this._info.playerInfo.ConsortiaName;
      }
      else {
        if (this._badge) {
          this._badge.dispose();
        }
        this._badge = null;
      }
      this.updatePet();
    }
    else {
      if (this._characterContainer) {
        this.removeChild(this._characterContainer);
      }
      if (this._chracter != null && this._characterContainer.contains(this._chracter)) {
        this._characterContainer.removeChild(this._chracter);
      }
      this._characterContainer = null;
      this._chracter = null;
      ObjectUtils.disposeObject(this._levelIcon);
      this._levelIcon = null;
      ObjectUtils.disposeObject(this._vipIcon);
      this._vipIcon = null;
      ObjectUtils.disposeObject(this._marriedIcon);
      this._marriedIcon = null;
      ObjectUtils.disposeObject(this._academyIcon);
      this._academyIcon = null;
      ObjectUtils.disposeObject(this._badge);
      this._badge = null;
      this._guildName.text = "";
      this._guild.visible = false;
      this._playerName.text = "";
      this.removePet();
      DisplayUtils.removeDisplay(this._vipName);
    }
  }

  updateButtons(): void {
    if (this._info) {
      this._viewInfoBtn.visible = this._addFriendBtn.visible = this._kickOutBtn.visible = this._hitArea.visible = true;
      if (this._info.isSelf) {
        this._kickOutBtn.enable = false;
      }
      else if (RoomManager.Instance.current.selfRoomPlayer.isHost) {
        if (RoomManager.Instance.current.started) {
          this._kickOutBtn.enable = false;
        }
        else {
          this._kickOutBtn.enable = true;
        }
      }
      else {
        this._kickOutBtn.enable = false;
      }
    }
    else {
      if (RoomManager.Instance.current.started) {
        this._hitArea.visible = false;
      }
      else if (RoomManager.Instance.current.selfRoomPlayer.isViewer && this._switchInEnabled && this._opened) {
        this._hitArea.visible = true;
      }
      else if (RoomManager.Instance.current.type == RoomInfo.SCORE_ROOM || RoomManager.Instance.current.type == RoomInfo.RANK_ROOM) {
        this._hitArea.visible = false;
      }
      else {
        this._hitArea.visible = RoomManager.Instance.current.selfRoomPlayer.isHost;
      }
      this._viewInfoBtn.visible = this._addFriendBtn.visible = this._kickOutBtn.visible = false;
    }
  }

  updatePlayerState(): void {
    if (this._info) {
      if (this._info.isReady) {
        if (!this._ready) {
          this._ready = ComponentFactory.Instance.creatBitmap("asset.room.view.roomPlayerItemReadyIconAsset");
        }
        this.addChild(this._ready);
        this._ready.visible = true;
      }
      else if (this._ready && this._ready.visible) {
        this._ready.visible = false;
      }
      if (this._info.isHost) {
        if (!this._hostPic) {
          this._hostPic = ComponentFactory.Instance.creatBitmap("asset.room.view.roomPlayerItemHostAsset");
        }
        this.addChild(this._hostPic);
        this._hostPic.visible = true;
      }
      else if (this._hostPic && this._hostPic.visible) {
        this._hostPic.visible = false;
      }
    }
    else {
      if (this._hostPic && this._hostPic.visible) {
        this._hostPic.visible = false;
      }
      if (this._ready && this._ready.visible) {
        this._ready.visible = false;
      }
    }
  }

  dispose(): void {
    this.removeEvents();
    this._bg.dispose();
    this._bg = null;
    this._kickOutBtn.dispose();
    this._kickOutBtn = null;
    this._viewInfoBtn.dispose();
    this._viewInfoBtn = null;
    this._addFriendBtn.dispose();
    this._addFriendBtn = null;
    if (this._hostPic) {
      if (this._hostPic.parent) {
        this._hostPic.parent.removeChild(this._hostPic);
      }
      this._hostPic.bitmapData.dispose();
    }
    this._hostPic = null;
    this._guildName.dispose();
    this._guildName = null;
    this.removeChild(this._guild);
    this._guild.bitmapData.dispose();
    this._guild = null;
    this._playerName.dispose();
    this._playerName = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    this._signal = null;
    this._signalExplain = null;
    if (this._ready) {
      this.removeChild(this._ready);
      this._ready.bitmapData.dispose();
    }
    this._ready = null;
    if (this._characterContainer) {
      this.removeChild(this._characterContainer);
    }
    if (this._chracter != null && this._characterContainer.contains(this._chracter)) {
      this._characterContainer.removeChild(this._chracter);
    }
    this._characterContainer = null;
    this._chracter = null;
    if (this._levelIcon) {
      this._levelIcon.dispose();
    }
    this._levelIcon = null;
    if (this._vipIcon) {
      this._vipIcon.dispose();
    }
    this._vipIcon = null;
    if (this._marriedIcon) {
      this._marriedIcon.dispose();
    }
    this._marriedIcon = null;
    if (this._face) {
      this._face.dispose();
    }
    this._face = null;
    ObjectUtils.disposeObject(this._badge);
    this._badge = null;
    ObjectUtils.disposeObject(this._iconContainer);
    this._iconContainer = null;
    if (this._chatballview) {
      this._chatballview.dispose();
    }
    this._chatballview = null;
    ObjectUtils.disposeObject(this._academyIcon);
    this._academyIcon = null;
    this._info = null;
    this.removePet();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get opened(): boolean {
    return this._opened;
  }

  set opened(param1: boolean) {
    this._opened = param1;
    this.updateView();
  }

}
$class(RoomPlayerItem, "room.view.RoomPlayerItem", {
  implements: [Disposeable],
  fields(this: RoomPlayerItem) {
    this._bg ??= null;
    this._guild ??= null;
    this._hitArea ??= null;
    this._kickOutBtn ??= null;
    this._viewInfoBtn ??= null;
    this._addFriendBtn ??= null;
    this._hostPic ??= null;
    this._guildName ??= null;
    this._playerName ??= null;
    this._vipName ??= null;
    this._signal ??= null;
    this._signalExplain ??= null;
    this._ready ??= null;
    this._face ??= null;
    this._chatballview ??= null;
    this._chracter ??= null;
    this._levelIcon ??= null;
    this._vipIcon ??= null;
    this._marriedIcon ??= null;
    this._academyIcon ??= null;
    this._badge ??= null;
    this._iconContainer ??= null;
    this._info ??= null;
    this._opened ??= false;
    this._place ??= 0;
    this._roomPlayerItemPet ??= null;
    this._petHeadFrameBg ??= null;
    this._switchInEnabled ??= false;
    this._characterContainer ??= null;
  },
  describe: "a:switchInEnabled:Boolean:writeonly;a:info:room.model::RoomPlayer:readwrite;a:place:int:readonly;a:opened:Boolean:readwrite",
});
