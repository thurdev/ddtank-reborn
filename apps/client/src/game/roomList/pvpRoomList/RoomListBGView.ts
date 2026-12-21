// Gerado de `roomList/pvpRoomList/RoomListBGView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $pre, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { RoomListModel } from "./RoomListModel";
import { RoomListTipPanel } from "../RoomListTipPanel";
import { SmallBoxButton } from "../../ddt/view/bossbox/SmallBoxButton";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ServerManager } from "../../ddt/manager/ServerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { RoomListItemView } from "./RoomListItemView";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LookupEnumerate } from "../LookupEnumerate";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { CloneImage } from "../../com/pickgliss/ui/image/CloneImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { RoomListCreateRoomView } from "./RoomListCreateRoomView";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { RoomListController } from "./RoomListController";
import type { Event } from "@ddt/flash/events/Event";
import type { Point } from "@ddt/flash/geom/Point";

export class RoomListBGView extends Sprite {
  declare _roomListBG: Scale9CornerImage;
  declare _roomListBGII: Scale9CornerImage;
  declare _titleBg: Bitmap;
  declare _titleBgII: Bitmap;
  declare _commonBG: Bitmap;
  declare _commonBGII: Bitmap;
  declare _svrnameBG: Bitmap;
  declare _itemBg: CloneImage;
  declare _idBtn: SimpleBitmapButton;
  declare _roomNameBtn: SimpleBitmapButton;
  declare _roomModeBtn: SimpleBitmapButton;
  declare _hardLevelBtn: SimpleBitmapButton;
  declare _placeCountBtn: SimpleBitmapButton;
  declare _nextBtn: SimpleBitmapButton;
  declare _preBtn: SimpleBitmapButton;
  declare _iconBtn: SimpleBitmapButton;
  declare _iconBtnII: SimpleBitmapButton;
  declare _createBtn: SimpleBitmapButton;
  declare _rivalshipBtn: SimpleBitmapButton;
  declare _lookUpBtn: SimpleBitmapButton;
  declare _createRoomView: RoomListCreateRoomView;
  declare _itemList: VBox;
  declare _itemArray: any[];
  declare _svrnameText: FilterFrameText;
  declare _model: RoomListModel;
  declare _controller: RoomListController;
  declare _pvpModelRoomListTipPanel: RoomListTipPanel;
  declare _pvpHardLeveRoomListTipPanel: RoomListTipPanel;
  declare _boxButton: SmallBoxButton;
  declare _tempDataList: any[];
  declare _isPermissionEnter: boolean;
  declare _selectItemPos: number;
  declare _selectItemID: number;

