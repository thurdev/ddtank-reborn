// Gerado de `im/IMLookupView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import { IMLookupItem } from "./IMLookupItem";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { DictionaryEvent } from "../road7th/data/DictionaryEvent";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import { PlayerTip } from "../ddt/view/tips/PlayerTip";
import { SoundManager } from "../ddt/manager/SoundManager";
import { IMView } from "./IMView";
import { PlayerInfo } from "../ddt/data/player/PlayerInfo";
import { ConsortiaPlayerInfo } from "../ddt/data/player/ConsortiaPlayerInfo";
import { ChatManager } from "../ddt/manager/ChatManager";
import { CMFriendInfo } from "../ddt/data/CMFriendInfo";
import { ConsortionModelControl } from "../consortion/ConsortionModelControl";
import { IMController } from "./IMController";
import { FriendListPlayer } from "../ddt/data/player/FriendListPlayer";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";
import type { ScaleBitmapImage } from "../com/pickgliss/ui/image/ScaleBitmapImage";
import type { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import type { InteractiveEvent } from "../com/pickgliss/events/InteractiveEvent";

export class IMLookupView extends Sprite {
  declare MAX_ITEM_NUM: number;
  declare ITEM_MAX_HEIGHT: number;
  declare ITEM_MIN_HEIGHT: number;
  declare _bg: Bitmap;
  declare _cleanUpBtn: SimpleBitmapButton;
  declare _inputText: TextInput;
  declare _bg2: ScaleBitmapImage;
  declare _currentList: any[];
  declare _itemArray: any[];
  declare _listType: number;
  declare _currentItemInfo: any;
  declare _currentItem: IMLookupItem;
  declare _list: VBox;
  declare _NAN: Bitmap;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.IM.lookUp_bg");
    this.addChild(this._bg);
    this._cleanUpBtn = ComponentFactory.Instance.creatComponentByStylename("IM.IMLookup.cleanUpBtn");
    this._cleanUpBtn.visible = false;
    this.addChild(this._cleanUpBtn);
    this._inputText = ComponentFactory.Instance.creatComponentByStylename("IM.IMLookup.textinput");
    this.addChild(this._inputText);
    this._bg2 = ComponentFactory.Instance.creatComponentByStylename("IM.IMLookup.lookUpBG");
    this._bg2.visible = false;
    this.addChild(this._bg2);
    this._list = ComponentFactory.Instance.creat("IM.IMLookup.lookupList");
    this.addChild(this._list);
    this._NAN = ComponentFactory.Instance.creatBitmap("asset.IM.NAN");
    this._NAN.visible = false;
    this.addChild(this._NAN);
  }

  initEvent(): void {
    this._inputText.addEventListener(Event.CHANGE, $m(this, "__textInput"));
    this._inputText.addEventListener(MouseEvent.CLICK, $m(this, "__inputClick"));
    this._inputText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__stopEvent"));
    PlayerManager.Instance.friendList.addEventListener(DictionaryEvent.REMOVE, $m(this, "__updateList"));
    if (PlayerManager.Instance.blackList) {
      PlayerManager.Instance.blackList.addEventListener(DictionaryEvent.REMOVE, $m(this, "__updateList"));
    }
    if (PlayerManager.Instance.recentContacts) {
      PlayerManager.Instance.recentContacts.addEventListener(DictionaryEvent.REMOVE, $m(this, "__updateList"));
    }
    this._cleanUpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cleanUpClick"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__stageClick"));
  }

  __inputClick(param1: MouseEvent): void {
    this.strTest();
  }

  __stageClick(param1: MouseEvent): void {
    if (DisplayUtils.isTargetOrContain($as(param1.target, DisplayObject), this._inputText) || $is(param1.target, ScaleFrameImage) || $is(param1.target, PlayerTip) || $is(param1.target, SimpleBitmapButton)) {
      return;
    }
    this.hide();
  }

  hide(): void {
    this._bg2.visible = false;
    this._NAN.visible = false;
    this._cleanUpBtn.visible = false;
    this._list.visible = false;
  }

  __stopEvent(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
  }

  __cleanUpClick(param1: MouseEvent): void {
    this._inputText.text = "";
    this.strTest();
    SoundManager.instance.play("008");
  }

  __updateList(param1: Event): void {
    if (this._list && this._list.visible) {
      this.strTest();
    }
  }

  __textInput(param1: Event): void {
    this.strTest();
  }

  strTest(): void {
    this.disposeItems();
    this.updateList();
    if (this._listType == IMView.FRIEND_LIST) {
      this.friendStrTest();
    }
    else if (this._listType == IMView.CMFRIEND_LIST) {
      this.CMFriendStrTest();
    }
    this.setFlexBg();
  }

  friendStrTest(): void {
    var _loc2_: string = null;
    var _loc3_: string = null;
    var _loc4_: IMLookupItem = null;
    var _loc5_: IMLookupItem = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._currentList.length) {
      if (this._itemArray.length >= this.MAX_ITEM_NUM) {
        this.setFlexBg();
        return;
      }
      _loc2_ = "";
      _loc3_ = "";
      if ($is(this._currentList[_loc1_], PlayerInfo)) {
        _loc2_ = ($as(this._currentList[_loc1_], PlayerInfo)).NickName;
        _loc3_ = this._inputText.text;
      }
      else if ($is(this._currentList[_loc1_], ConsortiaPlayerInfo)) {
        _loc2_ = ($as(this._currentList[_loc1_], ConsortiaPlayerInfo)).NickName;
        _loc3_ = this._inputText.text;
      }
      if (_loc3_ == "") {
        this.setFlexBg();
        return;
      }
      if (!_loc2_) {
        this.setFlexBg();
        return;
      }
      if (_loc2_.indexOf(this._inputText.text) != -1) {
        if ($is(this._currentList[_loc1_], PlayerInfo)) {
          _loc4_ = new IMLookupItem($as(this._currentList[_loc1_], PlayerInfo));
          _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
          this._list.addChild(_loc4_);
          this._itemArray.push(_loc4_);
        }
        else if ($is(this._currentList[_loc1_], ConsortiaPlayerInfo)) {
          if (this.testAlikeName(($as(this._currentList[_loc1_], ConsortiaPlayerInfo)).NickName)) {
            _loc5_ = new IMLookupItem($as(this._currentList[_loc1_], ConsortiaPlayerInfo));
            _loc5_.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
            this._list.addChild(_loc5_);
            this._itemArray.push(_loc5_);
          }
        }
      }
      _loc1_++;
    }
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    ChatManager.Instance.privateChatTo(($as(param1.currentTarget, IMLookupItem)).info.NickName, ($as(param1.currentTarget, IMLookupItem)).info.ID);
  }

  __clickHandler(param1: MouseEvent): void {
    this._currentItemInfo = ($as(param1.currentTarget, IMLookupItem)).info;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  CMFriendStrTest(): void {
    var _loc2_: string = null;
    var _loc3_: string = null;
    var _loc4_: IMLookupItem = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._currentList.length) {
      if (this._itemArray.length >= this.MAX_ITEM_NUM) {
        this.setFlexBg();
        return;
      }
      _loc2_ = ($as(this._currentList[_loc1_], CMFriendInfo)).NickName;
      if (_loc2_ == "") {
        _loc2_ = ($as(this._currentList[_loc1_], CMFriendInfo)).OtherName;
      }
      _loc3_ = this._inputText.text;
      if (_loc3_ == "") {
        this.setFlexBg();
        return;
      }
      if (_loc2_.indexOf(this._inputText.text) != -1) {
        _loc4_ = new IMLookupItem($as(this._currentList[_loc1_], CMFriendInfo));
        _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
        this._list.addChild(_loc4_);
        this._itemArray.push(_loc4_);
      }
      _loc1_++;
    }
  }

  setFlexBg(): void {
    if (this._inputText.text == "") {
      this._bg2.visible = false;
      this._NAN.visible = false;
      this._cleanUpBtn.visible = false;
    }
    else if (this._inputText.text != "" && this._itemArray.length == 0) {
      this._bg2.visible = true;
      this._bg2.height = this.ITEM_MAX_HEIGHT;
      this._NAN.visible = true;
      this._cleanUpBtn.visible = true;
      this._list.visible = true;
    }
    else {
      this._NAN.visible = false;
      this._cleanUpBtn.visible = true;
      this._bg2.visible = true;
      this._list.visible = true;
      if (this._itemArray) {
        this._bg2.height = this._itemArray.length * this.ITEM_MIN_HEIGHT == 0 ? Number(Number(this.ITEM_MAX_HEIGHT)) : Number(Number(this._itemArray.length * this.ITEM_MIN_HEIGHT));
      }
    }
  }

  disposeItems(): void {
    var _loc1_: number = 0;
    if (this._itemArray) {
      _loc1_ = 0;
      while (_loc1_ < this._itemArray.length) {
        ($as(this._itemArray[_loc1_], IMLookupItem)).removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
        ($as(this._itemArray[_loc1_], IMLookupItem)).dispose();
        _loc1_++;
      }
    }
    this._list.disposeAllChildren();
    this._itemArray = [];
  }

  updateList(): void {
    if (this._listType == 0) {
      this._currentList = [];
      this._currentList = PlayerManager.Instance.friendList.list;
      this._currentList = this._currentList.concat(ConsortionModelControl.Instance.model.memberList.list);
      if (PlayerManager.Instance.blackList && PlayerManager.Instance.blackList.list) {
        this._currentList = this._currentList.concat(PlayerManager.Instance.blackList.list);
      }
      if (PlayerManager.Instance.recentContacts && PlayerManager.Instance.recentContacts.list) {
        this._currentList = this._currentList.concat(IMController.Instance.getRecentContactsStranger());
      }
    }
    else if (this._listType == 2) {
      this._currentList = [];
      if (!PlayerManager.Instance.CMFriendList) {
        return;
      }
      this._currentList = PlayerManager.Instance.CMFriendList.list;
    }
  }

  testAlikeName(param1: string): boolean {
    var _loc2_: any[] = [];
    _loc2_ = PlayerManager.Instance.friendList.list;
    _loc2_ = _loc2_.concat(PlayerManager.Instance.blackList.list);
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if (($as(_loc2_[_loc3_], FriendListPlayer)).NickName == param1) {
        return false;
      }
      _loc3_++;
    }
    return true;
  }

  set listType(param1: number) {
    param1 |= 0;
    this._listType = param1;
    this.updateList();
  }

  get currentItemInfo(): any {
    return this._currentItemInfo;
  }

  dispose(): void {
    this._inputText.removeEventListener(Event.CHANGE, $m(this, "__textInput"));
    this._inputText.removeEventListener(MouseEvent.CLICK, $m(this, "__inputClick"));
    this._inputText.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__stopEvent"));
    PlayerManager.Instance.friendList.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__updateList"));
    if (PlayerManager.Instance.blackList) {
      PlayerManager.Instance.blackList.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__updateList"));
    }
    if (PlayerManager.Instance.recentContacts) {
      PlayerManager.Instance.recentContacts.addEventListener(DictionaryEvent.REMOVE, $m(this, "__updateList"));
    }
    this._cleanUpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__cleanUpClick"));
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__stageClick"));
    this.disposeItems();
    if (this._bg2) {
      this._bg2.dispose();
      this._bg2 = null;
    }
    if (this._bg && this._bg.bitmapData) {
      this._bg.bitmapData.dispose();
      this._bg = null;
    }
    if (this._cleanUpBtn) {
      this._cleanUpBtn.dispose();
      this._cleanUpBtn = null;
    }
    if (this._inputText) {
      this._inputText.dispose();
      this._inputText = null;
    }
    if (this._currentItem) {
      this._currentItem.dispose();
      this._currentItem = null;
    }
    if (this._list) {
      this._list.dispose();
      this._list = null;
    }
    if (this._NAN && this._NAN.bitmapData) {
      this._NAN.bitmapData.dispose();
      this._NAN = null;
    }
  }

}
$class(IMLookupView, "im.IMLookupView", {
  implements: [Disposeable],
  fields(this: IMLookupView) {
    this.MAX_ITEM_NUM = 8;
    this.ITEM_MAX_HEIGHT = 33;
    this.ITEM_MIN_HEIGHT = 28;
    this._bg ??= null;
    this._cleanUpBtn ??= null;
    this._inputText ??= null;
    this._bg2 ??= null;
    this._currentList ??= null;
    this._itemArray ??= null;
    this._listType ??= 0;
    this._currentItemInfo ??= undefined;
    this._currentItem ??= null;
    this._list ??= null;
    this._NAN ??= null;
  },
  describe: "c:MAX_ITEM_NUM:int;c:ITEM_MAX_HEIGHT:int;c:ITEM_MIN_HEIGHT:int;a:listType:int:writeonly;a:currentItemInfo:*:readonly",
});
