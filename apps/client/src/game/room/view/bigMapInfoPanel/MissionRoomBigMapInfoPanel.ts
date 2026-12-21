// Gerado de `room/view/bigMapInfoPanel/MissionRoomBigMapInfoPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { DropList } from "./DropList";
import { RoomInfo } from "../../model/RoomInfo";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { RoomEvent } from "../../../ddt/events/RoomEvent";
import { RoomManager } from "../../RoomManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { MapManager } from "../../../ddt/manager/MapManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { GameManager } from "../../../game/GameManager";
import type { Point } from "@ddt/flash/geom/Point";
import type { DisplayLoader } from "../../../com/pickgliss/loader/DisplayLoader";
import type { RoomTicketView } from "../RoomTicketView";
import type { DungeonInfo } from "../../../ddt/data/map/DungeonInfo";
import type { Event } from "@ddt/flash/events/Event";

export class MissionRoomBigMapInfoPanel extends Sprite {
  declare _bg: Bitmap;
  declare _mapShowContainer: Sprite;
  declare _dropList: DropList;
  declare _pos1: Point;
  declare _pos2: Point;
  declare _info: RoomInfo;
  declare _loader: DisplayLoader;
  declare _ticketView: RoomTicketView;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initEvents(): void {
    this._dropList.addEventListener(DropList.LARGE, $m(this, "__dropListLarge"));
    this._dropList.addEventListener(DropList.SMALL, $m(this, "__dropListSmall"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LAST_MISSION_FOR_WARRIORSARENA, $m(this, "__lastMission"));
  }

  removeEvents(): void {
    this._dropList.removeEventListener(DropList.LARGE, $m(this, "__dropListLarge"));
    this._dropList.removeEventListener(DropList.SMALL, $m(this, "__dropListSmall"));
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__showMap"));
    this._info.removeEventListener(RoomEvent.MAP_CHANGED, $m(this, "__onMapChanged"));
    this._info.removeEventListener(RoomEvent.HARD_LEVEL_CHANGED, $m(this, "__updateHard"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LAST_MISSION_FOR_WARRIORSARENA, $m(this, "__lastMission"));
  }

  __lastMission(param1: CrazyTankSocketEvent): void {
    this._ticketView.visible = RoomManager.Instance.IsLastMisstion;
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.room.view.bigMapInfoPanel.mathRoomBigMapInfoPanelBgAsset");
    this.addChild(this._bg);
    this._mapShowContainer = ComponentFactory.Instance.creatCustomObject("asset.room.bigMapIconContainer");
    this.addChild(this._mapShowContainer);
    this._pos1 = ComponentFactory.Instance.creatCustomObject("room.dropListPos1");
    this._pos2 = ComponentFactory.Instance.creatCustomObject("room.dropListPos2");
    this._dropList = new DropList();
    this._dropList.x = this._pos1.x;
    this._dropList.y = this._pos1.y;
    this.addChild(this._dropList);
    this._dropList.visible = false;
    this._info = RoomManager.Instance.current;
    if (this._info) {
      this._info.addEventListener(RoomEvent.MAP_CHANGED, $m(this, "__onMapChanged"));
      this._info.addEventListener(RoomEvent.HARD_LEVEL_CHANGED, $m(this, "__updateHard"));
      this.updateMap();
    }
    if (this._ticketView == null) {
      this._ticketView = ComponentFactory.Instance.creatCustomObject("asset.warriorsArena.ticketView");
      this._ticketView.visible = RoomManager.Instance.IsLastMisstion;
      this.addChild(this._ticketView);
    }
    if (this._info) {
      this.updateDropList();
    }
  }

  __onMapChanged(param1: RoomEvent): void {
    this.updateMap();
    this.updateDropList();
  }

  __updateHard(param1: RoomEvent): void {
    this.updateDropList();
  }

  updateMap(): void {
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__showMap"));
    }
    this._loader = LoaderManager.Instance.creatLoader(this.solvePath(), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__showMap"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  __showMap(param1: LoaderEvent): void {
    if (param1.loader.isSuccess) {
      ObjectUtils.disposeAllChildren(this._mapShowContainer);
      param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__showMap"));
      this._mapShowContainer.addChild($as(param1.loader.content, Bitmap));
    }
  }

  updateDropList(): void {
    var _loc1_: DungeonInfo = MapManager.getDungeonInfo(this._info.mapId);
    if (this._info.mapId != 0 && this._info.mapId != 10000) {
      if (this._ticketView) {
        this._ticketView.giftBtnEnable();
      }
      switch (this._info.hardLevel) {
        case RoomInfo.EASY:
          this._dropList.info = _loc1_.SimpleTemplateIds.split(",");
          break;
        case RoomInfo.NORMAL:
          this._dropList.info = _loc1_.NormalTemplateIds.split(",");
          break;
        case RoomInfo.HARD:
          this._dropList.info = _loc1_.HardTemplateIds.split(",");
          break;
        case RoomInfo.HERO:
          this._dropList.info = _loc1_.TerrorTemplateIds.split(",");
      }
      this._dropList.visible = true;
    }
    else {
      this._dropList.visible = false;
    }
  }

  __dropListLarge(param1: Event): void {
    this._dropList.x = this._pos2.x;
    this._dropList.y = this._pos2.y;
    if (this._ticketView) {
      this._ticketView.y = this._dropList.y - 50;
    }
  }

  __dropListSmall(param1: Event): void {
    this._dropList.x = this._pos1.x;
    this._dropList.y = this._pos1.y;
    if (this._ticketView) {
      this._ticketView.y = this._dropList.y - 44;
    }
  }

  solvePath(): string {
    var _loc1_: string = "";
    if (RoomManager.Instance.current.isOpenBoss) {
      _loc1_ = PathManager.SITE_MAIN + "image/map/" + this._info.mapId + "/" + RoomManager.Instance.current.pic;
    }
    else {
      _loc1_ = PathManager.SITE_MAIN + "image/map/" + this._info.mapId + "/" + GameManager.Instance.Current.missionInfo.pic;
    }
    return _loc1_;
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg.parent != null) {
      this._bg.parent.removeChild(this._bg);
    }
    this._bg.bitmapData.dispose();
    this._bg = null;
    ObjectUtils.disposeAllChildren(this._mapShowContainer);
    if (this._mapShowContainer.parent != null) {
      this._mapShowContainer.parent.removeChild(this._mapShowContainer);
    }
    this._mapShowContainer = null;
    if (this._dropList != null) {
      this._dropList.dispose();
    }
    this._dropList = null;
    if (this._loader != null) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__showMap"));
    }
    this._loader = null;
    this._info = null;
    if (this._ticketView) {
      this._ticketView.dispose();
    }
    this._ticketView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MissionRoomBigMapInfoPanel, "room.view.bigMapInfoPanel.MissionRoomBigMapInfoPanel", {
  implements: [Disposeable],
  fields(this: MissionRoomBigMapInfoPanel) {
    this._bg ??= null;
    this._mapShowContainer ??= null;
    this._dropList ??= null;
    this._pos1 ??= null;
    this._pos2 ??= null;
    this._info ??= null;
    this._loader ??= null;
    this._ticketView ??= null;
  },
});
