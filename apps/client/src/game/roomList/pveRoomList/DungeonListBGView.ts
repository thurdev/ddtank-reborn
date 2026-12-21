// Gerado de `roomList/pveRoomList/DungeonListBGView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $pre, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { DungeonListModel } from "./DungeonListModel";
import { RoomListTipPanel } from "../RoomListTipPanel";
import { RoomListMapTipPanel } from "../RoomListMapTipPanel";
import { SmallBoxButton } from "../../ddt/view/bossbox/SmallBoxButton";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ServerManager } from "../../ddt/manager/ServerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LookupEnumerate } from "../LookupEnumerate";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { DungeonChooseMapView } from "../../room/view/chooseMap/DungeonChooseMapView";
import { MapManager } from "../../ddt/manager/MapManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { DungeonListItemView } from "./DungeonListItemView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { DungeonCreateRoomView } from "./DungeonCreateRoomView";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { DungeonListController } from "./DungeonListController";
import type { Point } from "@ddt/flash/geom/Point";
import type { Event } from "@ddt/flash/events/Event";

export class DungeonListBGView extends Sprite {
  declare _dungeonListBG: Bitmap;
  declare _svrnameBG: Bitmap;
  declare _model: DungeonListModel;
  declare _idBtn: SimpleBitmapButton;
  declare _roomNameBtn: SimpleBitmapButton;
  declare _roomModeBtn: SimpleBitmapButton;
  declare _hardLevelBtn: SimpleBitmapButton;
  declare _placeCountBtn: SimpleBitmapButton;
  declare _nextBtn: SimpleBitmapButton;
  declare _preBtn: SimpleBitmapButton;
  declare _iconBtn: SimpleBitmapButton;
  declare _iconBtnII: SimpleBitmapButton;
  declare _iconBtnIII: SimpleBitmapButton;
  declare _mapBtn: SimpleBitmapButton;
  declare _createBtn: SimpleBitmapButton;
  declare _rivalshipBtn: SimpleBitmapButton;
  declare _lookUpBtn: SimpleBitmapButton;
  declare _createRoomView: DungeonCreateRoomView;
  declare _itemList: VBox;
  declare _itemArray: any[];
  declare _pveModelRoomListTipPanel: RoomListTipPanel;
  declare _pveHardLeveRoomListTipPanel: RoomListTipPanel;
  declare _pveMapRoomListTipPanel: RoomListMapTipPanel;
  declare _svrnameText: FilterFrameText;
  declare _controlle: DungeonListController;
  declare _boxButton: SmallBoxButton;
  declare _tempDataList: any[];
  declare _isPermissionEnter: boolean;
  declare _selectItemPos: number;
  declare _selectItemID: number;

