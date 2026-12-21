// Gerado de `im/IMListItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IDragable } from "../ddt/interfaces/IDragable";
import { IListCell } from "../com/pickgliss/ui/controls/cell/IListCell";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { IAcceptDrag } from "../ddt/interfaces/IAcceptDrag";
import { LevelIcon } from "../ddt/view/common/LevelIcon";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { SexIcon } from "../ddt/view/common/SexIcon";
import { FriendListPlayer } from "../ddt/data/player/FriendListPlayer";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import { Image } from "../com/pickgliss/ui/image/Image";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { PathManager } from "../ddt/manager/PathManager";
import { IMController } from "./IMController";
import { DoubleClickManager } from "../com/pickgliss/utils/DoubleClickManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { InteractiveEvent } from "../com/pickgliss/events/InteractiveEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ChatManager } from "../ddt/manager/ChatManager";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { PlayerTipManager } from "../ddt/manager/PlayerTipManager";
import { Point } from "@ddt/flash/geom/Point";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { PlayerState } from "../ddt/data/player/PlayerState";
import { VipController } from "../vip/VipController";
import { DragEffect } from "../bagAndInfo/cell/DragEffect";
import { DragManager } from "../ddt/manager/DragManager";
import { CellEvent } from "../ddt/events/CellEvent";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../com/pickgliss/ui/text/GradientText";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";
import type { Event } from "@ddt/flash/events/Event";
import type { InviteDialogFrame } from "./InviteDialogFrame";
import type { List } from "../com/pickgliss/ui/controls/list/List";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { CustomInfo } from "./info/CustomInfo";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";

export class IMListItemView extends Sprite {
  declare _titleBG: ScaleFrameImage;
  declare _friendBG: ScaleFrameImage;
  declare _triangle: ScaleFrameImage;
  declare _state: ScaleFrameImage;
  declare _isSelected: boolean;
  declare _type: number;
  declare _levelIcon: LevelIcon;
  declare _sexMoive: MovieClip;
  declare _sexIcon: SexIcon;
  declare _masterIcon: ScaleFrameImage;
  declare _nameText: FilterFrameText;
  declare _titleText: FilterFrameText;
  declare _numText: FilterFrameText;
  declare _info: FriendListPlayer;
  declare _myColorMatrix_filter: ColorMatrixFilter;
  declare _privateChatBtn: SimpleBitmapButton;
  declare _snsInviteBtn: SimpleBitmapButton;
  declare _deleteBtn: SimpleBitmapButton;
  declare _vipName: GradientText;
  declare _colorMatrixSp: Sprite;
  declare _CMFIcon: Image;
  declare _iconBitmap: Bitmap;
  declare _stateoldx: number;
  declare _city: ScaleFrameImage;
  declare _customInput: TextInput;
  declare _hasDouble: boolean;

