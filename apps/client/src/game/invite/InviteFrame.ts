// Gerado de `invite/InviteFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { NavButton } from "./view/NavButton";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { IMController } from "../im/IMController";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../ddt/manager/SoundManager";
import { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { Event } from "@ddt/flash/events/Event";
import { InvitePlayerInfo } from "./data/InvitePlayerInfo";
import { BasePlayer } from "../ddt/data/player/BasePlayer";
import { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { ConsortionModelControl } from "../consortion/ConsortionModelControl";
import { PlayerState } from "../ddt/data/player/PlayerState";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { ListPanel } from "../com/pickgliss/ui/controls/ListPanel";
import type { Point } from "@ddt/flash/geom/Point";
import type { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { FriendListPlayer } from "../ddt/data/player/FriendListPlayer";
import type { DictionaryData } from "../road7th/data/DictionaryData";

export class InviteFrame extends Frame {
  declare _visible: boolean;
  declare _resState: string;
  declare _listBack: DisplayObject;
  declare _refreshButton: TextButton;
  declare _cancelButton: TextButton;
  declare _hallButton: NavButton;
  declare _frientButton: NavButton;
  declare _brotherhoodButton: NavButton;
  declare _recentContactBtn: NavButton;
  declare _list: ListPanel;
  declare _listType: number;
  declare _changeComplete: boolean;
  declare _refleshCount: number;
  declare _invitePlayerInfos: any[];
  declare roomType: number;

  static readonly Brotherhood: number = 3;
  static readonly Friend: number = 1;
  static readonly Hall: number = 2;
  static readonly RECENT: number = 4;

  constructor() {
    super();
    this.configUi();
    this.addEvent();
    if (PlayerManager.Instance.Self.ConsortiaID != 0) {
      this.refleshList(InviteFrame.Brotherhood);
    }
    else {
      this.refleshList(InviteFrame.Friend);
    }
  }

  configUi(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this.titleText = LanguageMgr.GetTranslation("tank.invite.InviteView.request");
    this._listBack = ComponentFactory.Instance.creatComponentByStylename("invite.list.BackgroundList");
    this.addToContent(this._listBack);
    this._refreshButton = ComponentFactory.Instance.creatComponentByStylename("invite.RefreshButton");
    this._refreshButton.text = LanguageMgr.GetTranslation("tank.invite.InviteView.list");
    this.addToContent(this._refreshButton);
    this._cancelButton = ComponentFactory.Instance.creatComponentByStylename("invite.CancelButton");
    this._cancelButton.text = LanguageMgr.GetTranslation("tank.invite.InviteView.close");
    this.addToContent(this._cancelButton);
    this._hallButton = ComponentFactory.Instance.creatComponentByStylename("invite.HallButton");
    this.addToContent(this._hallButton);
    this._frientButton = ComponentFactory.Instance.creatComponentByStylename("invite.FrientButton");
    this.addToContent(this._frientButton);
    this._brotherhoodButton = ComponentFactory.Instance.creatComponentByStylename("invite.BrotherhoodButton");
    this.addToContent(this._brotherhoodButton);
    this._recentContactBtn = ComponentFactory.Instance.creatComponentByStylename("invite.recentButton");
    this.addToContent(this._recentContactBtn);
    if (PlayerManager.Instance.Self.ConsortiaID == 0) {
      _loc1_ = ComponentFactory.Instance.creatCustomObject("invite.NoConsortiaHallPos");
      this._hallButton.x = _loc1_.x;
      this._hallButton.y = _loc1_.y;
      _loc1_ = ComponentFactory.Instance.creatCustomObject("invite.NoConsortiaFrientPos");
      this._frientButton.x = _loc1_.x;
      this._frientButton.y = _loc1_.y;
      _loc1_ = ComponentFactory.Instance.creatCustomObject("invite.NoConsortiaBrotherhoodPos");
      this._brotherhoodButton.x = _loc1_.x;
      this._brotherhoodButton.y = _loc1_.y;
    }
    this._list = ComponentFactory.Instance.creatComponentByStylename("invite.List");
    this.addToContent(this._list);
    IMController.Instance.loadRecentContacts();
  }

  addEvent(): void {
    this._brotherhoodButton.addEventListener(MouseEvent.CLICK, $m(this, "__onNavClick"));
    this._frientButton.addEventListener(MouseEvent.CLICK, $m(this, "__onNavClick"));
    this._hallButton.addEventListener(MouseEvent.CLICK, $m(this, "__onNavClick"));
    this._recentContactBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onNavClick"));
    this._refreshButton.addEventListener(MouseEvent.CLICK, $m(this, "__onRefreshClick"));
    this._cancelButton.addEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SCENE_USERS_LIST, $m(this, "__onGetList"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  __response(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.__onCloseClick(null);
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.__onRefreshClick(null);
    }
  }

  removeEvent(): void {
    this._brotherhoodButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onNavClick"));
    this._frientButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onNavClick"));
    this._hallButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onNavClick"));
    this._recentContactBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onNavClick"));
    this._refreshButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onRefreshClick"));
    this._cancelButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.SCENE_USERS_LIST, $m(this, "__onGetList"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  __onKeyUp(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ESCAPE) {
      this.__onCloseClick(null);
    }
    else if (param1.keyCode == Keyboard.ENTER) {
      this.__onRefreshClick(null);
    }
  }

  __onRefreshClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._changeComplete) {
      if (this._listType == InviteFrame.Hall) {
        this.refleshList(this._listType, ++this._refleshCount);
      }
      else {
        this.refleshList(this._listType);
      }
    }
  }

  __onGetList(param1: CrazyTankSocketEvent): void {
    var _loc6_: PlayerInfo = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: any[] = [];
    var _loc4_: number = _loc2_.readByte();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc6_ = new PlayerInfo();
      _loc6_.ID = _loc2_.readInt();
      _loc6_.NickName = _loc2_.readUTF();
      _loc6_.typeVIP = _loc2_.readByte();
      _loc6_.VIPLevel = _loc2_.readInt();
      _loc6_.Sex = _loc2_.readBoolean();
      _loc6_.Grade = _loc2_.readInt();
      _loc6_.ConsortiaID = _loc2_.readInt();
      _loc6_.ConsortiaName = _loc2_.readUTF();
      _loc6_.Offer = _loc2_.readInt();
      _loc6_.WinCount = _loc2_.readInt();
      _loc6_.TotalCount = _loc2_.readInt();
      _loc6_.EscapeCount = _loc2_.readInt();
      _loc6_.Repute = _loc2_.readInt();
      _loc6_.FightPower = _loc2_.readInt();
      _loc3_.push(_loc6_);
      _loc5_++;
    }
    this.updateList(InviteFrame.Hall, _loc3_);
  }

  __onNavClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: NavButton = $as(param1.currentTarget, NavButton);
    if (!_loc2_.selected && this._changeComplete) {
      if (_loc2_ == this._brotherhoodButton) {
        this._changeComplete = false;
        if (PlayerManager.Instance.Self.ConsortiaID != 0) {
          this.refleshList(InviteFrame.Brotherhood);
        }
        else {
          this._changeComplete = true;
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.store.consortiaRateI"));
        }
      }
      else if (_loc2_ == this._hallButton) {
        this._changeComplete = false;
        this.refleshList(InviteFrame.Hall);
      }
      else if (_loc2_ == this._frientButton) {
        this._changeComplete = false;
        this.refleshList(InviteFrame.Friend);
      }
      else if (_loc2_ == this._recentContactBtn) {
        this._changeComplete = false;
        this.refleshList(InviteFrame.RECENT);
      }
    }
  }

  __onCloseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  updateList(param1: number, param2: any[]): void {
    param1 |= 0;
    var _loc3_: InvitePlayerInfo = null;
    var _loc5_: BasePlayer = null;
    var _loc6_: any[] = null;
    this._changeComplete = true;
    this.clearList();
    this.setListType(param1);
    this._invitePlayerInfos = [];
    var _loc4_: number = 0;
    while (_loc4_ < param2.length) {
      _loc5_ = $as(param2[_loc4_], BasePlayer);
      if (_loc5_.ID != PlayerManager.Instance.Self.ID) {
        _loc3_ = new InvitePlayerInfo();
        _loc3_.NickName = _loc5_.NickName;
        _loc3_.typeVIP = _loc5_.typeVIP;
        _loc3_.Sex = _loc5_.Sex;
        _loc3_.Grade = _loc5_.Grade;
        _loc3_.Repute = _loc5_.Repute;
        _loc3_.WinCount = _loc5_.WinCount;
        _loc3_.TotalCount = _loc5_.TotalCount;
        _loc3_.FightPower = _loc5_.FightPower;
        _loc3_.ID = _loc5_.ID;
        _loc3_.Offer = _loc5_.Offer;
        this._list.vectorListModel.insertElementAt(_loc3_, this.getInsertIndex(_loc5_));
        this._invitePlayerInfos.push(_loc3_);
      }
      _loc4_++;
    }
    if (param1 == InviteFrame.Friend) {
      _loc6_ = this._invitePlayerInfos;
      _loc6_ = IMController.Instance.sortAcademyPlayer(_loc6_);
      this._list.vectorListModel.clear();
      this._list.vectorListModel.appendAll(_loc6_);
    }
    this._list.list.updateListView();
    if (this._list.vectorListModel.elements.length > 0) {
      this._list.vScrollProxy = ScrollPanel.ON;
    }
    else {
      this._list.vScrollProxy = ScrollPanel.OFF;
    }
  }

  clearList(): void {
    this._list.vectorListModel.clear();
  }

  setFrame(param1: DisplayObject, param2: number): void {
    param2 |= 0;
    DisplayUtils.setFrame(param1, param2);
  }

  getInsertIndex(param1: BasePlayer): number {
    var _loc5_: PlayerInfo = null;
    var _loc3_: any[] = this._list.vectorListModel.elements;
    if (_loc3_.length == 0) {
      return 0;
    }
    var _loc4_: number = _loc3_.length - 1;
    while (_loc4_ >= 0) {
      _loc5_ = $as(_loc3_[_loc4_], PlayerInfo);
      if (!(param1.IsVIP && !_loc5_.IsVIP)) {
        if (!param1.IsVIP && _loc5_.IsVIP) {
          return _loc4_ + 1;
        }
      }
      _loc4_--;
    }
    return 0;
  }

  setListType(param1: number): void {
    param1 |= 0;
    if (this._listType == param1) {
      return;
    }
    this._listType = param1;
    if (this._listType == InviteFrame.Brotherhood) {
      this._brotherhoodButton.selected = true;
      this._frientButton.selected = false;
      this._hallButton.selected = false;
      this._recentContactBtn.selected = false;
    }
    else if (this._listType == InviteFrame.Friend) {
      this._brotherhoodButton.selected = false;
      this._frientButton.selected = true;
      this._hallButton.selected = false;
      this._recentContactBtn.selected = false;
    }
    else if (this._listType == InviteFrame.Hall) {
      this._brotherhoodButton.selected = false;
      this._frientButton.selected = false;
      this._hallButton.selected = true;
      this._recentContactBtn.selected = false;
      this._refleshCount = 0;
    }
    else if (this._listType == InviteFrame.RECENT) {
      this._brotherhoodButton.selected = false;
      this._frientButton.selected = false;
      this._hallButton.selected = false;
      this._recentContactBtn.selected = true;
    }
  }

  getInviteState(): boolean {
    return true;
  }

  __onResError(param1: UIModuleEvent): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onResComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onResError"));
  }

  __onResComplete(param1: UIModuleEvent): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onResComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onResError"));
    if (param1.module == UIModuleTypes.INVITE && this._visible) {
      this._resState = "complete";
      this.configUi();
      this.addEvent();
      if (PlayerManager.Instance.Self.ConsortiaID != 0) {
        this.refleshList(InviteFrame.Brotherhood);
      }
      else {
        this.refleshList(InviteFrame.Friend);
      }
    }
  }

  refleshList(param1: number, param2: number = 0): void {
    param1 |= 0; param2 |= 0;
    if (param1 == InviteFrame.Hall) {
      GameInSocketOut.sendGetScenePlayer(param2);
    }
    else if (param1 == InviteFrame.Friend) {
      this.updateList(InviteFrame.Friend, PlayerManager.Instance.onlineFriendList);
    }
    else if (param1 == InviteFrame.Brotherhood) {
      this.updateList(InviteFrame.Brotherhood, ConsortionModelControl.Instance.model.onlineConsortiaMemberList);
    }
    else if (param1 == InviteFrame.RECENT) {
      this.updateList(InviteFrame.RECENT, this.rerecentContactList);
    }
  }

  get rerecentContactList(): any[] {
    var _loc3_: FriendListPlayer = null;
    var _loc5_: number = 0;
    var _loc6_: PlayerState = null;
    var _loc1_: DictionaryData = PlayerManager.Instance.recentContacts;
    var _loc2_: any[] = IMController.Instance.recentContactsList;
    var _loc4_: any[] = [];
    if (_loc2_) {
      _loc5_ = 0;
      while (_loc5_ < _loc2_.length) {
        if (_loc2_[_loc5_] != 0) {
          _loc3_ = _loc1_.get(_loc2_[_loc5_]);
          if (_loc3_ && _loc4_.indexOf(_loc3_) == -1) {
            if (PlayerManager.Instance.findPlayer(_loc3_.ID, PlayerManager.Instance.Self.ZoneID)) {
              _loc6_ = new PlayerState(PlayerManager.Instance.findPlayer(_loc3_.ID, PlayerManager.Instance.Self.ZoneID).playerState.StateID);
              _loc3_.playerState = _loc6_;
            }
            if (_loc3_.playerState.StateID != PlayerState.OFFLINE) {
              _loc4_.push(_loc3_);
            }
          }
        }
        _loc5_++;
      }
    }
    return _loc4_;
  }

  dispose(): void {
    this._visible = false;
    if (this._resState == "loading") {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onResComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onResError"));
    }
    else {
      this.removeEvent();
      if (this._list) {
        ObjectUtils.disposeObject(this._list);
        this._list = null;
      }
      if (this._brotherhoodButton) {
        ObjectUtils.disposeObject(this._brotherhoodButton);
        this._brotherhoodButton = null;
      }
      if (this._frientButton) {
        ObjectUtils.disposeObject(this._frientButton);
        this._frientButton = null;
      }
      if (this._hallButton) {
        ObjectUtils.disposeObject(this._hallButton);
        this._hallButton = null;
      }
      if (this._cancelButton) {
        ObjectUtils.disposeObject(this._cancelButton);
        this._cancelButton = null;
      }
      if (this._refreshButton) {
        ObjectUtils.disposeObject(this._refreshButton);
        this._refreshButton = null;
      }
      if (this._listBack) {
        ObjectUtils.disposeObject(this._listBack);
        this._listBack = null;
      }
      if (this._recentContactBtn) {
        ObjectUtils.disposeObject(this._recentContactBtn);
        this._recentContactBtn = null;
      }
    }
    super.dispose();
  }

}
$class(InviteFrame, "invite.InviteFrame", {
  fields(this: InviteFrame) {
    this._visible = true;
    this._resState ??= null;
    this._listBack ??= null;
    this._refreshButton ??= null;
    this._cancelButton ??= null;
    this._hallButton ??= null;
    this._frientButton ??= null;
    this._brotherhoodButton ??= null;
    this._recentContactBtn ??= null;
    this._list ??= null;
    this._listType = 0;
    this._changeComplete = false;
    this._refleshCount = 0;
    this._invitePlayerInfos ??= null;
    this.roomType ??= 0;
  },
  describe: "v:roomType:int",
});