  constructor(param1: RoomListController, param2: RoomListModel) {
    var $pre__model: RoomListModel = null;
    $pre__model = param2;
    var $pre__controller: RoomListController = null;
    $pre__controller = param1;
    super(...$pre(new.target, { "_model": $pre__model, "_controller": $pre__controller }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._roomListBG = ComponentFactory.Instance.creat("roomList.pvpRoomList.roomListBG");
    this.addChild(this._roomListBG);
    this._roomListBGII = ComponentFactory.Instance.creat("roomList.pvpRoomList.roomListBGII");
    this.addChild(this._roomListBGII);
    this._titleBg = ComponentFactory.Instance.creat("asset.roomList.titleBg_01");
    this.addChild(this._titleBg);
    this._titleBgII = ComponentFactory.Instance.creat("asset.roomList.titleBg_02");
    this.addChild(this._titleBgII);
    this._commonBG = ComponentFactory.Instance.creat("asset.roomList.commonBG_01");
    this.addChild(this._commonBG);
    this._svrnameBG = ComponentFactory.Instance.creat("asset.roomList.svrname");
    this.addChild(this._svrnameBG);
    this._itemBg = ComponentFactory.Instance.creat("roomList.pvpRoomList.roomListItemBG");
    this.addChild(this._itemBg);
    this.initButton();
    this._itemList = ComponentFactory.Instance.creat("roomList.pvpRoomList.ItemList");
    this.addChild(this._itemList);
    this.updateList();
    this._boxButton = new SmallBoxButton(SmallBoxButton.PVR_ROOMLIST_POINT);
    this.addChild(this._boxButton);
    this._isPermissionEnter = true;
  }

  initButton(): void {
    this._idBtn = ComponentFactory.Instance.creat("asset.roomList.IDBtn");
    this.addChild(this._idBtn);
    this._roomNameBtn = ComponentFactory.Instance.creat("asset.roomList.roomNameBtn");
    this.addChild(this._roomNameBtn);
    this._roomModeBtn = ComponentFactory.Instance.creat("asset.roomList.roomModeBtn");
    this.addChild(this._roomModeBtn);
    this._hardLevelBtn = ComponentFactory.Instance.creat("asset.roomList.hardLevelBtn");
    this.addChild(this._hardLevelBtn);
    this._placeCountBtn = ComponentFactory.Instance.creat("asset.roomList.placeCountBtn");
    this.addChild(this._placeCountBtn);
    this._nextBtn = ComponentFactory.Instance.creat("asset.roomList.nextBtn");
    this.addChild(this._nextBtn);
    this._preBtn = ComponentFactory.Instance.creat("asset.roomList.preBtn");
    this.addChild(this._preBtn);
    this._createBtn = ComponentFactory.Instance.creat("asset.roomList.createBtn");
    this._createBtn.tipData = LanguageMgr.GetTranslation("tank.roomlist.RoomListIIRoomBtnPanel.createRoom");
    this.addChild(this._createBtn);
    this._rivalshipBtn = ComponentFactory.Instance.creat("asset.roomList.rivalshipBtn");
    this._rivalshipBtn.tipData = LanguageMgr.GetTranslation("tank.roomlist.joinBattleQuickly");
    this.addChild(this._rivalshipBtn);
    this._lookUpBtn = ComponentFactory.Instance.creat("asset.roomList.lookupBtn");
    this._lookUpBtn.tipData = LanguageMgr.GetTranslation("tank.roomlist.RoomListIIRoomBtnPanel.findRoom");
    this.addChild(this._lookUpBtn);
    this._iconBtn = ComponentFactory.Instance.creat("asset.roomList.iconButton_01");
    this.addChild(this._iconBtn);
    this._iconBtnII = ComponentFactory.Instance.creat("asset.roomList.iconButton_02");
    this.addChild(this._iconBtnII);
    this._svrnameText = ComponentFactory.Instance.creat("roomList.pvpRoomList.svrnameText");
    this.addChild(this._svrnameText);
    this.addTipPanel();
    var _loc1_: string = String(ServerManager.Instance.current.Name);
    var _loc2_: number = _loc1_.indexOf("(");
    _loc2_ = _loc2_ == -1 ? int(int(_loc1_.length)) : int(int(_loc2_));
    this._svrnameText.text = _loc1_.substr(0, _loc2_);
    this._itemArray = [];
  }

  initEvent(): void {
    this._createBtn.addEventListener(MouseEvent.CLICK, $m(this, "__createBtnClick"));
    this._rivalshipBtn.addEventListener(MouseEvent.CLICK, $m(this, "_rivalshipClick"));
    this._lookUpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__lookupClick"));
    this._idBtn.addEventListener(MouseEvent.CLICK, $m(this, "__idBtnClick"));
    this._roomNameBtn.addEventListener(MouseEvent.CLICK, $m(this, "__roomNameClick"));
    this._roomModeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__roomModeClick"));
    this._hardLevelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hardLevelClick"));
    this._placeCountBtn.addEventListener(MouseEvent.CLICK, $m(this, "__placeCountClick"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._iconBtn.addEventListener(MouseEvent.CLICK, $m(this, "__iconBtnClick"));
    this._iconBtnII.addEventListener(MouseEvent.CLICK, $m(this, "__iconBtnIIClick"));
    this._model.addEventListener(RoomListModel.ROOM_ITEM_UPDATE, $m(this, "_updateItem"));
    this._model.getRoomList().addEventListener(DictionaryEvent.CLEAR, $m(this, "_clearRoom"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__stageClick"));
  }

  removeEvent(): void {
    this._createBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__createBtnClick"));
    this._rivalshipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_rivalshipClick"));
    this._lookUpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__lookupClick"));
    this._idBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__idBtnClick"));
    this._roomNameBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__roomNameClick"));
    this._roomModeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__roomModeClick"));
    this._hardLevelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hardLevelClick"));
    this._placeCountBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__placeCountClick"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._iconBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__iconBtnClick"));
    this._iconBtnII.removeEventListener(MouseEvent.CLICK, $m(this, "__iconBtnIIClick"));
    this._model.removeEventListener(RoomListModel.ROOM_ITEM_UPDATE, $m(this, "_updateItem"));
    if (this._model.getRoomList()) {
      this._model.getRoomList().removeEventListener(DictionaryEvent.CLEAR, $m(this, "_clearRoom"));
    }
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__stageClick"));
  }

  _updateItem(param1: Event): void {
    this.upadteItemPos();
    this._isPermissionEnter = true;
  }

  __stageClick(param1: MouseEvent): void {
    if (!DisplayUtils.isTargetOrContain($as(param1.target, DisplayObject), this._iconBtn) && !DisplayUtils.isTargetOrContain($as(param1.target, DisplayObject), this._iconBtnII)) {
      this._pvpHardLeveRoomListTipPanel.visible = false;
      this._pvpModelRoomListTipPanel.visible = false;
    }
  }

  addTipPanel(): void {
    var _loc4_: Point = null;
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.mode_0");
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.mode_01");
    var _loc3_: Point = ComponentFactory.Instance.creatCustomObject("roomList.pvpRoomList.roomListTipPanelSize");
    this._pvpModelRoomListTipPanel = new RoomListTipPanel(_loc3_.x, _loc3_.y);
    this._pvpModelRoomListTipPanel.addItem(_loc1_, 1);
    this._pvpModelRoomListTipPanel.addItem(_loc2_, 2);
    LayerManager.Instance.addToLayer(this._pvpModelRoomListTipPanel, LayerManager.GAME_DYNAMIC_LAYER);
    _loc4_ = ComponentFactory.Instance.creatCustomObject("roomList.RoomList.pvpModelRoomListTipPanelPos");
    this._pvpModelRoomListTipPanel.x = _loc4_.x;
    this._pvpModelRoomListTipPanel.y = _loc4_.y;
    this._pvpModelRoomListTipPanel.visible = false;
    var _loc5_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.NAN");
    var _loc6_: Point = ComponentFactory.Instance.creatCustomObject("roomList.pvpRoomList.roomListTipPanelSize");
    this._pvpHardLeveRoomListTipPanel = new RoomListTipPanel(_loc6_.x, _loc6_.y);
    this._pvpHardLeveRoomListTipPanel.addItem(_loc5_, 1);
    LayerManager.Instance.addToLayer(this._pvpHardLeveRoomListTipPanel, LayerManager.GAME_DYNAMIC_LAYER);
    var _loc7_: Point = ComponentFactory.Instance.creatCustomObject("roomList.RoomList.pvphardLeveRoomListTipPanelPos");
    this._pvpHardLeveRoomListTipPanel.x = _loc7_.x;
    this._pvpHardLeveRoomListTipPanel.y = _loc7_.y;
    this._pvpHardLeveRoomListTipPanel.visible = false;
  }

  __iconBtnIIClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._pvpHardLeveRoomListTipPanel.visible = !this._pvpHardLeveRoomListTipPanel.visible;
    this._pvpModelRoomListTipPanel.visible = false;
  }

  __iconBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._pvpModelRoomListTipPanel.visible = !this._pvpModelRoomListTipPanel.visible;
    this._pvpHardLeveRoomListTipPanel.visible = false;
  }

  _clearRoom(param1: DictionaryEvent): void {
    this.cleanItem();
    this._isPermissionEnter = true;
  }

  updateList(): void {
    var _loc2_: RoomInfo = null;
    var _loc3_: RoomListItemView = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._model.getRoomList().length) {
      _loc2_ = this._model.getRoomList().list[_loc1_];
      _loc3_ = new RoomListItemView(_loc2_);
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._itemList.addChild(_loc3_);
      this._itemArray.push(_loc3_);
      _loc1_++;
    }
  }

  cleanItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemArray.length) {
      ($as(this._itemArray[_loc1_], RoomListItemView)).removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      ($as(this._itemArray[_loc1_], RoomListItemView)).dispose();
      _loc1_++;
    }
    this._itemList.disposeAllChildren();
    this._itemArray = [];
  }

  __itemClick(param1: MouseEvent): void {
    if (!this._isPermissionEnter) {
      return;
    }
    this.gotoIntoRoom(($as(param1.currentTarget, RoomListItemView)).info);
    this.getSelectItemPos(($as(param1.currentTarget, RoomListItemView)).id);
  }

  getSelectItemPos(param1: number): number {
    param1 |= 0;
    if (!this._itemList) {
      return 0;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._itemArray.length) {
      if (!($as(this._itemArray[_loc2_], RoomListItemView))) {
        return 0;
      }
      if (($as(this._itemArray[_loc2_], RoomListItemView)).id == param1) {
        this._selectItemPos = _loc2_;
        this._selectItemID = ($as(this._itemArray[_loc2_], RoomListItemView)).id;
        return _loc2_;
      }
      _loc2_++;
    }
    return 0;
  }

  get currentDataList(): any[] {
    if (this._model.roomShowMode == 1) {
      return this._model.getRoomList().filter("isPlaying", false).concat(this._model.getRoomList().filter("isPlaying", true));
    }
    return this._model.getRoomList().list;
  }

  getInfosPos(param1: number): number {
    param1 |= 0;
    this._tempDataList = this.currentDataList;
    if (!this._tempDataList) {
      return 0;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._tempDataList.length) {
      if (($as(this._tempDataList[_loc2_], RoomInfo)).ID == param1) {
        return _loc2_;
      }
      _loc2_++;
    }
    return 0;
  }

  upadteItemPos(): void {
    var _loc1_: RoomInfo = null;
    var _loc2_: number = 0;
    var _loc3_: RoomInfo = null;
    var _loc4_: RoomListItemView = null;
    this._tempDataList = this.currentDataList;
    if (this._tempDataList) {
      _loc1_ = this._tempDataList[this._selectItemPos];
      _loc2_ = this.getInfosPos(this._selectItemID);
      this._tempDataList[this._selectItemPos] = this._tempDataList[_loc2_];
      this._tempDataList[_loc2_] = _loc1_;
      this.cleanItem();
      for (_loc3_ of $each(this._tempDataList)) {
        if (!_loc3_) {
          return;
        }
        _loc4_ = new RoomListItemView(_loc3_);
        _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"), false, 0, true);
        this._itemList.addChild(_loc4_);
        this._itemArray.push(_loc4_);
      }
    }
  }

  gotoIntoRoom(param1: RoomInfo): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendGameLogin(1, -1, param1.ID, "");
    this._isPermissionEnter = false;
  }

  __lookupClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._controller.showFindRoom();
  }

  _rivalshipClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._isPermissionEnter) {
      return;
    }
    SocketManager.Instance.out.sendGameLogin(1, 0);
    this._isPermissionEnter = false;
  }

  __updateClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.ROOM_LIST, LookupEnumerate.ROOMLIST_DEFAULT);
  }

  __placeCountClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.ROOM_LIST, LookupEnumerate.ROOMLIST_DEFAULT);
  }

  __hardLevelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.ROOM_LIST, LookupEnumerate.ROOMLIST_DEFAULT);
  }

  __roomModeClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.ROOM_LIST, LookupEnumerate.ROOMLIST_DEFAULT);
  }

  __roomNameClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.ROOM_LIST, LookupEnumerate.ROOMLIST_DEFAULT);
  }

  __idBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.ROOM_LIST, LookupEnumerate.ROOMLIST_DEFAULT);
  }

  __createBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._controller.showCreateView();
  }

  dispose(): void {
    this.removeEvent();
    this.cleanItem();
    this._roomListBG.dispose();
    this._roomListBG = null;
    this._roomListBGII.dispose();
    this._roomListBGII = null;
    ObjectUtils.disposeObject(this._titleBg);
    this._titleBg = null;
    ObjectUtils.disposeObject(this._titleBgII);
    this._titleBgII = null;
    ObjectUtils.disposeObject(this._commonBG);
    this._commonBG = null;
    ObjectUtils.disposeObject(this._commonBGII);
    this._commonBGII = null;
    ObjectUtils.disposeObject(this._svrnameBG);
    this._svrnameBG = null;
    this._itemBg.dispose();
    this._itemBg = null;
    this._idBtn.dispose();
    this._idBtn = null;
    this._roomNameBtn.dispose();
    this._roomNameBtn = null;
    this._roomModeBtn.dispose();
    this._roomModeBtn = null;
    this._hardLevelBtn.dispose();
    this._hardLevelBtn = null;
    this._placeCountBtn.dispose();
    this._placeCountBtn = null;
    this._nextBtn.dispose();
    this._nextBtn = null;
    this._preBtn.dispose();
    this._preBtn = null;
    this._iconBtn.dispose();
    this._iconBtn = null;
    this._iconBtnII.dispose();
    this._iconBtnII = null;
    this._createBtn.dispose();
    this._createBtn = null;
    this._rivalshipBtn.dispose();
    this._rivalshipBtn = null;
    this._lookUpBtn.dispose();
    this._lookUpBtn = null;
    if (this._createRoomView && this._createRoomView.parent) {
      this._createRoomView.parent.removeChild(this._createRoomView);
      this._createRoomView.dispose();
      this._createRoomView = null;
    }
    if (this._itemList) {
      this._itemList.disposeAllChildren();
    }
    ObjectUtils.disposeObject(this._itemList);
    this._itemList = null;
    this._itemArray = null;
    if (this._boxButton && this._boxButton.parent) {
      this._boxButton.parent.removeChild(this._boxButton);
      this._boxButton.dispose();
      this._boxButton = null;
    }
    if (this._svrnameText && this._svrnameText.parent) {
      this._svrnameText.parent.removeChild(this._svrnameText);
      this._svrnameText.dispose();
      this._svrnameText = null;
    }
    this._pvpModelRoomListTipPanel.dispose();
    this._pvpModelRoomListTipPanel = null;
    this._pvpHardLeveRoomListTipPanel.dispose();
    this._pvpHardLeveRoomListTipPanel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomListBGView, "roomList.pvpRoomList.RoomListBGView", {
  implements: [Disposeable],
  fields(this: RoomListBGView) {
    this._roomListBG ??= null;
    this._roomListBGII ??= null;
    this._titleBg ??= null;
    this._titleBgII ??= null;
    this._commonBG ??= null;
    this._commonBGII ??= null;
    this._svrnameBG ??= null;
    this._itemBg ??= null;
    this._idBtn ??= null;
    this._roomNameBtn ??= null;
    this._roomModeBtn ??= null;
    this._hardLevelBtn ??= null;
    this._placeCountBtn ??= null;
    this._nextBtn ??= null;
    this._preBtn ??= null;
    this._iconBtn ??= null;
    this._iconBtnII ??= null;
    this._createBtn ??= null;
    this._rivalshipBtn ??= null;
    this._lookUpBtn ??= null;
    this._createRoomView ??= null;
    this._itemList ??= null;
    this._itemArray ??= null;
    this._svrnameText ??= null;
    this._model ??= null;
    this._controller ??= null;
    this._pvpModelRoomListTipPanel ??= null;
    this._pvpHardLeveRoomListTipPanel ??= null;
    this._boxButton ??= null;
    this._tempDataList ??= null;
    this._isPermissionEnter ??= false;
    this._selectItemPos ??= 0;
    this._selectItemID ??= 0;
  },
  describe: "a:currentDataList:Array:readonly",
});