  static MAX_CHAR: number = 7;
  static readonly FRIEND_ITEM: number = 0;
  static readonly TITLE_ITEM: number = 1;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this.buttonMode = true;
    this._myColorMatrix_filter = new ColorMatrixFilter([0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0, 0, 0, 1, 0]);
    this._colorMatrixSp = new Sprite();
    this._titleBG = ComponentFactory.Instance.creat("IM.item.titleItemBg");
    this._titleBG.setFrame(1);
    this.addChild(this._titleBG);
    this._triangle = ComponentFactory.Instance.creat("IM.item.triangle");
    this._triangle.setFrame(1);
    this.addChild(this._triangle);
    this.addChild(this._colorMatrixSp);
    this._titleText = ComponentFactory.Instance.creat("IM.item.title");
    this._titleText.text = "";
    this._colorMatrixSp.addChild(this._titleText);
    this._numText = ComponentFactory.Instance.creat("IM.item.title");
    this._numText.text = "";
    this._numText.x = this._titleText.x + this._titleText.width;
    this._colorMatrixSp.addChild(this._numText);
    this._friendBG = ComponentFactory.Instance.creat("IM.item.FriendItemBg");
    this._friendBG.setFrame(1);
    this._colorMatrixSp.addChild(this._friendBG);
    this._levelIcon = ComponentFactory.Instance.creatCustomObject("IM.item.levelIcon");
    this._levelIcon.setSize(LevelIcon.SIZE_SMALL);
    this._colorMatrixSp.addChild(this._levelIcon);
    this._sexMoive = $as(ClassUtils.CreatInstance("asset.IM.sexMoive"), MovieClip);
    this._colorMatrixSp.addChild(this._sexMoive);
    PositionUtils.setPos(this._sexMoive, "IM.IMListPlayerItemCell.sexIconPos");
    this._sexIcon = new SexIcon(false);
    this._sexMoive.content.addChild(this._sexIcon);
    this._masterIcon = ComponentFactory.Instance.creatComponentByStylename("core.im.masterRelationIcon");
    this._masterIcon.visible = false;
    this._sexMoive.content.addChild(this._masterIcon);
    this._city = ComponentFactory.Instance.creatComponentByStylename("core.im.CityIcon");
    this._sexMoive.content.addChild(this._city);
    this._sexMoive.gotoAndStop(1);
    this._nameText = ComponentFactory.Instance.creat("IM.item.name");
    this._nameText.text = "";
    this._privateChatBtn = ComponentFactory.Instance.creat("IM.friendItem.privateChatBtn");
    this._privateChatBtn.tipData = LanguageMgr.GetTranslation("tank.view.chat.ChannelListSelectView.private");
    this._privateChatBtn.visible = false;
    this._colorMatrixSp.addChild(this._privateChatBtn);
    this._snsInviteBtn = ComponentFactory.Instance.creatComponentByStylename("IM.friendItem.snsInviteBtn");
    this._snsInviteBtn.tipData = LanguageMgr.GetTranslation("ddt.view.SnsFrame.snsInviteBtnTipData");
    this._snsInviteBtn.visible = false;
    this.addChild(this._snsInviteBtn);
    this._deleteBtn = ComponentFactory.Instance.creat("IM.friendItem.deleteBtn");
    this._deleteBtn.tipData = LanguageMgr.GetTranslation("tank.view.im.IMFriendItem.delete");
    this._deleteBtn.visible = false;
    this.addChild(this._deleteBtn);
    this._state = ComponentFactory.Instance.creat("IM.item.FriendState");
    this._state.setFrame(1);
    this._stateoldx = int(this._state.x);
    this.addChild(this._state);
    if (PathManager.CommunityExist() && IMController.Instance.icon && IMController.Instance.icon.bitmapData) {
      this._iconBitmap = new Bitmap(IMController.Instance.icon.bitmapData);
      this._CMFIcon = new Image();
      this._CMFIcon.addChild(this._iconBitmap);
      this._CMFIcon.tipStyle = "ddt.view.tips.OneLineTip";
      this._CMFIcon.tipDirctions = "0,4,5";
      this._CMFIcon.tipData = LanguageMgr.GetTranslation("community");
      PositionUtils.setPos(this._CMFIcon, "IM.friendItem.CMFIconPos");
      this.addChild(this._CMFIcon);
      this._CMFIcon.visible = false;
    }
    DoubleClickManager.Instance.enableDoubleClick(this);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this._privateChatBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__privateChatBtnClick"));
    this._snsInviteBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__snsInviteBtnClick"));
    this._deleteBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__deleteBtnClick"));
    this.addEventListener(InteractiveEvent.CLICK, $m(this, "__itemClick"));
    this.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickhandler"));
    IMController.Instance.addEventListener(IMController.HAS_NEW_MESSAGE, $m(this, "__hasNewMessage"));
    IMController.Instance.addEventListener(IMController.ALERT_MESSAGE, $m(this, "__alertMessage"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__itemClick"));
    this._privateChatBtn.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__privateChatBtnClick"));
    this._snsInviteBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__snsInviteBtnClick"));
    this._deleteBtn.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__deleteBtnClick"));
    this.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickhandler"));
    IMController.Instance.removeEventListener(IMController.HAS_NEW_MESSAGE, $m(this, "__hasNewMessage"));
    IMController.Instance.removeEventListener(IMController.ALERT_MESSAGE, $m(this, "__alertMessage"));
  }

  __alertMessage(param1: Event): void {
    if (this._info && this._info.type == 1 && this._info.ID == IMController.Instance.changeID) {
      this._sexMoive.gotoAndStop(1);
    }
  }

  __hasNewMessage(param1: Event): void {
    if (this._info && this._info.type == 1 && this._info.ID == IMController.Instance.changeID) {
      this._sexMoive.gotoAndPlay(1);
    }
  }

  __doubleClickhandler(param1: InteractiveEvent): void {
    if (this._info.type == 0 && this._info.titleType >= 10) {
      this.createCustomInput();
      this._hasDouble = true;
    }
    if (this._info.type == 1 && this._info.Relation != 1) {
      IMController.Instance.alertPrivateFrame(this._info.ID);
    }
  }

  __customInputHandler(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
  }

  __deleteBtnClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    if (this._info.type == 0) {
      IMController.Instance.deleteGroup(this._info.titleType, this._info.titleText);
    }
    else if (IMController.Instance.titleType != 1 && IMController.Instance.titleType != 2) {
      IMController.Instance.deleteFriend(this._info.ID);
    }
    else if (IMController.Instance.titleType == 1) {
      IMController.Instance.deleteFriend(this._info.ID, true);
    }
    else {
      IMController.Instance.deleteRecentContacts(this._info.ID);
    }
  }

