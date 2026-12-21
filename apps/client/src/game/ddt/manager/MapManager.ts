// Gerado de `ddt/manager/MapManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { MapInfo } from "../data/map/MapInfo";
import { DungeonInfo } from "../data/map/DungeonInfo";
import { LanguageMgr } from "./LanguageMgr";
import { ServerManager } from "./ServerManager";
import type { OpenMapInfo } from "../data/map/OpenMapInfo";
import type { MapAnalyzer } from "../data/analyze/MapAnalyzer";
import type { DungeonAnalyzer } from "../data/analyze/DungeonAnalyzer";
import type { WeekOpenMapAnalyze } from "../data/analyze/WeekOpenMapAnalyze";

export class MapManager extends EventDispatcher {
  static _list: MapInfo[] = null;
  static _openList: OpenMapInfo[] = null;
  static _radomMapInfo: MapInfo = null;
  static _defaultDungeon: DungeonInfo = null;
  static _pveList: DungeonInfo[] = null;
  static _pvpList: MapInfo[] = null;
  static _pveLinkList: any[] = null;
  static _pveAdvancedList: any[] = null;
  static _pveBossList: DungeonInfo[] = null;
  static _pveExplrolList: DungeonInfo[] = null;
  static _pvpComplectiList: MapInfo[] = null;
  static _fightLibList: DungeonInfo[] = null;
  static _pveAcademyList: DungeonInfo[] = null;
  static _pveActivityList: DungeonInfo[] = null;
  static readonly PVP_TRAIN_MAP: number = 1;
  static readonly PVP_COMPECTI_MAP: number = 0;
  static readonly PVE_EXPROL_MAP: number = 2;
  static readonly PVE_BOSS_MAP: number = 3;
  static readonly PVE_LINK_MAP: number = 4;
  static readonly FIGHT_LIB: number = 5;
  static readonly PVE_ACADEMY_MAP: number = 6;
  static readonly PVE_ACTIVITY_MAP: number = 21;
  static readonly PVE_ADVANCED_MAP: any[] = [13, 14, 15, 16, 17, 18, 19];
  static readonly PVE_SPECIAL_MAP: number = 23;
  static readonly DOUBLE_SPECIAL1: number = 47;
  static readonly DOUBLE_SPECIAL2: number = 48;
  static readonly PVE_MAP: number = 5;
  static readonly PVP_MAP: number = 6;

  constructor() {
    super();
    $init(this);
  }

  static getListByType(param1: number = 0): any {
    param1 |= 0;
    if (param1 == MapManager.PVP_TRAIN_MAP) {
      return MapManager._list;
    }
    if (param1 == MapManager.PVE_MAP) {
      return MapManager._pveList;
    }
    if (param1 == MapManager.PVE_LINK_MAP) {
      return MapManager._pveLinkList;
    }
    if (param1 == MapManager.PVE_BOSS_MAP) {
      return MapManager._pveBossList;
    }
    if (param1 == MapManager.PVE_EXPROL_MAP) {
      return MapManager._pveExplrolList;
    }
    if (param1 == MapManager.PVP_COMPECTI_MAP) {
      return MapManager._pvpComplectiList;
    }
    if (param1 == MapManager.PVP_MAP) {
      return MapManager._pvpList;
    }
    if (param1 == MapManager.FIGHT_LIB) {
      return MapManager._fightLibList;
    }
    if (param1 == MapManager.PVE_ACADEMY_MAP) {
      return MapManager._pveAcademyList;
    }
    if (param1 == MapManager.PVE_ACTIVITY_MAP || param1 == MapManager.PVE_SPECIAL_MAP || param1 == MapManager.DOUBLE_SPECIAL1 || param1 == MapManager.DOUBLE_SPECIAL2) {
      return MapManager._pveActivityList;
    }
    return null;
  }

  static getAdvancedList(): any[] {
    return MapManager._pveAdvancedList;
  }

  static setup(): void {
  }

  static getPveActivityList(): DungeonInfo[] {
    return MapManager._pveActivityList;
  }

  static setupMapInfo(param1: MapAnalyzer): void {
    MapManager._radomMapInfo = new MapInfo();
    MapManager._radomMapInfo.ID = 0;
    MapManager._radomMapInfo.isOpen = true;
    MapManager._radomMapInfo.canSelect = true;
    MapManager._radomMapInfo.Name = LanguageMgr.GetTranslation("tank.manager.MapManager.random");
    MapManager._radomMapInfo.Description = LanguageMgr.GetTranslation("tank.manager.MapManager.random");
    MapManager._list = param1.list;
    MapManager._pvpList = MapManager._list.slice();
    MapManager._radomMapInfo = new MapInfo();
    MapManager._radomMapInfo.ID = 0;
    MapManager._radomMapInfo.isOpen = true;
    MapManager._radomMapInfo.canSelect = true;
    MapManager._radomMapInfo.Name = LanguageMgr.GetTranslation("tank.manager.MapManager.random");
    MapManager._radomMapInfo.Description = LanguageMgr.GetTranslation("tank.manager.MapManager.random");
    MapManager._list.unshift(MapManager._radomMapInfo);
    MapManager._pvpComplectiList = [];
    MapManager._pvpComplectiList.push(MapManager._radomMapInfo);
  }

