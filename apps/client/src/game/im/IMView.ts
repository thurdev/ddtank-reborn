// Gerado de `im/IMView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $m, $statics } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { LevelIcon } from "../ddt/view/common/LevelIcon";
import { SelectedButtonGroup } from "../com/pickgliss/ui/controls/SelectedButtonGroup";
import { IMListView } from "./IMListView";
import { ConsortiaListView } from "./ConsortiaListView";
import { CMFriendList } from "./CMFriendList";
import { LikeFriendListView } from "./LikeFriendListView";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IMLookupView } from "./IMLookupView";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { VipController } from "../vip/VipController";
import { PathManager } from "../ddt/manager/PathManager";
import { SharedManager } from "../ddt/manager/SharedManager";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PlayerPropertyEvent } from "../ddt/events/PlayerPropertyEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { IMController } from "./IMController";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../ddt/manager/SoundManager";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { StringHelper } from "../road7th/utils/StringHelper";
import { ServerManager } from "../ddt/manager/ServerManager";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { ChatManager } from "../ddt/manager/ChatManager";
import { ComponentSetting } from "../com/pickgliss/ui/ComponentSetting";
import { AcademyManager } from "../ddt/manager/AcademyManager";
import { AcademyFrameManager } from "../ddt/manager/AcademyFrameManager";
import { SocialContactManager } from "../socialContact/SocialContactManager";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { BagAndInfoManager } from "../bagAndInfo/BagAndInfoManager";
import { BagAndGiftFrame } from "../bagAndInfo/BagAndGiftFrame";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { PlayerState } from "../ddt/data/player/PlayerState";
import type { SelectedButton } from "../com/pickgliss/ui/controls/SelectedButton";
import type { AddBlackFrame } from "./AddBlackFrame";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { AddFriendFrame } from "./AddFriendFrame";
import type { MovieImage } from "../com/pickgliss/ui/image/MovieImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../com/pickgliss/ui/text/GradientText";
import type { PlayerPortraitView } from "../ddt/view/PlayerPortraitView";
import type { StateIconButton } from "./StateIconButton";
import type { DropList } from "../com/pickgliss/ui/controls/list/DropList";
import type { AutoReplyInput } from "./AutoReplyInput";
import type { Point } from "@ddt/flash/geom/Point";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { PlayerInfo } from "../ddt/data/player/PlayerInfo";

export class IMView extends Frame {
  declare _CMSelectedBtn: SelectedButton;
  declare _IMSelectedBtn: SelectedButton;
  declare _likePersonSelectedBtn: SelectedButton;
  declare _addBlackFrame: AddBlackFrame;
  declare _addBleak: BaseButton;
  declare _addFriend: BaseButton;
  declare _myAcademyBtn: BaseButton;
  declare _inviteBtn: TextButton;
  declare _addFriendFrame: AddFriendFrame;
  declare _bg: MovieImage;
  declare _consortiaListBtn: SelectedButton;
  declare _levelIcon: LevelIcon;
  declare _selectedButtonGroup: SelectedButtonGroup;
  declare _currentListType: number;
  declare _friendList: IMListView;
  declare _consortiaList: ConsortiaListView;
  declare _CMfriendList: CMFriendList;
  declare _likeFriendList: LikeFriendListView;
  declare _listContent: Sprite;
  declare _selfName: FilterFrameText;
  declare _vipName: GradientText;
  declare _playerPortrait: PlayerPortraitView;
  declare _imLookupView: IMLookupView;
  declare _stateSelectBtn: StateIconButton;
  declare _stateList: DropList;
  declare _replyInput: AutoReplyInput;
  declare _state: FilterFrameText;

  static IS_SHOW_SUB: boolean = false;
  declare static ALL_STATE: any[];
  static readonly FRIEND_LIST: number = 0;
  static readonly CMFRIEND_LIST: number = 2;
  static readonly CONSORTIA_LIST: number = 1;
  static readonly LIKEFRIEND_LIST: number = 3;

  constructor() {
    super();
    super.init();
    this.initContent();
    this.initEvent();
  }