  __privateChatBtnClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    ChatManager.Instance.privateChatTo(this._info.NickName, this._info.ID, this._info);
    ChatManager.Instance.setFocus();
  }

  __snsInviteBtnClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    var _loc2_: InviteDialogFrame = ComponentFactory.Instance.creatComponentByStylename("InviteDialogFrame");
    _loc2_.setInfo(this._info.UserName);
    var _loc3_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.view.SnsFrame.snsInviteBtnTipData"));
    _loc3_.showCancel = false;
    _loc2_.info = _loc3_;
    _loc2_.setText(LanguageMgr.GetTranslation("ddt.view.SnsFrame.inputTextText"));
    _loc2_.show();
  }

  __itemClick(param1: InteractiveEvent): void {
    if (!($is(param1.target, SimpleBitmapButton)) && this._info.type == 1 && this._info.Relation != 1) {
      SoundManager.instance.play("008");
      PlayerTipManager.show(this._info, this.localToGlobal(new Point(0, 0)).y);
      this._deleteBtn.visible = false;
      this._privateChatBtn.visible = false;
      this._snsInviteBtn.visible = false;
      if (this._CMFIcon) {
        this._CMFIcon.visible = false;
      }
    }
    if (this._info.titleType == 3) {
      this._triangle.visible = false;
      this._numText.visible = false;
      this._titleText.visible = false;
      this.createCustomInput();
    }
  }

  createCustomInput(): void {
    if (this._customInput == null) {
      this._customInput = ComponentFactory.Instance.creatComponentByStylename("IM.item.customInput");
      this._customInput.maxChars = IMListItemView.MAX_CHAR;
      this.addChild(this._customInput);
      this._customInput.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
      this._customInput.addEventListener(MouseEvent.CLICK, $m(this, "__customInputHandler"));
      this._customInput.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__fucksOutHandler"));
    }
    this._customInput.setFocus();
  }

  __itemOver(param1: MouseEvent): void {
    if (!this._info.titleIsSelected) {
      this._titleBG.setFrame(2);
      this._friendBG.setFrame(2);
    }
    if (this._info.type == 1) {
      this._deleteBtn.visible = true;
      if (this._info.Relation == 1) {
        this._privateChatBtn.visible = false;
        this._snsInviteBtn.visible = false;
      }
      else if (PathManager.CommunityExist()) {
        if (this._info.playerState.StateID == 0) {
          this._privateChatBtn.visible = false;
          if (PathManager.CommunityFriendInvitedOnlineSwitch()) {
            this._snsInviteBtn.visible = true;
          }
          else {
            this._snsInviteBtn.visible = false;
          }
        }
        else {
          if (!this._state.visible) {
            this._privateChatBtn.visible = true;
          }
          this._snsInviteBtn.visible = false;
        }
        if (this._CMFIcon && this._info.BBSFriends && this._state.visible) {
          this._CMFIcon.visible = true;
        }
      }
      else if (!this._state.visible) {
        this._privateChatBtn.visible = true;
      }
    }
    else if (this._info.type == 0) {
      if (this._info.titleType >= 10) {
        this._deleteBtn.visible = true;
      }
    }
  }

  __itemOut(param1: MouseEvent): void {
    if (!this._info.titleIsSelected) {
      this._titleBG.setFrame(1);
      this._friendBG.setFrame(1);
    }
    this._deleteBtn.visible = false;
    this._privateChatBtn.visible = false;
    this._snsInviteBtn.visible = false;
    if (this._CMFIcon && this._info.BBSFriends) {
      this._CMFIcon.visible = false;
    }
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this._info = param1;
    this.update();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  update(): void {
    this.clearCustomInput();
    if (this._info.type == 0) {
      this.updateTilte();
    }
    else if (this._info.type == 1) {
      this.updateItem();
    }
    else {
      this.updateBtn();
    }
    this.updateItemState();
  }

  updateTilte(): void {
    DisplayUtils.removeDisplay(this._nameText, this._vipName);
    PositionUtils.setPos(this._deleteBtn, "ListItemView.titleDeletePos");
    this._sexMoive.visible = false;
    this._sexMoive.gotoAndStop(1);
    this._titleText.visible = this._numText.visible = this._triangle.visible = true;
    this._state.visible = this._friendBG.visible = this._levelIcon.visible = this._sexIcon.visible = false;
    this._privateChatBtn.visible = this._city.visible = false;
    this._deleteBtn.visible = this._snsInviteBtn.visible = this._masterIcon.visible = false;
    this._titleBG.visible = true;
    this._titleBG.setFrame(!!this._info.titleIsSelected ? int(int(1)) : int(int(3)));
    this._titleText.x = 20;
    this._titleText.text = this._info.titleText;
    this._numText.text = this._info.titleNumText;
    this._numText.x = this._titleText.x + this._titleText.width;
    this.filters = null;
  }

  clearCustomInput(): void {
    if (this._customInput) {
      this._customInput.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
      this._customInput.removeEventListener(MouseEvent.CLICK, $m(this, "__customInputHandler"));
      this._customInput.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__fucksOutHandler"));
      ObjectUtils.disposeObject(this._customInput);
    }
    this._customInput = null;
  }

  __fucksOutHandler(param1: FocusEvent): void {
    var _loc2_: CustomInfo[] = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (this._customInput) {
      this._info.titleIsSelected = false;
      if (this._hasDouble) {
        if (this._customInput.text != "" && !PlayerManager.Instance.checkHasGroupName(this._customInput.text)) {
          SocketManager.Instance.out.sendCustomFriends(3, this._info.titleType, this._customInput.text);
          this._hasDouble = false;
        }
      }
      else {
        this._titleText.visible = true;
        if (this._customInput.text != "" && !PlayerManager.Instance.checkHasGroupName(this._customInput.text)) {
          _loc2_ = PlayerManager.Instance.customList;
          if (_loc2_.length >= PlayerManager.CUSTOM_MAX + 2) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IM.MaxCustom"));
          }
          else {
            _loc3_ = 10;
            _loc4_ = 1;
            while (_loc4_ < _loc2_.length - 1) {
              if (_loc2_[_loc4_].ID != 9 + _loc4_) {
                _loc3_ = 9 + _loc4_;
                break;
              }
              if (_loc4_ == _loc2_.length - 2) {
                _loc3_ = 10 + _loc4_;
              }
              _loc4_++;
            }
            SocketManager.Instance.out.sendCustomFriends(1, _loc3_, this._customInput.text);
          }
        }
      }
      this.clearCustomInput();
    }
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      SoundManager.instance.play("008");
      this.__fucksOutHandler(null);
    }
  }

  updateBtn(): void {
    this._titleBG.visible = this._titleText.visible = this._numText.visible = this._triangle.visible = false;
    this._state.visible = this._friendBG.visible = this._levelIcon.visible = this._sexIcon.visible = this._privateChatBtn.visible = this._deleteBtn.visible = this._snsInviteBtn.visible = this._masterIcon.visible = false;
    DisplayUtils.removeDisplay(this._nameText, this._vipName);
  }

  updateItem(): void {
    this._sexMoive.visible = true;
    if (IMController.Instance.checkHasNew(this._info.ID)) {
      this._sexMoive.gotoAndPlay(1);
    }
    else {
      this._sexMoive.gotoAndStop(1);
    }
    PositionUtils.setPos(this._deleteBtn, "ListItemView.ItemDeletePos");
    this._state.visible = this._friendBG.visible = this._levelIcon.visible = this._sexIcon.visible = this._city.visible = true;
    this._masterIcon.visible = PlayerManager.Instance.Self.isMyApprent(this._info.ID) || PlayerManager.Instance.Self.isMyMaster(this._info.ID);
    this._city.visible = !this._masterIcon.visible && this._info.isSameCity;
    this._sexIcon.visible = !this._masterIcon.visible && !this._city.visible;
    if (this._info.isSameCity && this._info.playerState.StateID != PlayerState.OFFLINE) {
      if (this._info.Sex) {
        this._city.setFrame(1);
      }
      else {
        this._city.setFrame(2);
      }
    }
    else {
      this._city.visible = false;
    }
    if (PlayerManager.Instance.Self.isMyMaster(this._info.ID)) {
      if (this._info.Sex) {
        this._masterIcon.setFrame(1);
      }
      else {
        this._masterIcon.setFrame(2);
      }
    }
    else if (this._info.Sex) {
      this._masterIcon.setFrame(3);
    }
    else {
      this._masterIcon.setFrame(4);
    }
    switch (this._info.playerState.StateID) {
      case 0:
      case 1:
        this._state.visible = false;
        break;
      case 2:
        this._state.setFrame(1);
        break;
      case 3:
        this._state.setFrame(2);
        break;
      case 4:
        this._state.setFrame(4);
        break;
      case 5:
        this._state.setFrame(3);
    }
    this._titleBG.visible = this._titleText.visible = this._numText.visible = this._triangle.visible = false;
    this._friendBG.setFrame(1);
    this._levelIcon.setInfo(this._info.Grade, this._info.Repute, this._info.WinCount, this._info.TotalCount, this._info.FightPower, this._info.Offer, true);
    this._sexIcon.x = this._levelIcon.x + this._levelIcon.width + 2;
    this._sexIcon.setSex(this._info.Sex);
    this._masterIcon.x = this._sexIcon.x;
    this._nameText.x = this._sexIcon.x + this._sexIcon.width + 2;
    this._nameText.text = this._info.NickName;
    if (this._info.IsVIP) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = VipController.instance.getVipNameTxt(129, this._info.typeVIP);
      this._vipName.x = this._nameText.x;
      this._vipName.y = this._nameText.y;
      this._vipName.text = this._nameText.text;
      this._colorMatrixSp.addChild(this._vipName);
      DisplayUtils.removeDisplay(this._nameText);
    }
    else {
      this._colorMatrixSp.addChild(this._nameText);
      DisplayUtils.removeDisplay(this._vipName);
    }
    if (this._info.playerState.StateID == 0) {
      this._colorMatrixSp.filters = [this._myColorMatrix_filter];
    }
    else {
      this._colorMatrixSp.filters = null;
    }
    if (this._info.Relation == 1) {
      this.buttonMode = false;
      this._colorMatrixSp.filters = [this._myColorMatrix_filter];
    }
    this._state.x = this._nameText.x + this._nameText.width + this._stateoldx;
    if (this._state.visible) {
      this._privateChatBtn.visible = false;
    }
    this.updateMasetrIcon();
  }

  updateMasetrIcon(): void {
    var _loc1_: SelfInfo = PlayerManager.Instance.Self;
  }

  updateItemState(): void {
    if (this._info.titleIsSelected) {
      this.setItemSelectedState(true);
    }
    else {
      this.setItemSelectedState(false);
    }
  }

  setItemSelectedState(param1: boolean): void {
    if (param1) {
      this._triangle.setFrame(2);
      this._titleBG.setFrame(3);
      this._friendBG.setFrame(3);
    }
    else {
      this._triangle.setFrame(1);
      this._titleBG.setFrame(1);
      this._friendBG.setFrame(1);
    }
  }

  getSource(): IDragable {
    return this;
  }

  dragStop(param1: DragEffect): void {
    var _loc5_: boolean = false;
    var _loc2_: IMListItemView = $as(param1.target, IMListItemView);
    var _loc3_: FriendListPlayer = $as(param1.data, FriendListPlayer);
    var _loc4_: FriendListPlayer = $as(_loc2_.getCellValue(), FriendListPlayer);
    if (_loc2_ && _loc4_.type == 0 && (_loc4_.titleType >= 10 || _loc4_.titleType == 0)) {
      if (_loc3_.Relation == 1) {
        IMController.Instance.addFriend(_loc3_.NickName);
      }
      else {
        _loc5_ = PlayerManager.Instance.hasInFriendList(_loc3_.ID);
        if (_loc5_ || !_loc5_ && !IMController.Instance.isMaxFriend()) {
          SocketManager.Instance.out.sendAddFriend(_loc3_.NickName, _loc4_.titleType);
        }
      }
    }
    param1.action = DragEffect.NONE;
  }

  dragDrop(param1: DragEffect): void {
    if (this._info.type == 0) {
      DragManager.acceptDrag(this, DragEffect.NONE);
    }
  }

  dragStart(): void {
    if (this._info && this._info.type == 1) {
      DragManager.startDrag(this, this._info, this.createImg(), this.stage.mouseX, this.stage.mouseY, DragEffect.MOVE, true, false, false, false);
      this.dispatchEvent(new CellEvent(CellEvent.DRAGSTART));
    }
  }

  createImg(): DisplayObject {
    var _loc1_: Bitmap = new Bitmap(new BitmapData(this.width, this.height, false, 0), "auto", true);
    _loc1_.bitmapData.draw(this._colorMatrixSp);
    return _loc1_;
  }

  dispose(): void {
    this.removeEvent();
    if (this._colorMatrixSp) {
      if (this._colorMatrixSp.parent) {
        this._colorMatrixSp.parent.removeChild(this._colorMatrixSp);
      }
      this._colorMatrixSp = null;
      this._myColorMatrix_filter = null;
    }
    if (this._city) {
      ObjectUtils.disposeObject(this._city);
      this._city = null;
    }
    if (this._titleBG) {
      this._titleBG.dispose();
      this._titleBG = null;
    }
    if (this._friendBG) {
      this._friendBG.dispose();
      this._friendBG = null;
    }
    if (this._triangle) {
      this._triangle.dispose();
      this._triangle = null;
    }
    if (this._levelIcon) {
      this._levelIcon.dispose();
      this._levelIcon = null;
    }
    if (this._sexIcon) {
      this._sexIcon.dispose();
      this._sexIcon = null;
    }
    if (this._masterIcon) {
      this._masterIcon.dispose();
      this._masterIcon = null;
    }
    if (this._nameText) {
      this._nameText.dispose();
      this._nameText = null;
    }
    if (this._titleText) {
      this._titleText.dispose();
      this._titleText = null;
    }
    if (this._numText) {
      this._numText.dispose();
      this._numText = null;
    }
    if (this._privateChatBtn) {
      this._privateChatBtn.dispose();
      this._privateChatBtn = null;
    }
    if (this._snsInviteBtn) {
      this._snsInviteBtn.dispose();
      this._snsInviteBtn = null;
    }
    if (this._deleteBtn) {
      this._deleteBtn.dispose();
      this._deleteBtn = null;
    }
    if (this._CMFIcon) {
      this._CMFIcon.dispose();
      this._CMFIcon = null;
    }
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = null;
    }
    if (this._state) {
      ObjectUtils.disposeObject(this._state);
      this._state = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(IMListItemView, "im.IMListItemView", {
  implements: [IListCell, Disposeable, IDragable, IAcceptDrag],
  fields(this: IMListItemView) {
    this._titleBG ??= null;
    this._friendBG ??= null;
    this._triangle ??= null;
    this._state ??= null;
    this._isSelected ??= false;
    this._type ??= 0;
    this._levelIcon ??= null;
    this._sexMoive ??= null;
    this._sexIcon ??= null;
    this._masterIcon ??= null;
    this._nameText ??= null;
    this._titleText ??= null;
    this._numText ??= null;
    this._info ??= null;
    this._myColorMatrix_filter ??= null;
    this._privateChatBtn ??= null;
    this._snsInviteBtn ??= null;
    this._deleteBtn ??= null;
    this._vipName ??= null;
    this._colorMatrixSp ??= null;
    this._CMFIcon ??= null;
    this._iconBitmap ??= null;
    this._stateoldx ??= 0;
    this._city ??= null;
    this._customInput ??= null;
    this._hasDouble = false;
  },
});
