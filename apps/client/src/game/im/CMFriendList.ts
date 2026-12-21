// Gerado de `im/CMFriendList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { IMListItemView } from "./IMListItemView";
import { FriendListPlayer } from "../ddt/data/player/FriendListPlayer";
import { CMFriendInfo } from "../ddt/data/CMFriendInfo";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "../ddt/manager/SharedManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { PathManager } from "../ddt/manager/PathManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { Event } from "@ddt/flash/events/Event";
import { CMFriendItem } from "./CMFriendItem";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { VBox } from "../com/pickgliss/ui/controls/container/VBox";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { SelectedCheckButton } from "../com/pickgliss/ui/controls/SelectedCheckButton";
import type { Point } from "@ddt/flash/geom/Point";

export class CMFriendList extends Sprite {
  declare _list: VBox;
  declare _CMFriendArray: any[];
  declare _CMFriendItemArray: any[];
  declare _title: IMListItemView;
  declare _titleInfo: FriendListPlayer;
  declare _titleII: IMListItemView;
  declare _titleInfoII: FriendListPlayer;
  declare _currentTitleInfo: FriendListPlayer;
  declare _playCurrentPage: number;
  declare _playDDTListTotalPage: number;
  declare _unplayCurrentPage: number;
  declare _unplayDDTListTotalPage: number;
  declare _upPageBtn: BaseButton;
  declare _downPageBtn: BaseButton;
  declare _InviteBlogBtn: BaseButton;
  declare _switchBtn1: SelectedCheckButton;
  declare _switchBtn2: SelectedCheckButton;
  declare _currentCMFInfo: CMFriendInfo;

