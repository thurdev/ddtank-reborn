// Gerado de `ddt/view/tips/PlayerTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { IMFriendPhotoCell } from "../../../im/IMFriendPhotoCell";
import { FriendGroupTip } from "./FriendGroupTip";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { PathManager } from "../../manager/PathManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { PlayerPropertyEvent } from "../../events/PlayerPropertyEvent";
import { PlayerManager } from "../../manager/PlayerManager";
import { StateManager } from "../../manager/StateManager";
import { StateType } from "../../states/StateType";
import { RoomManager } from "../../../room/RoomManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../../vip/VipController";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import { ConsortiaDutyManager } from "../../manager/ConsortiaDutyManager";
import { ConsortiaDutyType } from "../../data/ConsortiaDutyType";
import { AcademyManager } from "../../manager/AcademyManager";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { SocketManager } from "../../manager/SocketManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { ChurchManager } from "../../manager/ChurchManager";
import { ChatManager } from "../../manager/ChatManager";
import { PlayerInfoViewControl } from "../../../bagAndInfo/info/PlayerInfoViewControl";
import { IMController } from "../../../im/IMController";
import { System } from "@ddt/flash/system/System";
import { BagAndInfoManager } from "../../../bagAndInfo/BagAndInfoManager";
import { BagAndGiftFrame } from "../../../bagAndInfo/BagAndGiftFrame";
import { AcademyFrameManager } from "../../manager/AcademyFrameManager";
import { EffortManager } from "../../manager/EffortManager";
import { SoundManager } from "../../manager/SoundManager";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { IconButton } from "../../../com/pickgliss/ui/controls/IconButton";
import type { BasePlayer } from "../../data/player/BasePlayer";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { VipLevelIcon } from "../common/VipLevelIcon";