  initContent(): void {
    var _loc1_: Point = null;
    this.titleText = LanguageMgr.GetTranslation("tank.game.ToolStripView.friend");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("IM.BGMovieImage");
    this.addToContent(this._bg);
    this._selfName = ComponentFactory.Instance.creatComponentByStylename("IM.IMList.selfName");
    this._selfName.text = PlayerManager.Instance.Self.NickName;
    if (PlayerManager.Instance.Self.IsVIP) {
      this._vipName = VipController.instance.getVipNameTxt(138, PlayerManager.Instance.Self.typeVIP);
      this._vipName.textSize = 18;
      this._vipName.x = this._selfName.x;
      this._vipName.y = this._selfName.y;
      this._vipName.text = this._selfName.text;
      this.addToContent(this._vipName);
    }
    else {
      this.addToContent(this._selfName);
    }
    this._IMSelectedBtn = ComponentFactory.Instance.creatComponentByStylename("IMView.IMSelectedBtn");
    this._IMSelectedBtn.transparentEnable = true;
    this.addToContent(this._IMSelectedBtn);
    if (PathManager.CommnuntyMicroBlog()) {
      this._CMSelectedBtn = ComponentFactory.Instance.creatComponentByStylename("IMView.MBSelectedBtn");
      this._CMSelectedBtn.transparentEnable = true;
      this.addToContent(this._CMSelectedBtn);
      if (SharedManager.Instance.isCommunity && PathManager.CommunityExist()) {
        this._CMSelectedBtn.visible = true;
      }
      else {
        this._CMSelectedBtn.visible = false;
      }
    }
    else {
      this._CMSelectedBtn = ComponentFactory.Instance.creatComponentByStylename("IMView.CMSelectedBtn");
      this._CMSelectedBtn.transparentEnable = true;
      if (SharedManager.Instance.isCommunity && PathManager.CommunityExist()) {
        this.addToContent(this._CMSelectedBtn);
      }
      else {
        this._CMSelectedBtn.visible = false;
      }
    }
    this._consortiaListBtn = ComponentFactory.Instance.creatComponentByStylename("IMView.consortiaListBtn");
    this._consortiaListBtn.transparentEnable = true;
    this.addToContent(this._consortiaListBtn);
    this._likePersonSelectedBtn = ComponentFactory.Instance.creatComponentByStylename("IMView.LikeSelectedBtn");
    if (!(SharedManager.Instance.isCommunity && PathManager.CommunityExist())) {
      this._likePersonSelectedBtn.x = this._CMSelectedBtn.x;
    }
    this.addToContent(this._likePersonSelectedBtn);
    this._selectedButtonGroup = new SelectedButtonGroup();
    this._selectedButtonGroup.addSelectItem(this._IMSelectedBtn);
    this._selectedButtonGroup.addSelectItem(this._consortiaListBtn);
    this._selectedButtonGroup.addSelectItem(this._CMSelectedBtn);
    this._selectedButtonGroup.addSelectItem(this._likePersonSelectedBtn);
    this._selectedButtonGroup.selectIndex = 0;
    this._addFriend = ComponentFactory.Instance.creatComponentByStylename("IM.AddFriendBtn");
    this._addFriend.tipData = LanguageMgr.GetTranslation("tank.view.im.AddFriendFrame.add");
    this.addToContent(this._addFriend);
    this._addBleak = ComponentFactory.Instance.creatComponentByStylename("IM.AddBleakBtn");
    this._addBleak.tipData = LanguageMgr.GetTranslation("tank.view.im.AddBlackListFrame.btnText");
    this.addToContent(this._addBleak);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("IM.imView.LevelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_BIG);
    this.addToContent(this._levelIcon);
    this._listContent = new Sprite();
    this.addToContent(this._listContent);
    this._imLookupView = new IMLookupView();
    _loc1_ = ComponentFactory.Instance.creatCustomObject("IM.IMView.IMLookupViewPos");
    this._imLookupView.x = _loc1_.x;
    this._imLookupView.y = _loc1_.y;
    this.addToContent(this._imLookupView);
    this._myAcademyBtn = ComponentFactory.Instance.creatComponentByStylename("IMView.myAcademyBtn");
    this._myAcademyBtn.tipData = LanguageMgr.GetTranslation("im.IMView.myAcademyBtnTips");
    this.addToContent(this._myAcademyBtn);
    this._stateSelectBtn = ComponentFactory.Instance.creatCustomObject("IM.stateIconButton");
    this.addToContent(this._stateSelectBtn);
    this._stateList = ComponentFactory.Instance.creatComponentByStylename("IMView.stateList");
    this._stateList.targetDisplay = this._stateSelectBtn;
    this._stateList.showLength = 5;
    this._state = ComponentFactory.Instance.creatComponentByStylename("IM.stateIconBtn.stateNameTxt");
    this._state.text = "[" + PlayerManager.Instance.Self.playerState.convertToString() + "]";
    this.addToContent(this._state);
    this._replyInput = ComponentFactory.Instance.creatCustomObject("im.autoReplyInput");
    this.addToContent(this._replyInput);
    var _loc2_: SelfInfo = PlayerManager.Instance.Self;
    this._levelIcon.setInfo(_loc2_.Grade, _loc2_.Repute, _loc2_.WinCount, _loc2_.TotalCount, _loc2_.FightPower, _loc2_.Offer, true, false);
    this.showFigure();
    this._currentListType = 0;
    this.setListType();
    this.__onStateChange(new PlayerPropertyEvent("*", new Dictionary()));
  }

  __CMBtnClick(param1: MouseEvent): void {
    IMController.Instance.createConsortiaLoader();
    IMController.Instance.addEventListener(Event.COMPLETE, $m(this, "__CMFriendLoadComplete"));
    SoundManager.instance.play("008");
  }

  __CMFriendLoadComplete(param1: Event): void {
    IMController.Instance.removeEventListener(Event.COMPLETE, $m(this, "__CMFriendLoadComplete"));
    this._currentListType = IMView.CMFRIEND_LIST;
    this.setListType();
  }

  __IMBtnClick(param1: MouseEvent): void {
    this._currentListType = IMView.FRIEND_LIST;
    this.setListType();
    SoundManager.instance.play("008");
  }

  __inviteBtnClick(param1: MouseEvent): void {
    var _loc2_: URLRequest = null;
    var _loc3_: URLVariables = null;
    var _loc4_: URLLoader = null;
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMView.inviteInfo"));
    SoundManager.instance.play("008");
    if (!StringHelper.isNullOrEmpty(PathManager.CommunityInvite())) {
      _loc2_ = new URLRequest(PathManager.CommunityInvite());
      _loc3_ = new URLVariables();
      $dset(_loc3_, "fuid", String(PlayerManager.Instance.Self.LoginName));
      $dset(_loc3_, "fnick", PlayerManager.Instance.Self.NickName);
      $dset(_loc3_, "tuid", this._CMfriendList.currentCMFInfo.UserName);
      $dset(_loc3_, "serverid", String(ServerManager.Instance.AgentID));
      $dset(_loc3_, "rnd", Math.random());
      _loc2_.data = _loc3_;
      _loc4_ = new URLLoader(_loc2_);
      _loc4_.load(_loc2_);
    }
  }

  __consortiaListBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.ConsortiaID <= 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMView.infoText"));
      this._selectedButtonGroup.selectIndex = this._currentListType;
      return;
    }
    this._currentListType = IMView.CONSORTIA_LIST;
    this.setListType();
  }

  __likeBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._currentListType = IMView.LIKEFRIEND_LIST;
    this.setListType();
  }

  __addBleakBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._addFriendFrame && this._addFriendFrame.parent) {
      this._addFriendFrame.dispose();
      this._addFriendFrame = null;
    }
    if (this._addBlackFrame && this._addBlackFrame.parent) {
      this._addBlackFrame.dispose();
      this._addBlackFrame = null;
      return;
    }
    this._addBlackFrame = ComponentFactory.Instance.creat("AddBlackFrame");
    LayerManager.Instance.addToLayer(this._addBlackFrame, LayerManager.GAME_DYNAMIC_LAYER);
    if (StateManager.currentStateType == StateType.MAIN) {
      ChatManager.Instance.lock = false;
    }
    if (StateManager.currentStateType == StateType.FIGHTING) {
      ComponentSetting.SEND_USELOG_ID(127);
    }
  }

  __myAcademyClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.Grade >= AcademyManager.TARGET_PLAYER_MIN_LEVEL) {
      if (PlayerManager.Instance.Self.apprenticeshipState != AcademyManager.NONE_STATE) {
        AcademyManager.Instance.myAcademy();
      }
      else {
        AcademyFrameManager.Instance.showAcademyPreviewFrame();
      }
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMView.academyInfo"));
    }
  }

  _socialContactBtClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocialContactManager.Instance.showView();
  }

  __addFriendBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._currentListType == IMView.FRIEND_LIST || this._currentListType == IMView.CONSORTIA_LIST || this._currentListType == IMView.LIKEFRIEND_LIST) {
      if (this._addBlackFrame && this._addBlackFrame.parent) {
        this._addBlackFrame.dispose();
        this._addBlackFrame = null;
      }
      if (this._addFriendFrame && this._addFriendFrame.parent) {
        this._addFriendFrame.dispose();
        this._addFriendFrame = null;
        return;
      }
      this._addFriendFrame = ComponentFactory.Instance.creat("AddFriendFrame");
      LayerManager.Instance.addToLayer(this._addFriendFrame, LayerManager.GAME_DYNAMIC_LAYER);
    }
    else if (this._CMfriendList && this._CMfriendList.currentCMFInfo && this._CMfriendList.currentCMFInfo.IsExist) {
      IMController.Instance.addFriend(this._CMfriendList.currentCMFInfo.NickName);
    }
    if (StateManager.currentStateType == StateType.MAIN) {
      ChatManager.Instance.lock = false;
    }
    if (StateManager.currentStateType == StateType.FIGHTING) {
      ComponentSetting.SEND_USELOG_ID(126);
    }
  }

  showFigure(): void {
    var _loc1_: PlayerInfo = PlayerManager.Instance.Self;
    this._playerPortrait = ComponentFactory.Instance.creatCustomObject("im.PlayerPortrait", ["right"]);
    this._playerPortrait.info = _loc1_;
    this.addToContent(this._playerPortrait);
  }

  setListType(): void {
    if (this._friendList && this._friendList.parent) {
      this._friendList.parent.removeChild(this._friendList);
      this._friendList.dispose();
      this._friendList = null;
    }
    if (this._consortiaList && this._consortiaList.parent) {
      this._consortiaList.parent.removeChild(this._consortiaList);
      this._consortiaList.dispose();
      this._consortiaList = null;
    }
    if (this._CMfriendList && this._CMfriendList.parent) {
      this._CMfriendList.parent.removeChild(this._CMfriendList);
      this._CMfriendList.dispose();
      this._CMfriendList = null;
    }
    if (this._likeFriendList && this._likeFriendList.parent) {
      this._likeFriendList.parent.removeChild(this._likeFriendList);
      this._likeFriendList.dispose();
      this._likeFriendList = null;
    }
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("IM.IMList.listPos");
    switch (this._currentListType) {
      case 0:
        this._friendList = new IMListView();
        this._friendList.y = _loc1_.x;
        this._listContent.addChild(this._friendList);
        this._addBleak.visible = true;
        this._addFriend.visible = true;
        this._myAcademyBtn.visible = true;
        this._imLookupView.listType = IMView.FRIEND_LIST;
        break;
      case 1:
        this._consortiaList = new ConsortiaListView();
        this._consortiaList.y = _loc1_.x;
        this._listContent.addChild(this._consortiaList);
        this._addBleak.visible = true;
        this._addFriend.visible = true;
        this._myAcademyBtn.visible = true;
        this._imLookupView.listType = IMView.FRIEND_LIST;
        break;
      case 2:
        this._CMfriendList = new CMFriendList();
        this._CMfriendList.y = _loc1_.y;
        if (this._listContent) {
          this._listContent.addChild(this._CMfriendList);
        }
        this._addFriend.visible = false;
        this._addBleak.visible = false;
        this._myAcademyBtn.visible = false;
        this._imLookupView.listType = IMView.CMFRIEND_LIST;
        break;
      case IMView.LIKEFRIEND_LIST:
        this._likeFriendList = new LikeFriendListView();
        this._likeFriendList.y = _loc1_.x;
        if (this._listContent) {
          this._listContent.addChild(this._likeFriendList);
        }
        this._addBleak.visible = true;
        this._addFriend.visible = true;
        this._myAcademyBtn.visible = true;
        this._imLookupView.listType = IMView.LIKEFRIEND_LIST;
    }
    if (AcademyManager.Instance.isFighting()) {
      if (this._myAcademyBtn) {
        this._myAcademyBtn.visible = false;
      }
    }
  }

  initEvent(): void {
    this._IMSelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "__IMBtnClick"));
    this._CMSelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "__CMBtnClick"));
    this._consortiaListBtn.addEventListener(MouseEvent.CLICK, $m(this, "__consortiaListBtnClick"));
    this._likePersonSelectedBtn.addEventListener(MouseEvent.CLICK, $m(this, "__likeBtnClick"));
    this._addFriend.addEventListener(MouseEvent.CLICK, $m(this, "__addFriendBtnClick"));
    this._addBleak.addEventListener(MouseEvent.CLICK, $m(this, "__addBleakBtnClick"));
    if (this._myAcademyBtn) {
      this._myAcademyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__myAcademyClick"));
    }
    this._stateSelectBtn.addEventListener(MouseEvent.CLICK, $m(this, "__stateSelectClick"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__hideStateList"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onStateChange"));
  }

  __giftClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    BagAndInfoManager.Instance.showBagAndInfo(BagAndGiftFrame.GIFTVIEW);
  }

  __onStateChange(param1: PlayerPropertyEvent): void {
    if (PlayerManager.Instance.Self.playerState.StateID == 1) {
      this._replyInput.visible = false;
    }
    else {
      this._replyInput.visible = true;
    }
    if (param1.changedProperties.get("State")) {
      this._state.text = "[" + PlayerManager.Instance.Self.playerState.convertToString() + "]";
      this._stateSelectBtn.setFrame(PlayerManager.Instance.Self.playerState.StateID);
    }
  }

  __hideStateList(param1: MouseEvent): void {
    if (this._stateList.parent) {
      this._stateList.parent.removeChild(this._stateList);
    }
  }

  __stateSelectClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    param1.stopImmediatePropagation();
    if (this._stateList.parent == null) {
      this.addToContent(this._stateList);
    }
    this._stateList.dataList = IMView.ALL_STATE;
  }

  removeEvent(): void {
    this._IMSelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__IMBtnClick"));
    this._CMSelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__CMBtnClick"));
    this._consortiaListBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__consortiaListBtnClick"));
    this._likePersonSelectedBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__likeBtnClick"));
    this._addFriend.removeEventListener(MouseEvent.CLICK, $m(this, "__addFriendBtnClick"));
    this._addBleak.removeEventListener(MouseEvent.CLICK, $m(this, "__addBleakBtnClick"));
    IMController.Instance.removeEventListener(Event.COMPLETE, $m(this, "__CMFriendLoadComplete"));
    if (this._myAcademyBtn) {
      this._myAcademyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__myAcademyClick"));
    }
    this._stateSelectBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__stateSelectClick"));
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__hideStateList"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onStateChange"));
  }

  dispose(): void {
    IMController.Instance.isShow = false;
    this.removeEvent();
    if (this._bg && this._bg.parent) {
      this._bg.parent.removeChild(this._bg);
      this._bg.dispose();
      this._bg = null;
    }
    if (this._listContent && this._listContent.parent) {
      this._listContent.parent.removeChild(this._listContent);
      this._listContent = null;
    }
    if (this._selfName && this._selfName.parent) {
      this._selfName.parent.removeChild(this._selfName);
      this._selfName.dispose();
      this._selfName = null;
    }
    if (this._levelIcon && this._levelIcon.parent) {
      this._levelIcon.parent.removeChild(this._levelIcon);
      this._levelIcon.dispose();
      this._levelIcon = null;
    }
    if (this._consortiaListBtn && this._consortiaListBtn.parent) {
      this._consortiaListBtn.parent.removeChild(this._consortiaListBtn);
      this._consortiaListBtn.dispose();
      this._consortiaListBtn = null;
    }
    if (this._likePersonSelectedBtn) {
      ObjectUtils.disposeObject(this._likePersonSelectedBtn);
    }
    this._likePersonSelectedBtn = null;
    if (this._addFriend && this._addFriend.parent) {
      this._addFriend.parent.removeChild(this._addFriend);
      this._addFriend.dispose();
      this._addFriend = null;
    }
    if (this._addBleak && this._addBleak.parent) {
      this._addBleak.parent.removeChild(this._addBleak);
      this._addBleak.dispose();
      this._addBleak = null;
    }
    if (this._IMSelectedBtn && this._IMSelectedBtn.parent) {
      this._IMSelectedBtn.parent.removeChild(this._IMSelectedBtn);
      this._IMSelectedBtn.dispose();
      this._IMSelectedBtn = null;
    }
    if (this._CMSelectedBtn && this._CMSelectedBtn.parent) {
      this._CMSelectedBtn.parent.removeChild(this._CMSelectedBtn);
      this._CMSelectedBtn.dispose();
      this._CMSelectedBtn = null;
    }
    if (this._imLookupView && this._imLookupView.parent) {
      this._imLookupView.parent.removeChild(this._imLookupView);
      this._imLookupView.dispose();
      this._imLookupView = null;
    }
    if (this._friendList && this._friendList.parent) {
      this._friendList.parent.removeChild(this._friendList);
      this._friendList.dispose();
      this._friendList = null;
    }
    if (this._consortiaList && this._consortiaList.parent) {
      this._consortiaList.parent.removeChild(this._consortiaList);
      this._consortiaList.dispose();
      this._consortiaList = null;
    }
    if (this._CMfriendList && this._CMfriendList.parent) {
      this._CMfriendList.parent.removeChild(this._CMfriendList);
      this._CMfriendList.dispose();
      this._CMfriendList = null;
    }
    if (this._addFriendFrame) {
      this._addFriendFrame.dispose();
      this._addFriendFrame = null;
    }
    if (this._addBlackFrame) {
      this._addBlackFrame.dispose();
      this._addBlackFrame = null;
    }
    if (this._myAcademyBtn) {
      this._myAcademyBtn.dispose();
      this._myAcademyBtn = null;
    }
    if (this._stateList) {
      this._stateList.dispose();
      this._stateList = null;
    }
    if (this._stateSelectBtn) {
      this._stateSelectBtn.dispose();
      this._stateSelectBtn = null;
    }
    if (this._likeFriendList) {
      this._likeFriendList.dispose();
      this._likeFriendList = null;
    }
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    this._selectedButtonGroup.dispose();
    this._selectedButtonGroup = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(IMView, "im.IMView", {
  fields(this: IMView) {
    this._CMSelectedBtn ??= null;
    this._IMSelectedBtn ??= null;
    this._likePersonSelectedBtn ??= null;
    this._addBlackFrame ??= null;
    this._addBleak ??= null;
    this._addFriend ??= null;
    this._myAcademyBtn ??= null;
    this._inviteBtn ??= null;
    this._addFriendFrame ??= null;
    this._bg ??= null;
    this._consortiaListBtn ??= null;
    this._levelIcon ??= null;
    this._selectedButtonGroup ??= null;
    this._currentListType ??= 0;
    this._friendList ??= null;
    this._consortiaList ??= null;
    this._CMfriendList ??= null;
    this._likeFriendList ??= null;
    this._listContent ??= null;
    this._selfName ??= null;
    this._vipName ??= null;
    this._playerPortrait ??= null;
    this._imLookupView ??= null;
    this._stateSelectBtn ??= null;
    this._stateList ??= null;
    this._replyInput ??= null;
    this._state ??= null;
  },
});
$statics(IMView, ["ALL_STATE"], () => {
  IMView.ALL_STATE = [new PlayerState(PlayerState.ONLINE, PlayerState.MANUAL), new PlayerState(PlayerState.AWAY, PlayerState.MANUAL), new PlayerState(PlayerState.BUSY, PlayerState.MANUAL), new PlayerState(PlayerState.NO_DISTRUB, PlayerState.MANUAL), new PlayerState(PlayerState.SHOPPING, PlayerState.MANUAL)];
});