  static readonly LIST_MAX_NUM: number = 5;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._list = ComponentFactory.Instance.creatComponentByStylename("IM.CMFriendList.CMFriendList");
    this.addChild(this._list);
    this._CMFriendItemArray = [];
    this._upPageBtn = ComponentFactory.Instance.creatComponentByStylename("IM.CMFriendList.upPageBtn");
    this.addChild(this._upPageBtn);
    this._downPageBtn = ComponentFactory.Instance.creatComponentByStylename("IM.CMFriendList.downPageBtn");
    this.addChild(this._downPageBtn);
    this._InviteBlogBtn = ComponentFactory.Instance.creatComponentByStylename("IM.CMFriendList.InviteBlogBtn");
    this.addChild(this._InviteBlogBtn);
    this._switchBtn1 = ComponentFactory.Instance.creatComponentByStylename("core.switchBtn1");
    this._switchBtn1.selected = SharedManager.Instance.autoSnsSend;
    if (!this._switchBtn1.selected) {
      this._switchBtn1.tipData = LanguageMgr.GetTranslation("im.CMFriendList.switchBtn1.tipData1");
    }
    else {
      this._switchBtn1.tipData = LanguageMgr.GetTranslation("im.CMFriendList.switchBtn1.tipData2");
    }
    this.addChild(this._switchBtn1);
    this._switchBtn2 = ComponentFactory.Instance.creatComponentByStylename("core.switchBtn2");
    this._switchBtn2.selected = SharedManager.Instance.allowSnsSend;
    if (!this._switchBtn2.selected) {
      this._switchBtn2.tipData = LanguageMgr.GetTranslation("im.CMFriendList.switchBtn2.tipData1");
    }
    else {
      this._switchBtn2.tipData = LanguageMgr.GetTranslation("im.CMFriendList.switchBtn2.tipData2");
    }
    this.addChild(this._switchBtn2);
    if (!(PathManager.CommnuntyMicroBlog() && PathManager.CommnuntySinaSecondMicroBlog())) {
      this._InviteBlogBtn.visible = false;
      this._upPageBtn.x = 22;
      this._downPageBtn.x = 100;
      this._switchBtn1.x = 186;
      this._switchBtn2.x = 214;
    }
    this.initTitle();
    this.updatePageBtnState();
  }

  initTitle(): void {
    this._titleInfo = new FriendListPlayer();
    this._titleInfo.type = 0;
    this._titleInfo.titleType = 0;
    this._titleInfo.titleIsSelected = false;
    this._titleInfo.titleNumText = "";
    this._titleInfo.titleText = LanguageMgr.GetTranslation("im.CMFriendList.title");
    this._title = new IMListItemView();
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("IM.CMFriendList.titlePos");
    this._title.setCellValue(this._titleInfo);
    this._title.x = _loc1_.x;
    this._title.y = _loc1_.y;
    this.addChild(this._title);
    this._titleInfoII = new FriendListPlayer();
    this._titleInfoII.type = 0;
    this._titleInfoII.titleType = 1;
    this._titleInfoII.titleIsSelected = false;
    this._titleInfoII.titleNumText = "";
    this._titleInfoII.titleText = LanguageMgr.GetTranslation("im.CMFriendList.titleII");
    this._titleII = new IMListItemView();
    this._titleII.setCellValue(this._titleInfoII);
    this.addChild(this._titleII);
    this._currentTitleInfo = this._titleInfo;
    if (PlayerManager.Instance.CMFriendList) {
      this.creatItem();
      this.updateList();
    }
    else {
      this.updateListPos();
    }
    if (PathManager.CommnuntyMicroBlog() && PathManager.CommnuntySinaSecondMicroBlog()) {
      this._titleII.visible = false;
    }
  }

  initEvent(): void {
    this._title.addEventListener(MouseEvent.CLICK, $m(this, "__titleClick"));
    this._titleII.addEventListener(MouseEvent.CLICK, $m(this, "__titleClick"));
    this._upPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._downPageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
    this._InviteBlogBtn.addEventListener(MouseEvent.CLICK, $m(this, "__inviteBolg"));
    this._switchBtn1.addEventListener(MouseEvent.CLICK, $m(this, "__switchBtn1Click"));
    this._switchBtn2.addEventListener(MouseEvent.CLICK, $m(this, "__switchBtn2Click"));
  }

  __pageBtnClick(param1: MouseEvent): void {
    if (param1.currentTarget == this._upPageBtn) {
      if (this._currentTitleInfo.titleType == 0 && this._currentTitleInfo.titleIsSelected) {
        --this._playCurrentPage;
      }
      else if (this._currentTitleInfo.titleType == 1 && this._currentTitleInfo.titleIsSelected) {
        --this._unplayCurrentPage;
      }
    }
    else if (param1.currentTarget == this._downPageBtn) {
      if (this._currentTitleInfo.titleType == 0 && this._currentTitleInfo.titleIsSelected) {
        ++this._playCurrentPage;
      }
      else if (this._currentTitleInfo.titleType == 1 && this._currentTitleInfo.titleIsSelected) {
        ++this._unplayCurrentPage;
      }
    }
    this.updateItem();
    SoundManager.instance.play("008");
    this.updatePageBtnState();
  }

  __inviteBolg(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (ExternalInterface.available) {
      ExternalInterface.call("showInviteBox", PlayerManager.Instance.Self.ZoneID, PlayerManager.Instance.Self.ID);
    }
  }

  updatePageBtnState(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    this._upPageBtn.enable = this._downPageBtn.enable = false;
    if (this._currentTitleInfo.titleType == 0 && this._currentTitleInfo.titleIsSelected) {
      _loc1_ = this._playCurrentPage;
      _loc2_ = this._playDDTListTotalPage;
    }
    else if (this._currentTitleInfo.titleType == 1 && this._currentTitleInfo.titleIsSelected) {
      _loc1_ = this._unplayCurrentPage;
      _loc2_ = this._unplayDDTListTotalPage;
    }
    if (_loc2_ > 1) {
      if (_loc1_ > 0 && _loc1_ < _loc2_ - 1) {
        this._upPageBtn.enable = this._downPageBtn.enable = true;
      }
      else if (_loc1_ <= 0 && _loc1_ < _loc2_ - 1) {
        this._downPageBtn.enable = true;
      }
      else if (_loc1_ > 0 && _loc1_ >= _loc2_ - 1) {
        this._upPageBtn.enable = true;
      }
    }
  }

  __titleClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (($as(param1.currentTarget, IMListItemView)).getCellValue() == this._currentTitleInfo) {
      this._currentTitleInfo.titleIsSelected = !this._currentTitleInfo.titleIsSelected;
    }
    else {
      this._currentTitleInfo.titleIsSelected = false;
      this._currentTitleInfo = ($as(param1.currentTarget, IMListItemView)).getCellValue();
      this._currentTitleInfo.titleIsSelected = true;
    }
    this._title.setCellValue(this._titleInfo);
    this._titleII.setCellValue(this._titleInfoII);
    this.updateList();
    this.updatePageBtnState();
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  updateList(): void {
    if (this._currentTitleInfo.titleType == 0 && this._currentTitleInfo.titleIsSelected) {
      this._list.visible = true;
      this.updatePlayDDTList();
    }
    else if (this._currentTitleInfo.titleType == 1 && this._currentTitleInfo.titleIsSelected) {
      this._list.visible = true;
      this.updateUnPlayDDTList();
    }
    else if (!this._currentTitleInfo.titleIsSelected) {
      if (this._currentCMFInfo) {
        this._currentCMFInfo.isSelected = false;
      }
      this._list.visible = false;
      this.updateListPos();
    }
  }

  updatePlayDDTList(): void {
    this._CMFriendArray = [];
    this._CMFriendArray = PlayerManager.Instance.PlayCMFriendList;
    if (!this._CMFriendArray) {
      return;
    }
    this._playDDTListTotalPage = int(Math.ceil(this._CMFriendArray.length / CMFriendList.LIST_MAX_NUM));
    this.updateItem();
  }

  updateUnPlayDDTList(): void {
    this._CMFriendArray = [];
    this._CMFriendArray = PlayerManager.Instance.UnPlayCMFriendList;
    if (!this._CMFriendArray) {
      return;
    }
    this._unplayDDTListTotalPage = int(Math.ceil(this._CMFriendArray.length / CMFriendList.LIST_MAX_NUM));
    this.updateItem();
  }

  creatItem(): void {
    var _loc2_: CMFriendItem = null;
    var _loc1_: number = 0;
    while (_loc1_ < CMFriendList.LIST_MAX_NUM) {
      _loc2_ = new CMFriendItem();
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
      this._list.addChild(_loc2_);
      this._CMFriendItemArray.push(_loc2_);
      _loc1_++;
    }
    this.updateListPos();
  }

  updateItem(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    if (this._currentTitleInfo.titleType == 0) {
      _loc1_ = this._playCurrentPage * CMFriendList.LIST_MAX_NUM;
      _loc2_ = this._playCurrentPage * CMFriendList.LIST_MAX_NUM + CMFriendList.LIST_MAX_NUM - 1;
      _loc3_ = 0;
      _loc4_ = _loc1_;
      while (_loc4_ <= _loc2_) {
        if ($as(this._CMFriendArray[_loc4_], CMFriendInfo) && this._CMFriendItemArray[_loc3_]) {
          this._CMFriendItemArray[_loc3_].visible = true;
          this._CMFriendItemArray[_loc3_].info = $as(this._CMFriendArray[_loc4_], CMFriendInfo);
        }
        else if (this._CMFriendItemArray[_loc3_]) {
          this._CMFriendItemArray[_loc3_].visible = false;
        }
        _loc3_++;
        _loc4_++;
      }
    }
    else if (this._currentTitleInfo.titleType == 1) {
      _loc5_ = this._unplayCurrentPage * CMFriendList.LIST_MAX_NUM;
      _loc6_ = this._unplayCurrentPage * CMFriendList.LIST_MAX_NUM + CMFriendList.LIST_MAX_NUM - 1;
      _loc7_ = 0;
      _loc8_ = _loc5_;
      while (_loc8_ <= _loc6_) {
        if ($as(this._CMFriendArray[_loc8_], CMFriendInfo) && this._CMFriendItemArray[_loc3_]) {
          this._CMFriendItemArray[_loc7_].visible = true;
          this._CMFriendItemArray[_loc7_].info = $as(this._CMFriendArray[_loc8_], CMFriendInfo);
        }
        else if (this._CMFriendItemArray[_loc3_]) {
          this._CMFriendItemArray[_loc7_].visible = false;
        }
        _loc7_++;
        _loc8_++;
      }
    }
    this.updateListPos();
  }

  updateListPos(): void {
    if (this._currentTitleInfo.titleType == 0 && this._currentTitleInfo.titleIsSelected) {
      this._list.y = this._title.y + this._title.height - 7;
      this._titleII.y = this._list.y + this._list.height - 3;
    }
    else if (this._currentTitleInfo.titleType == 1 && this._currentTitleInfo.titleIsSelected) {
      this._titleII.y = this._title.y + this._title.height - 7;
      this._list.y = this._titleII.y + this._titleII.height - 7;
    }
    else {
      this._titleII.y = this._title.y + this._title.height - 7;
    }
  }

  cleanItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._CMFriendItemArray.length) {
      ($as(this._CMFriendItemArray[_loc1_], CMFriendItem)).removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      ($as(this._CMFriendItemArray[_loc1_], CMFriendItem)).removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
      ($as(this._CMFriendItemArray[_loc1_], CMFriendItem)).removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
      ($as(this._CMFriendItemArray[_loc1_], CMFriendItem)).dispose();
      _loc1_++;
    }
    this._list.disposeAllChildren();
    this._CMFriendItemArray = [];
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._currentCMFInfo) {
      this._currentCMFInfo = ($as(param1.currentTarget, CMFriendItem)).info;
      this._currentCMFInfo.isSelected = true;
    }
    else {
      if (this._currentCMFInfo == ($as(param1.currentTarget, CMFriendItem)).info) {
        return;
      }
      this._currentCMFInfo.isSelected = false;
      this._currentCMFInfo = ($as(param1.currentTarget, CMFriendItem)).info;
      this._currentCMFInfo.isSelected = true;
    }
    this.updateItem();
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  __itemOut(param1: MouseEvent): void {
    this.resetItem();
    ($as(param1.currentTarget, CMFriendItem)).itemOut();
  }

  __itemOver(param1: MouseEvent): void {
    this.resetItem();
    ($as(param1.currentTarget, CMFriendItem)).itemOver();
  }

  resetItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._CMFriendItemArray.length) {
      ($as(this._CMFriendItemArray[_loc1_], CMFriendItem)).itemOut();
      _loc1_++;
    }
  }

  get currentCMFInfo(): CMFriendInfo {
    return this._currentCMFInfo;
  }

  get currentTitleInfo(): FriendListPlayer {
    return this._currentTitleInfo;
  }

  __switchBtn1Click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SharedManager.Instance.autoSnsSend = this._switchBtn1.selected;
    if (!this._switchBtn1.selected) {
      this._switchBtn1.tipData = LanguageMgr.GetTranslation("im.CMFriendList.switchBtn1.tipData1");
    }
    else {
      this._switchBtn1.tipData = LanguageMgr.GetTranslation("im.CMFriendList.switchBtn1.tipData2");
    }
  }

  __switchBtn2Click(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SharedManager.Instance.allowSnsSend = this._switchBtn2.selected;
    if (!this._switchBtn2.selected) {
      this._switchBtn2.tipData = LanguageMgr.GetTranslation("im.CMFriendList.switchBtn2.tipData1");
    }
    else {
      this._switchBtn2.tipData = LanguageMgr.GetTranslation("im.CMFriendList.switchBtn2.tipData2");
    }
  }

  dispose(): void {
    this.cleanItem();
    if (this._list && this._list.parent) {
      this._list.parent.removeChild(this._list);
      this._list.dispose();
      this._list = null;
    }
    if (this._title && this._title.parent) {
      this._title.removeEventListener(MouseEvent.CLICK, $m(this, "__titleClick"));
      this._title.parent.removeChild(this._title);
      this._title.dispose();
      this._title = null;
    }
    if (this._titleII && this._titleII.parent) {
      this._titleII.removeEventListener(MouseEvent.CLICK, $m(this, "__titleClick"));
      this._titleII.parent.removeChild(this._titleII);
      this._titleII.dispose();
      this._titleII = null;
    }
    if (this._upPageBtn && this._upPageBtn.parent) {
      this._upPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
      this._upPageBtn.parent.removeChild(this._upPageBtn);
      this._upPageBtn.dispose();
      this._upPageBtn = null;
    }
    if (this._downPageBtn && this._downPageBtn.parent) {
      this._downPageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__pageBtnClick"));
      this._downPageBtn.parent.removeChild(this._downPageBtn);
      this._downPageBtn.dispose();
      this._downPageBtn = null;
    }
    if (this._InviteBlogBtn) {
      this._InviteBlogBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__inviteBolg"));
      ObjectUtils.disposeObject(this._InviteBlogBtn);
      this._InviteBlogBtn = null;
    }
    if (this._switchBtn1 && this._switchBtn1.parent) {
      this._switchBtn1.removeEventListener(MouseEvent.CLICK, $m(this, "__switchBtn1Click"));
      this._switchBtn1.parent.removeChild(this._switchBtn1);
      this._switchBtn1.dispose();
      this._switchBtn1 = null;
    }
    if (this._switchBtn2 && this._switchBtn2.parent) {
      this._switchBtn2.removeEventListener(MouseEvent.CLICK, $m(this, "__switchBtn2Click"));
      this._switchBtn2.parent.removeChild(this._switchBtn2);
      this._switchBtn2.dispose();
      this._switchBtn2 = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CMFriendList, "im.CMFriendList", {
  implements: [Disposeable],
  fields(this: CMFriendList) {
    this._list ??= null;
    this._CMFriendArray ??= null;
    this._CMFriendItemArray ??= null;
    this._title ??= null;
    this._titleInfo ??= null;
    this._titleII ??= null;
    this._titleInfoII ??= null;
    this._currentTitleInfo ??= null;
    this._playCurrentPage ??= 0;
    this._playDDTListTotalPage ??= 0;
    this._unplayCurrentPage ??= 0;
    this._unplayDDTListTotalPage ??= 0;
    this._upPageBtn ??= null;
    this._downPageBtn ??= null;
    this._InviteBlogBtn ??= null;
    this._switchBtn1 ??= null;
    this._switchBtn2 ??= null;
    this._currentCMFInfo ??= null;
  },
  describe: "a:currentCMFInfo:ddt.data::CMFriendInfo:readonly;a:currentTitleInfo:ddt.data.player::FriendListPlayer:readonly",
});