export class PlayerTip extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _line: ScaleBitmapImage;
  declare btnChallenge: IconButton;
  declare _chanllageEnable: boolean;
  declare _currentData: any;
  declare _info: BasePlayer;
  declare _btnAddFriend: IconButton;
  declare _btnCopyName: IconButton;
  declare _btnDemote: TextButton;
  declare _btnExpel: TextButton;
  declare _btnInvite: TextButton;
  declare _btnPromote: TextButton;
  declare _btnPresentGift: IconButton;
  declare _btnPrivateChat: IconButton;
  declare _btnPropose: BaseButton;
  declare _btnViewInfo: IconButton;
  declare _btnAcademy: IconButton;
  declare _One_one_chat: IconButton;
  declare _transferFriend: IconButton;
  declare _nameTxt: FilterFrameText;
  declare _vipName: GradientText;
  declare _clubTxt: FilterFrameText;
  declare _iconBtnsContainer: VBox;
  declare _bottomBtnsContainer: Sprite;
  declare _bottomBg: Bitmap;
  declare _vipIcon: VipLevelIcon;
  declare _photo: IMFriendPhotoCell;
  declare _friendGroup: FriendGroupTip;
  declare _timer: Timer;
  declare _friendOver: boolean;

  static readonly CHALLENGE: string = "challenge";
  static readonly X_MARGINAL: number = 10;
  static readonly Y_MARGINAL: number = 20;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._bottomBtnsContainer = new Sprite();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("playerTip.BG");
    this._line = ComponentFactory.Instance.creatComponentByStylename("playerTip.line");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("playerTip.NameTxt");
    this._vipIcon = ComponentFactory.Instance.creatCustomObject("playerTip.VipIcon");
    this._clubTxt = ComponentFactory.Instance.creatComponentByStylename("playerTip.ClubTxt");
    this._iconBtnsContainer = ComponentFactory.Instance.creatComponentByStylename("playerTip.ItemContainer");
    this.btnChallenge = ComponentFactory.Instance.creatComponentByStylename("playerTip.Challenge");
    this._btnPresentGift = ComponentFactory.Instance.creatComponentByStylename("playerTip.ItemPresentGift");
    this._btnAddFriend = ComponentFactory.Instance.creatComponentByStylename("playerTip.ItemMakeFriend");
    this._btnPrivateChat = ComponentFactory.Instance.creatComponentByStylename("playerTip.ItemPrivateChat");
    this._btnCopyName = ComponentFactory.Instance.creatComponentByStylename("playerTip.ItemCopyName");
    this._btnViewInfo = ComponentFactory.Instance.creatComponentByStylename("playerTip.ItemInfo");
    this._btnAcademy = ComponentFactory.Instance.creatComponentByStylename("playerTip.academyIcon");
    this._One_one_chat = ComponentFactory.Instance.creatComponentByStylename("playerTip.OneOnOneChat");
    this._transferFriend = ComponentFactory.Instance.creatComponentByStylename("PlayerTip.transferFriend");
    this._btnPropose = ComponentFactory.Instance.creatComponentByStylename("playerTip.ProposeBtn");
    this._bottomBg = ComponentFactory.Instance.creatBitmap("asset.playerTip.PlayerTipBottomBg");
    this._btnInvite = ComponentFactory.Instance.creatComponentByStylename("playerTip.PlayerTipInviteBtn");
    this._btnPromote = ComponentFactory.Instance.creatComponentByStylename("playerTip.PlayerTipPromoteBtn");
    this._btnDemote = ComponentFactory.Instance.creatComponentByStylename("playerTip.PlayerTipDemoteBtn");
    this._btnExpel = ComponentFactory.Instance.creatComponentByStylename("playerTip.PlayerTipExpelBtn");
    PositionUtils.setPos(this._bottomBtnsContainer, "playerTip.BottomPos");
    this._btnInvite.text = LanguageMgr.GetTranslation("tank.menu.Invite");
    this._btnPromote.text = LanguageMgr.GetTranslation("tank.menu.Up");
    this._btnDemote.text = LanguageMgr.GetTranslation("tank.menu.Down");
    this._btnExpel.text = LanguageMgr.GetTranslation("tank.menu.fire");
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(-3000, -3000, 6000, 6000);
    this.graphics.endFill();
    this.addChild(this._bg);
    this.addChild(this._line);
    this.addChild(this._clubTxt);
    this._iconBtnsContainer.addChild(this.btnChallenge);
    this._iconBtnsContainer.addChild(this._btnPresentGift);
    this._iconBtnsContainer.addChild(this._btnAddFriend);
    this._iconBtnsContainer.addChild(this._btnPrivateChat);
    this._iconBtnsContainer.addChild(this._btnCopyName);
    this._iconBtnsContainer.addChild(this._btnViewInfo);
    this._iconBtnsContainer.addChild(this._btnAcademy);
    this._iconBtnsContainer.addChild(this._One_one_chat);
    this._iconBtnsContainer.addChild(this._transferFriend);
    this.addChild(this._iconBtnsContainer);
    if (PathManager.solveChurchEnable()) {
      this.addChild(this._btnPropose);
    }
    this._bottomBtnsContainer.addChild(this._bottomBg);
    this._bottomBtnsContainer.addChild(this._btnInvite);
    this._bottomBtnsContainer.addChild(this._btnPromote);
    this._bottomBtnsContainer.addChild(this._btnDemote);
    this._bottomBtnsContainer.addChild(this._btnExpel);
    this.addChild(this._bottomBtnsContainer);
    this._friendGroup = new FriendGroupTip();
    PositionUtils.setPos(this._friendGroup, "groupTip.pos");
    this._timer = new Timer(200);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this.btnChallenge.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnPropose.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnInvite.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnPromote.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnDemote.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnExpel.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnPresentGift.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnAddFriend.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnPrivateChat.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnCopyName.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnViewInfo.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._btnAcademy.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._One_one_chat.addEventListener(MouseEvent.CLICK, $m(this, "__buttonsClick"));
    this._transferFriend.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this._transferFriend.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this._friendGroup.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__friendOverHandler"));
    this._friendGroup.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__friendOutHandler"));
    this._friendGroup.addEventListener(MouseEvent.CLICK, $m(this, "__friendClickHandler"));
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerHandler"));
    this._friendGroup.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__groupAddToStage"));
  }

  __groupAddToStage(param1: Event): void {
    PositionUtils.setPos(this._friendGroup, "groupTip.pos");
    if (this.y + 211 + this._friendGroup.height > StageReferance.stageHeight) {
      this._friendGroup.y = StageReferance.stageHeight - this._friendGroup.height - this.y;
    }
  }

  __friendClickHandler(param1: MouseEvent): void {
    this.removeChild(this._friendGroup);
    this._timer.stop();
    this.hide();
  }

  __friendOverHandler(param1: MouseEvent): void {
    this._friendOver = true;
  }

  __friendOutHandler(param1: MouseEvent): void {
    this._friendOver = false;
  }

  __timerHandler(param1: TimerEvent): void {
    if (!this._friendOver) {
      this.removeChild(this._friendGroup);
      this._timer.stop();
    }
  }

  __overHandler(param1: MouseEvent): void {
    this._friendGroup.update(this._info.NickName);
    this.addChild(this._friendGroup);
    this._timer.stop();
  }

  __outHandler(param1: MouseEvent): void {
    this._timer.reset();
    this._timer.start();
  }

  dispose(): void {
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get info(): BasePlayer {
    return this._info;
  }

  set playerInfo(param1: BasePlayer) {
    if (this._info) {
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onPropChange"));
    }
    this._info = param1;
    this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onPropChange"));
    this.update();
  }

  proposeEnable(param1: boolean): void {
    this._btnPropose.enable = param1;
  }

  setSelfDisable(param1: boolean): void {
    if (param1) {
      this._btnPrivateChat.enable = this._btnAddFriend.enable = this._btnPropose.enable = this.btnChallenge.enable = this._btnPresentGift.enable = false;
      this._btnPrivateChat.alpha = this._btnAddFriend.alpha = this._btnPropose.alpha = this.btnChallenge.alpha = this._btnPresentGift.alpha = 0.7;
    }
    else {
      if (this.checkShowPresent()) {
        this._btnPresentGift.enable = false;
        this._btnPresentGift.alpha = 0.7;
      }
      else {
        this._btnPresentGift.enable = true;
        this._btnPresentGift.alpha = 1;
      }
      this._btnPrivateChat.enable = this._btnAddFriend.enable = this._btnPropose.enable = this.btnChallenge.enable = true;
      this._btnPrivateChat.alpha = this._btnAddFriend.alpha = this._btnPropose.alpha = this.btnChallenge.alpha = 1;
    }
  }

  checkShowPresent(): boolean {
    if (PlayerManager.Instance.Self.Grade < 16) {
      return true;
    }
    if (StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.AUCTION || StateManager.currentStateType == StateType.SHOP || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW) {
      return true;
    }
    if (!StateManager.isExitRoom(StateManager.currentStateType)) {
      if (RoomManager.Instance.findRoomPlayer(PlayerManager.Instance.Self.ID).isReady || RoomManager.Instance.findRoomPlayer(PlayerManager.Instance.Self.ID).isViewer || RoomManager.Instance.current.started) {
        return true;
      }
    }
    return false;
  }

  show(param1: number): void {
    param1 |= 0;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER);
    var _loc2_: Point = new Point(StageReferance.stage.mouseX, StageReferance.stage.mouseY);
    this.x = _loc2_.x - this._bg.width;
    this.y = param1 - this._bg.height - (!!this._bottomBtnsContainer.visible ? this._bottomBg.height : 0);
    if (this.x < PlayerTip.X_MARGINAL) {
      this.x = PlayerTip.X_MARGINAL;
    }
    if (this.y < PlayerTip.Y_MARGINAL) {
      this.y = PlayerTip.Y_MARGINAL;
    }
    this._btnPropose.enable = !PlayerManager.Instance.Self.IsMarried && !this._info.IsMarried && PlayerManager.Instance.Self.Sex != this._info.Sex;
  }

  update(): void {
    var _loc1_: BasePlayer = null;
    if (this._info) {
      this._nameTxt.text = this._info.NickName;
      if (this._info.ID == PlayerManager.Instance.Self.ID) {
        _loc1_ = PlayerManager.Instance.Self;
      }
      else {
        _loc1_ = this._info;
      }
      if (_loc1_.IsVIP) {
        ObjectUtils.disposeObject(this._vipName);
        this._vipName = VipController.instance.getVipNameTxt(138, _loc1_.typeVIP);
        this._vipName.x = this._nameTxt.x;
        this._vipName.y = this._nameTxt.y;
        this._vipName.text = this._nameTxt.text;
        this.addChild(this._vipName);
        DisplayUtils.removeDisplay(this._nameTxt);
      }
      else {
        this.addChild(this._nameTxt);
        DisplayUtils.removeDisplay(this._vipName);
      }
      if (_loc1_.ID == PlayerManager.Instance.Self.ID || _loc1_.IsVIP) {
        this._vipIcon.setInfo(_loc1_);
        if (_loc1_.IsVIP || PlayerManager.Instance.Self.IsVIP) {
          this._vipIcon.filters = null;
        }
        else {
          this._vipIcon.filters = ComponentFactory.Instance.creatFilters("grayFilter");
        }
        this.addChild(this._vipIcon);
      }
      else if (this.contains(this._vipIcon)) {
        this.removeChild(this._vipIcon);
      }
      this._clubTxt.text = LanguageMgr.GetTranslation("tank.menu.ClubName") + (!!Boolean(_loc1_.ConsortiaName) ? _loc1_.ConsortiaName : "");
    }
    else {
      this._nameTxt.text = this._vipName.text = this._clubTxt.text = "";
    }
    if (_loc1_.ID == PlayerManager.Instance.Self.ID || _loc1_.Grade < 5 || PlayerManager.Instance.Self.Grade < 5) {
      this._One_one_chat.enable = false;
      this._One_one_chat.alpha = 0.7;
    }
    else {
      this._One_one_chat.enable = true;
      this._One_one_chat.alpha = 1;
    }
    if (_loc1_.ID == PlayerManager.Instance.Self.ID) {
      this.btnChallenge.enable = false;
    }
    else {
      this.btnChallenge.enable = StateManager.currentStateType == StateType.ROOM_LIST || StateManager.currentStateType == StateType.DUNGEON_LIST ? Boolean(Boolean(true)) : Boolean(Boolean(false));
      if (this.btnChallenge.enable) {
        this.btnChallenge.enable = PlayerManager.Instance.Self.Grade >= 12;
      }
      if (!this.btnChallenge.enable) {
        this.btnChallenge.alpha = 0.7;
      }
      else {
        this.btnChallenge.alpha = 1;
      }
    }
    if (PlayerManager.Instance.hasInFriendList(this._info.ID) && this._info.ID != PlayerManager.Instance.Self.ID) {
      this._transferFriend.enable = true;
      this._transferFriend.alpha = 1;
    }
    else {
      this._transferFriend.enable = false;
      this._transferFriend.alpha = 0.7;
    }
    if (_loc1_ && _loc1_.DutyLevel > PlayerManager.Instance.Self.DutyLevel && _loc1_.ID != PlayerManager.Instance.Self.ID) {
      if (_loc1_.ConsortiaID != 0 && _loc1_.ConsortiaID == PlayerManager.Instance.Self.ConsortiaID) {
        this._btnExpel.visible = ConsortiaDutyManager.GetRight(PlayerManager.Instance.Self.Right, ConsortiaDutyType._6_Expel);
        this._btnExpel.enable = true;
        this._btnPromote.visible = ConsortiaDutyManager.GetRight(PlayerManager.Instance.Self.Right, ConsortiaDutyType._12_UpGrade);
        this._btnPromote.enable = _loc1_.DutyLevel != 2;
        this._btnDemote.visible = ConsortiaDutyManager.GetRight(PlayerManager.Instance.Self.Right, ConsortiaDutyType._12_UpGrade);
        this._btnDemote.enable = _loc1_.DutyLevel != 5;
        this._btnInvite.visible = false;
      }
      else {
        this._btnPromote.visible = false;
        this._btnDemote.visible = false;
        this._btnExpel.visible = false;
      }
      this._bottomBtnsContainer.visible = this._btnExpel.visible || this._btnInvite.visible || this._btnPromote.visible || this._btnDemote.visible;
    }
    else {
      this._btnPromote.visible = false;
      this._btnDemote.visible = false;
      this._btnExpel.visible = false;
      this._bottomBtnsContainer.visible = false;
      if (_loc1_.ConsortiaID == 0 && PlayerManager.Instance.Self.ConsortiaID != 0 && _loc1_.ConsortiaName == "" && _loc1_.ID != PlayerManager.Instance.Self.ID) {
        this._btnInvite.visible = ConsortiaDutyManager.GetRight(PlayerManager.Instance.Self.Right, ConsortiaDutyType._2_Invite) && _loc1_.ConsortiaID == 0;
        this._bottomBtnsContainer.visible = this._btnInvite.visible;
      }
    }
    if ((_loc1_.apprenticeshipState == AcademyManager.NONE_STATE || _loc1_.apprenticeshipState == AcademyManager.MASTER_STATE) && _loc1_.ID != PlayerManager.Instance.Self.ID && _loc1_.ID != PlayerManager.Instance.Self.masterID && _loc1_.Grade >= AcademyManager.TARGET_PLAYER_MIN_LEVEL) {
      this._btnAcademy.enable = true;
      this._btnAcademy.alpha = 1;
    }
    else {
      this._btnAcademy.enable = false;
      this._btnAcademy.alpha = 0.7;
    }
    if (PlayerManager.isShowPHP) {
      if (!this._photo) {
        this._photo = new IMFriendPhotoCell();
        PositionUtils.setPos(this._photo, "playerTip.PhotoPos");
        this.addChild(this._photo);
      }
      this._photo.userID = String(_loc1_.LoginName);
    }
  }

  __buttonsClick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    if (this._info) {
      switch (param1.currentTarget) {
        case this._btnPromote:
          if (PlayerManager.Instance.Self.bagLocked) {
            BaglockedManager.Instance.show();
            return;
          }
          SocketManager.Instance.out.sendConsortiaMemberGrade(this._info.ID, true);
          break;
        case this._btnDemote:
          if (PlayerManager.Instance.Self.bagLocked) {
            BaglockedManager.Instance.show();
            return;
          }
          SocketManager.Instance.out.sendConsortiaMemberGrade(this._info.ID, false);
          break;
        case this._btnExpel:
          if (PlayerManager.Instance.Self.bagLocked) {
            BaglockedManager.Instance.show();
            return;
          }
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.DeleteMemberFrame.titleText"), LanguageMgr.GetTranslation("tank.menu.fireConfirm", this._info.NickName), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, false, LayerManager.ALPHA_BLOCKGOUND);
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
          break;
        case this._btnInvite:
          if (PlayerManager.Instance.Self.bagLocked) {
            BaglockedManager.Instance.show();
            return;
          }
          if (this._info.Grade < 7) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.playerTip.notInvite"));
          }
          else {
            SocketManager.Instance.out.sendConsortiaInvate(this._info.NickName);
          }
          break;
        case this._btnPropose:
          ChurchManager.instance.sendValidateMarry(this._info);
          break;
        case this.btnChallenge:
          this.dispatchEvent(new Event(PlayerTip.CHALLENGE));
          break;
        case this._btnPrivateChat:
          this.hide();
          ChatManager.Instance.privateChatTo(this._info.NickName, this._info.ID);
          break;
        case this._btnViewInfo:
          this.hide();
          PlayerInfoViewControl.viewByID(this._info.ID);
          PlayerInfoViewControl.isOpenFromBag = false;
          break;
        case this._btnAddFriend:
          this.hide();
          IMController.Instance.addFriend(this._info.NickName);
          break;
        case this._btnCopyName:
          System.setClipboard(this._info.NickName);
          break;
        case this._btnPresentGift:
          BagAndInfoManager.Instance.showBagAndInfo(BagAndGiftFrame.GIFTVIEW, this._info.NickName);
          break;
        case this._btnAcademy:
          this.requestApprentice();
          break;
        case this._One_one_chat:
          this.hide();
          IMController.Instance.alertPrivateFrame(this._info.ID);
      }
    }
  }

  requestApprentice(): void {
    if (AcademyManager.Instance.compareState(this._info, PlayerManager.Instance.Self)) {
      if (PlayerManager.Instance.Self.Grade >= AcademyManager.ACADEMY_LEVEL_MIN) {
        if (AcademyManager.Instance.isFreezes(false)) {
          AcademyFrameManager.Instance.showAcademyRequestApprenticeFrame(this._info);
        }
      }
      else if (AcademyManager.Instance.isFreezes(true)) {
        AcademyFrameManager.Instance.showAcademyRequestMasterFrame(this._info);
      }
    }
  }

  lookUpEffort(): void {
    if (PlayerManager.Instance.Self.ID != this._info.ID) {
      EffortManager.Instance.lookUpEffort(this._info.ID);
    }
    else if (!EffortManager.Instance.getMainFrameVisible()) {
      EffortManager.Instance.isSelf = true;
      EffortManager.Instance.switchVisible();
    }
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        SocketManager.Instance.out.sendConsortiaOut(this._info.ID);
    }
    _loc2_.dispose();
    _loc2_ = null;
  }

  __mouseClick(param1: Event): void {
    this.hide();
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
  }

  __onPropChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("DutyLevel")) {
      this._btnPromote.enable = this._info.DutyLevel != 2;
      this._btnDemote.enable = this._info.DutyLevel != 5;
      this._btnExpel.enable = ConsortiaDutyManager.GetRight(PlayerManager.Instance.Self.Right, ConsortiaDutyType._6_Expel);
    }
  }

  __sendBandChat(param1: MouseEvent): void {
    SocketManager.Instance.out.sendForbidSpeak(this._info.ID, true);
  }

  __sendNoBandChat(param1: MouseEvent): void {
    SocketManager.Instance.out.sendForbidSpeak(this._info.ID, false);
  }

  ok(): void {
    SocketManager.Instance.out.sendConsortiaOut(this._info.ID);
  }

}
$class(PlayerTip, "ddt.view.tips.PlayerTip", {
  implements: [Disposeable],
  fields(this: PlayerTip) {
    this._bg ??= null;
    this._line ??= null;
    this.btnChallenge ??= null;
    this._chanllageEnable = false;
    this._currentData ??= null;
    this._info ??= null;
    this._btnAddFriend ??= null;
    this._btnCopyName ??= null;
    this._btnDemote ??= null;
    this._btnExpel ??= null;
    this._btnInvite ??= null;
    this._btnPromote ??= null;
    this._btnPresentGift ??= null;
    this._btnPrivateChat ??= null;
    this._btnPropose ??= null;
    this._btnViewInfo ??= null;
    this._btnAcademy ??= null;
    this._One_one_chat ??= null;
    this._transferFriend ??= null;
    this._nameTxt ??= null;
    this._vipName ??= null;
    this._clubTxt ??= null;
    this._iconBtnsContainer ??= null;
    this._bottomBtnsContainer ??= null;
    this._bottomBg ??= null;
    this._vipIcon ??= null;
    this._photo ??= null;
    this._friendGroup ??= null;
    this._timer ??= null;
    this._friendOver = false;
  },
  describe: "a:info:ddt.data.player::BasePlayer:readonly;a:playerInfo:ddt.data.player::BasePlayer:writeonly",
});