  constructor(param1: DungeonListController, param2: DungeonListModel) {
    var $pre__controlle: DungeonListController = null;
    $pre__controlle = param1;
    var $pre__model: DungeonListModel = null;
    $pre__model = param2;
    super(...$pre(new.target, { "_controlle": $pre__controlle, "_model": $pre__model }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._itemArray = [];
    this._dungeonListBG = ComponentFactory.Instance.creat("asset.DungeonList.DungeonListBG");
    this.addChild(this._dungeonListBG);
    this._svrnameBG = ComponentFactory.Instance.creat("asset.roomList.svrname");
    this.addChild(this._svrnameBG);
    this._idBtn = ComponentFactory.Instance.creat("asset.DungeonList.IDBtn");
    this.addChild(this._idBtn);
    this._roomNameBtn = ComponentFactory.Instance.creat("asset.DungeonList.roomNameBtn");
    this.addChild(this._roomNameBtn);
    this._roomModeBtn = ComponentFactory.Instance.creat("asset.DungeonList.roomModeBtn");
    this.addChild(this._roomModeBtn);
    this._hardLevelBtn = ComponentFactory.Instance.creat("asset.DungeonList.hardLevelBtn");
    this.addChild(this._hardLevelBtn);
    this._mapBtn = ComponentFactory.Instance.creat("asset.DungeonList.mapBtn");
    this.addChild(this._mapBtn);
    this._placeCountBtn = ComponentFactory.Instance.creat("asset.DungeonList.placeCountBtn");
    this.addChild(this._placeCountBtn);
    this._nextBtn = ComponentFactory.Instance.creat("asset.DungeonList.nextBtn");
    this.addChild(this._nextBtn);
    this._preBtn = ComponentFactory.Instance.creat("asset.DungeonList.preBtn");
    this.addChild(this._preBtn);
    this._createBtn = ComponentFactory.Instance.creat("asset.DungeonList.createBtn");
    this._createBtn.tipData = LanguageMgr.GetTranslation("tank.roomlist.RoomListIIRoomBtnPanel.createRoom");
    this.addChild(this._createBtn);
    this._rivalshipBtn = ComponentFactory.Instance.creat("asset.DungeonList.rivalshipBtn");
    this._rivalshipBtn.tipData = LanguageMgr.GetTranslation("tank.roomlist.joinDuplicateQuickly");
    this.addChild(this._rivalshipBtn);
    this._lookUpBtn = ComponentFactory.Instance.creat("asset.DungeonList.lookupBtn");
    this._lookUpBtn.tipData = LanguageMgr.GetTranslation("tank.roomlist.RoomListIIRoomBtnPanel.findRoom");
    this.addChild(this._lookUpBtn);
    this._iconBtn = ComponentFactory.Instance.creat("asset.DungeonList.iconButton_01");
    this.addChild(this._iconBtn);
    this._iconBtnII = ComponentFactory.Instance.creat("asset.DungeonList.iconButton_02");
    this.addChild(this._iconBtnII);
    this._iconBtnIII = ComponentFactory.Instance.creat("asset.DungeonList.iconButton_03");
    this.addChild(this._iconBtnIII);
    this._svrnameText = ComponentFactory.Instance.creat("roomList.pvpRoomList.svrnameText");
    this.addChild(this._svrnameText);
    var _loc1_: string = String(ServerManager.Instance.current.Name);
    var _loc2_: number = _loc1_.indexOf("(");
    _loc2_ = _loc2_ == -1 ? int(int(_loc1_.length)) : int(int(_loc2_));
    this._svrnameText.text = _loc1_.substr(0, _loc2_);
    this._itemList = ComponentFactory.Instance.creat("roomList.DungeonList.ItemList");
    this.addChild(this._itemList);
    this.addTipPanel();
    this._boxButton = new SmallBoxButton(SmallBoxButton.PVE_ROOMLIST_POINT);
    this.addChild(this._boxButton);
    this._isPermissionEnter = true;
  }

  initEvent(): void {
    this._createBtn.addEventListener(MouseEvent.CLICK, $m(this, "__createClick"));
    this._rivalshipBtn.addEventListener(MouseEvent.CLICK, $m(this, "__rivalshipBtnClick"));
    this._iconBtn.addEventListener(MouseEvent.CLICK, $m(this, "__iconBtnClick"));
    this._iconBtnII.addEventListener(MouseEvent.CLICK, $m(this, "__iconBtnIIClick"));
    this._iconBtnIII.addEventListener(MouseEvent.CLICK, $m(this, "__iconBtnIIIClick"));
    this._idBtn.addEventListener(MouseEvent.CLICK, $m(this, "__idBtnClick"));
    this._roomNameBtn.addEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._roomModeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__roomModeClick"));
    this._hardLevelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__hardLevelClick"));
    this._placeCountBtn.addEventListener(MouseEvent.CLICK, $m(this, "__iconBtnIIIClick"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._mapBtn.addEventListener(MouseEvent.CLICK, $m(this, "__mapClick"));
    this._lookUpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__lookupClick"));
    this._model.addEventListener(DungeonListModel.DUNGEON_LIST_UPDATE, $m(this, "__addRoom"));
    this._model.getRoomList().addEventListener(DictionaryEvent.CLEAR, $m(this, "__clearRoom"));
    StageReferance.stage.addEventListener(MouseEvent.CLICK, $m(this, "__stageClick"));
  }

  removeEvent(): void {
    this._createBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__createClick"));
    this._rivalshipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__rivalshipBtnClick"));
    this._iconBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__iconBtnClick"));
    this._iconBtnII.removeEventListener(MouseEvent.CLICK, $m(this, "__iconBtnIIClick"));
    this._iconBtnIII.removeEventListener(MouseEvent.CLICK, $m(this, "__iconBtnIIIClick"));
    this._idBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__idBtnClick"));
    this._roomNameBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._roomModeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__roomModeClick"));
    this._hardLevelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__hardLevelClick"));
    this._placeCountBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__iconBtnIIIClick"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__updateClick"));
    this._mapBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__mapClick"));
    this._lookUpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__lookupClick"));
    this._model.removeEventListener(DungeonListModel.DUNGEON_LIST_UPDATE, $m(this, "__addRoom"));
    this._model.getRoomList().removeEventListener(DictionaryEvent.CLEAR, $m(this, "__clearRoom"));
    StageReferance.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__stageClick"));
  }

  __mapClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.sendUpdate();
  }

  __rivalshipBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._isPermissionEnter) {
      return;
    }
    SocketManager.Instance.out.sendGameLogin(LookupEnumerate.DUNGEON_LIST, 4);
    this._isPermissionEnter = false;
  }

  __stageClick(param1: MouseEvent): void {
    if (!DisplayUtils.isTargetOrContain($as(param1.target, DisplayObject), this._iconBtn) && !DisplayUtils.isTargetOrContain($as(param1.target, DisplayObject), this._iconBtnII) && !DisplayUtils.isTargetOrContain($as(param1.target, DisplayObject), this._iconBtnIII)) {
      this._pveModelRoomListTipPanel.visible = false;
      this._pveMapRoomListTipPanel.visible = false;
      this._pveHardLeveRoomListTipPanel.visible = false;
    }
  }

  __lookupClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._controlle.showFindRoom();
  }

  __hardLevelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.sendUpdate();
  }

  __roomModeClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.sendUpdate();
  }

  __idBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.sendUpdate();
  }

  sendUpdate(): void {
    SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.DUNGEON_LIST, LookupEnumerate.DUNGEON_LIST_DEFAULT);
  }

  addTipPanel(): void {
    var _loc4_: Point = null;
    var _loc10_: Point = null;
    var _loc11_: Point = null;
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.mode_03");
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.mode_04");
    var _loc3_: Point = ComponentFactory.Instance.creatCustomObject("roomList.DungeonList.DungeonListTipPanelSize");
    this._pveModelRoomListTipPanel = new RoomListTipPanel(_loc3_.x, _loc3_.y);
    this._pveModelRoomListTipPanel.addItem(_loc1_, LookupEnumerate.DUNGEON_LIST_DUNGEON);
    this._pveModelRoomListTipPanel.addItem(_loc2_, LookupEnumerate.DUNGEON_LIST_BOOS);
    _loc4_ = ComponentFactory.Instance.creatCustomObject("roomList.DungeonList.pveModelRoomListTipPanelPos");
    this._pveModelRoomListTipPanel.x = _loc4_.x;
    this._pveModelRoomListTipPanel.y = _loc4_.y;
    this._pveModelRoomListTipPanel.visible = false;
    LayerManager.Instance.addToLayer(this._pveModelRoomListTipPanel, LayerManager.GAME_DYNAMIC_LAYER);
    var _loc5_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.hardLevel_01");
    var _loc6_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.hardLevel_02");
    var _loc7_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.hardLevel_03");
    var _loc8_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.roomList.hardLevel_04");
    var _loc9_: Point = ComponentFactory.Instance.creatCustomObject("roomList.DungeonList.DungeonListTipPanelSizeII");
    this._pveHardLeveRoomListTipPanel = new RoomListTipPanel(_loc9_.x, _loc9_.y);
    this._pveHardLeveRoomListTipPanel.addItem(_loc5_, LookupEnumerate.DUNGEON_LIST_SIMPLE);
    this._pveHardLeveRoomListTipPanel.addItem(_loc6_, LookupEnumerate.DUNGEON_LIST_COMMON);
    this._pveHardLeveRoomListTipPanel.addItem(_loc7_, LookupEnumerate.DUNGEON_LIST_STRAIT);
    this._pveHardLeveRoomListTipPanel.addItem(_loc8_, LookupEnumerate.DUNGEON_LIST_HERO);
    _loc10_ = ComponentFactory.Instance.creatCustomObject("roomList.DungeonList.pveHardLeveRoomListTipPanelPos");
    this._pveHardLeveRoomListTipPanel.x = _loc10_.x;
    this._pveHardLeveRoomListTipPanel.y = _loc10_.y;
    this._pveHardLeveRoomListTipPanel.visible = false;
    LayerManager.Instance.addToLayer(this._pveHardLeveRoomListTipPanel, LayerManager.GAME_DYNAMIC_LAYER);
    _loc11_ = ComponentFactory.Instance.creatCustomObject("roomList.DungeonList.pveMapPanelPos");
    var _loc12_: Point = ComponentFactory.Instance.creatCustomObject("roomList.DungeonList.DungeonListTipPanelSizeIII");
    this._pveMapRoomListTipPanel = new RoomListMapTipPanel(_loc12_.x, _loc12_.y);
    this._pveMapRoomListTipPanel.x = _loc11_.x;
    this._pveMapRoomListTipPanel.y = _loc11_.y;
    this._pveMapRoomListTipPanel.addItem(10000);
    var _loc13_: number = 1;
    while (_loc13_ < DungeonChooseMapView.DUNGEON_NO) {
      if (MapManager.getByOrderingDungeonInfo(_loc13_)) {
        this._pveMapRoomListTipPanel.addItem(MapManager.getByOrderingDungeonInfo(_loc13_).ID);
      }
      _loc13_++;
    }
    var _loc14_: number = 1;
    while (_loc14_ < DungeonChooseMapView.DUNGEON_NO) {
      if (MapManager.getByOrderingSpecialDungeonInfo(_loc14_)) {
        this._pveMapRoomListTipPanel.addItem(MapManager.getByOrderingSpecialDungeonInfo(_loc14_).ID);
      }
      _loc14_++;
    }
    this._pveMapRoomListTipPanel.visible = false;
    this.addChild(this._pveMapRoomListTipPanel);
  }

  __clearRoom(param1: DictionaryEvent): void {
    this.cleanItem();
    this._isPermissionEnter = true;
  }

  __addRoom(param1: Event): void {
    this.upadteItemPos();
    this._isPermissionEnter = true;
  }

  upadteItemPos(): void {
    var _loc1_: RoomInfo = null;
    var _loc2_: number = 0;
    var _loc3_: RoomInfo = null;
    var _loc4_: DungeonListItemView = null;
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
        _loc4_ = new DungeonListItemView(_loc3_);
        _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"), false, 0, true);
        this._itemList.addChild(_loc4_);
        this._itemArray.push(_loc4_);
      }
    }
  }

  getSelectItemPos(param1: number): number {
    param1 |= 0;
    if (!this._itemList) {
      return 0;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._itemArray.length) {
      if (!($as(this._itemArray[_loc2_], DungeonListItemView))) {
        return 0;
      }
      if (($as(this._itemArray[_loc2_], DungeonListItemView)).id == param1) {
        this._selectItemPos = _loc2_;
        this._selectItemID = ($as(this._itemArray[_loc2_], DungeonListItemView)).id;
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

  __iconBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._pveModelRoomListTipPanel.visible = !this._pveModelRoomListTipPanel.visible;
    this._pveMapRoomListTipPanel.visible = false;
    this._pveHardLeveRoomListTipPanel.visible = false;
  }

  __iconBtnIIClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._pveMapRoomListTipPanel.visible = !this._pveMapRoomListTipPanel.visible;
    this._pveModelRoomListTipPanel.visible = false;
    this._pveHardLeveRoomListTipPanel.visible = false;
  }

  __iconBtnIIIClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._pveHardLeveRoomListTipPanel.visible = !this._pveHardLeveRoomListTipPanel.visible;
    this._pveMapRoomListTipPanel.visible = false;
    this._pveModelRoomListTipPanel.visible = false;
    this.sendUpdate();
  }

  __updateClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendUpdateRoomList(LookupEnumerate.DUNGEON_LIST, LookupEnumerate.DUNGEON_LIST_DEFAULT);
  }

  __itemClick(param1: MouseEvent): void {
    if (!this._isPermissionEnter) {
      return;
    }
    this.gotoIntoRoom(($as(param1.currentTarget, DungeonListItemView)).info);
    this.getSelectItemPos(($as(param1.currentTarget, DungeonListItemView)).id);
  }

  gotoIntoRoom(param1: RoomInfo): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendGameLogin(2, -1, param1.ID, "");
    this._isPermissionEnter = false;
  }

  __createClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._controlle.showCreateView();
  }

  cleanItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._itemArray.length) {
      ($as(this._itemArray[_loc1_], DungeonListItemView)).removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      ($as(this._itemArray[_loc1_], DungeonListItemView)).dispose();
      _loc1_++;
    }
    this._itemList.disposeAllChildren();
    this._itemArray = [];
  }

  dispose(): void {
    this.removeEvent();
    this.cleanItem();
    ObjectUtils.disposeObject(this._dungeonListBG);
    this._dungeonListBG = null;
    ObjectUtils.disposeObject(this._svrnameBG);
    this._svrnameBG = null;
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
    this._iconBtnIII.dispose();
    this._iconBtnIII = null;
    this._mapBtn.dispose();
    this._mapBtn = null;
    this._createBtn.dispose();
    this._createBtn = null;
    this._rivalshipBtn.dispose();
    this._rivalshipBtn = null;
    this._lookUpBtn.dispose();
    this._lookUpBtn = null;
    this._svrnameText.dispose();
    this._svrnameText = null;
    if (this._pveModelRoomListTipPanel && this._pveModelRoomListTipPanel.parent) {
      this._pveModelRoomListTipPanel.parent.removeChild(this._pveModelRoomListTipPanel);
    }
    this._pveModelRoomListTipPanel.dispose();
    this._pveModelRoomListTipPanel = null;
    if (this._pveHardLeveRoomListTipPanel && this._pveHardLeveRoomListTipPanel.parent) {
      this._pveHardLeveRoomListTipPanel.parent.removeChild(this._pveHardLeveRoomListTipPanel);
    }
    this._pveHardLeveRoomListTipPanel.dispose();
    this._pveHardLeveRoomListTipPanel = null;
    if (this._pveMapRoomListTipPanel && this._pveMapRoomListTipPanel.parent) {
      this._pveMapRoomListTipPanel.parent.removeChild(this._pveMapRoomListTipPanel);
    }
    this._pveMapRoomListTipPanel.dispose();
    this._pveMapRoomListTipPanel = null;
    if (this._boxButton && this._boxButton.parent) {
      this._boxButton.parent.removeChild(this._boxButton);
      this._boxButton.dispose();
      this._boxButton = null;
    }
    this._itemList.dispose();
    this._itemList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(DungeonListBGView, "roomList.pveRoomList.DungeonListBGView", {
  implements: [Disposeable],
  fields(this: DungeonListBGView) {
    this._dungeonListBG ??= null;
    this._svrnameBG ??= null;
    this._model ??= null;
    this._idBtn ??= null;
    this._roomNameBtn ??= null;
    this._roomModeBtn ??= null;
    this._hardLevelBtn ??= null;
    this._placeCountBtn ??= null;
    this._nextBtn ??= null;
    this._preBtn ??= null;
    this._iconBtn ??= null;
    this._iconBtnII ??= null;
    this._iconBtnIII ??= null;
    this._mapBtn ??= null;
    this._createBtn ??= null;
    this._rivalshipBtn ??= null;
    this._lookUpBtn ??= null;
    this._createRoomView ??= null;
    this._itemList ??= null;
    this._itemArray ??= null;
    this._pveModelRoomListTipPanel ??= null;
    this._pveHardLeveRoomListTipPanel ??= null;
    this._pveMapRoomListTipPanel ??= null;
    this._svrnameText ??= null;
    this._controlle ??= null;
    this._boxButton ??= null;
    this._tempDataList ??= null;
    this._isPermissionEnter ??= false;
    this._selectItemPos ??= 0;
    this._selectItemID ??= 0;
  },
  describe: "a:currentDataList:Array:readonly",
});