  static setupDungeonInfo(param1: DungeonAnalyzer): void {
    var _loc3_: DungeonInfo = null;
    MapManager._defaultDungeon = new DungeonInfo();
    MapManager._defaultDungeon.ID = 10000;
    MapManager._defaultDungeon.Description = LanguageMgr.GetTranslation("tank.manager.selectDuplicate");
    MapManager._defaultDungeon.isOpen = true;
    MapManager._defaultDungeon.Name = LanguageMgr.GetTranslation("tank.manager.selectDuplicate");
    MapManager._defaultDungeon.Type = 4;
    MapManager._defaultDungeon.Ordering = -1;
    MapManager._pveList = param1.list;
    MapManager._pveLinkList = [];
    MapManager._pveAdvancedList = [];
    MapManager._pveBossList = [];
    MapManager._pveExplrolList = [];
    MapManager._fightLibList = [];
    MapManager._pveAcademyList = [];
    MapManager._pveActivityList = [];
    var _loc2_: number = 0;
    while (_loc2_ < MapManager._pveList.length) {
      _loc3_ = MapManager._pveList[_loc2_];
      if (MapManager.PVE_ADVANCED_MAP.indexOf(_loc3_.ID) != -1) {
        MapManager._pveAdvancedList.push(_loc3_);
      }
      else if (_loc3_.Type == MapManager.PVE_LINK_MAP) {
        MapManager._pveLinkList.push(_loc3_);
      }
      else if (_loc3_.Type == MapManager.PVE_BOSS_MAP) {
        MapManager._pveBossList.push(_loc3_);
      }
      else if (_loc3_.Type == MapManager.PVE_EXPROL_MAP) {
        MapManager._pveExplrolList.push(_loc3_);
      }
      else if (_loc3_.Type == MapManager.FIGHT_LIB) {
        MapManager._fightLibList.push(_loc3_);
      }
      else if (_loc3_.Type == MapManager.PVE_ACADEMY_MAP) {
        MapManager._pveAcademyList.push(_loc3_);
      }
      else if (_loc3_.Type == MapManager.PVE_ACTIVITY_MAP || _loc3_.Type == MapManager.PVE_SPECIAL_MAP || _loc3_.Type == MapManager.DOUBLE_SPECIAL1 || _loc3_.Type == MapManager.DOUBLE_SPECIAL2) {
        MapManager._pveActivityList.push(_loc3_);
      }
      _loc2_++;
    }
    MapManager._pveLinkList.unshift(MapManager._defaultDungeon);
    MapManager._pveAdvancedList.unshift(MapManager._defaultDungeon);
    MapManager._pveBossList.unshift(MapManager._defaultDungeon);
  }

  static setupOpenMapInfo(param1: WeekOpenMapAnalyze): void {
    MapManager._openList = param1.list;
    MapManager.buildMap();
  }

  static buildMap(): void {
    var _loc1_: string[] = null;
    var _loc3_: MapInfo = null;
    if (MapManager._openList == null || MapManager._list == null || ServerManager.Instance.current == null) {
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < MapManager._openList.length) {
      if (MapManager._openList[_loc2_].serverID == ServerManager.Instance.current.ID) {
        _loc1_ = MapManager._openList[_loc2_].maps;
      }
      _loc2_++;
    }
    if (MapManager._openList && MapManager._list) {
      for (_loc3_ of $each(MapManager._list)) {
        if (_loc1_) {
          _loc3_.isOpen = _loc1_.indexOf(String(_loc3_.ID)) > -1;
        }
      }
      MapManager._list.splice(MapManager._list.indexOf(MapManager._radomMapInfo), 1);
      MapManager._list.unshift(MapManager._radomMapInfo);
    }
  }

  static isMapOpen(param1: number): boolean {
    param1 |= 0;
    return MapManager.getMapInfo(param1).isOpen;
  }

  static getMapInfo(param1: number): MapInfo {
    param1 = +param1;
    var _loc2_: MapInfo = null;
    for (_loc2_ of $each(MapManager._list)) {
      if (_loc2_.ID == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  static getDungeonInfo(param1: number): DungeonInfo {
    param1 |= 0;
    var _loc2_: DungeonInfo = null;
    for (_loc2_ of $each(MapManager._pveList)) {
      if (_loc2_.ID == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  static getByOrderingDungeonInfo(param1: number): DungeonInfo {
    param1 |= 0;
    var _loc2_: DungeonInfo = null;
    for (_loc2_ of $each(MapManager._pveLinkList)) {
      if (_loc2_.Ordering == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  static getByOrderingSpecialDungeonInfo(param1: number): DungeonInfo {
    param1 |= 0;
    var _loc2_: DungeonInfo = null;
    for (_loc2_ of $each(MapManager._pveAcademyList)) {
      if (_loc2_.Ordering == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  static getByOrderingAdvancedDungeonInfo(param1: number): DungeonInfo {
    param1 |= 0;
    var _loc2_: DungeonInfo = null;
    for (_loc2_ of $each(MapManager._pveAdvancedList)) {
      if (_loc2_.Ordering == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  static getFightLibList(): DungeonInfo[] {
    return MapManager._fightLibList;
  }

  static getMapName(param1: number): string {
    param1 |= 0;
    var _loc2_: DungeonInfo = MapManager.getDungeonInfo(param1);
    if (_loc2_) {
      return _loc2_.Name;
    }
    var _loc3_: MapInfo = MapManager.getMapInfo(param1);
    if (_loc3_) {
      return _loc3_.Name;
    }
    return "";
  }

  static getByOrderingActivityDungeonInfo(param1: number): DungeonInfo {
    param1 |= 0;
    var _loc2_: DungeonInfo = null;
    for (_loc2_ of $each(MapManager._pveActivityList)) {
      if (_loc2_.Ordering == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  getMapIsOpen(param1: number): boolean {
    param1 |= 0;
    return MapManager.getMapInfo(param1)?.isOpen ?? false;
  }

}
$class(MapManager, "ddt.manager.MapManager");
