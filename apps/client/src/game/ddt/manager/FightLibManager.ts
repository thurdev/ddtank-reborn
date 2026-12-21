// Gerado de `ddt/manager/FightLibManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { FightLibInfo } from "../data/fightLib/FightLibInfo";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { MapManager } from "./MapManager";
import { Event } from "@ddt/flash/events/Event";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { RequestVairableCreater } from "../utils/RequestVairableCreater";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "./PathManager";
import { LanguageMgr } from "./LanguageMgr";
import { FightLibAwardAnalyzer } from "../data/analyze/FightLibAwardAnalyzer";
import type { BaseScript } from "../../fightLib/script/BaseScript";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { DungeonInfo } from "../data/map/DungeonInfo";
import type { FightLibAwardInfo } from "../data/fightLib/FightLibAwardInfo";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";

export class FightLibManager extends EventDispatcher {
  declare _currentInfo: FightLibInfo;
  declare lastInfo: FightLibInfo;
  declare lastFightLibMission: string;
  declare _lastWin: boolean;
  declare _awardList: any[];
  declare _script: BaseScript;
  declare _reAnswerNum: number;
  declare award: boolean;
  declare _isWork: boolean;

  static readonly PATH: string = "FightLabDropItemList.xml";
  static readonly GAINAWARD: string = "gainAward";
  static _ins: FightLibManager = null;

  constructor(param1: SingletonFocer) {
    super();
    $init(this);
    this.addEvent();
  }

  static get Instance(): FightLibManager {
    if (FightLibManager._ins == null) {
      FightLibManager._ins = new FightLibManager(new SingletonFocer());
    }
    return FightLibManager._ins;
  }

  set isWork(param1: boolean) {
    this._isWork = param1;
  }

  get isWork(): boolean {
    return this._isWork;
  }

  get lastWin(): boolean {
    return this._lastWin;
  }

  set lastWin(param1: boolean) {
    this._lastWin = param1;
  }

  addEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.FIGHT_LIB_INFO_CHANGE, $m(this, "__infoChange"));
  }

  __infoChange(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = _loc2_.readInt();
    this.currentInfoID = _loc3_;
    this.currentInfo.beginChange();
    this.currentInfo.difficulty = _loc4_;
    var _loc5_: DungeonInfo = this.findDungInfoByID(_loc3_);
    this.currentInfo.commitChange();
  }

  findDungInfoByID(param1: number): DungeonInfo {
    param1 |= 0;
    var _loc2_: DungeonInfo = null;
    for (_loc2_ of $each(MapManager.getFightLibList())) {
      if (_loc2_.ID == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  getFightLibInfoByID(param1: number): FightLibInfo {
    param1 |= 0;
    var _loc3_: FightLibInfo = null;
    var _loc2_: DungeonInfo = this.findDungInfoByID(param1);
    if (_loc2_) {
      _loc3_ = new FightLibInfo();
      _loc3_.beginChange();
      _loc3_.id = _loc2_.ID;
      _loc3_.description = _loc2_.Description;
      _loc3_.name = _loc2_.Name;
      _loc3_.difficulty = -1;
      _loc3_.requiedLevel = _loc2_.LevelLimits;
      _loc3_.mapID = int(_loc2_.Pic);
      _loc3_.commitChange();
      return _loc3_;
    }
    return null;
  }

  reset(): void {
    this.currentInfo = null;
    this.reAnswerNum = 1;
    if (this._script) {
      this._script.dispose();
    }
    this._script = null;
  }

  get currentInfo(): FightLibInfo {
    return this._currentInfo;
  }

  set currentInfo(param1: FightLibInfo) {
    this._currentInfo = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  set currentInfoID(param1: number) {
    param1 |= 0;
    var _loc3_: FightLibInfo = null;
    if (this.currentInfo && this.currentInfo.id == param1) {
      return;
    }
    var _loc2_: DungeonInfo = this.findDungInfoByID(param1);
    if (_loc2_) {
      _loc3_ = new FightLibInfo();
      _loc3_.beginChange();
      _loc3_.id = _loc2_.ID;
      _loc3_.description = _loc2_.Description;
      _loc3_.name = _loc2_.Name;
      _loc3_.difficulty = -1;
      _loc3_.requiedLevel = _loc2_.LevelLimits;
      _loc3_.mapID = int(_loc2_.Pic);
      _loc3_.commitChange();
      this.currentInfo = _loc3_;
    }
  }

  get script(): BaseScript {
    return this._script;
  }

  set script(param1: BaseScript) {
    this._script = param1;
  }

  get reAnswerNum(): number {
    return this._reAnswerNum;
  }

  set reAnswerNum(param1: number) {
    param1 |= 0;
    this._reAnswerNum = param1;
  }

  getFightLibAwardInfoByID(param1: number): FightLibAwardInfo {
    param1 |= 0;
    var _loc2_: FightLibAwardInfo = null;
    for (_loc2_ of $each(this._awardList)) {
      if (_loc2_.id == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  setup(): void {
    this.createInitAwardLoader($m(this, "initAwardInfo"));
  }

  createInitAwardLoader(param1: Function): BaseLoader {
    var _loc2_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loc3_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath(FightLibManager.PATH), BaseLoader.COMPRESS_TEXT_LOADER, _loc2_);
    _loc3_.loadErrorMessage = LanguageMgr.GetTranslation("tank.fightLib.LoaderAwardInfoError");
    _loc3_.analyzer = new FightLibAwardAnalyzer(param1);
    LoaderManager.Instance.startLoad(_loc3_);
    return _loc3_;
  }

  __onLoadError(param1: LoaderEvent): void {
  }

  initAwardInfo(param1: FightLibAwardAnalyzer): void {
    this._awardList = param1.list;
  }

  gainAward(param1: FightLibInfo): void {
    this.dispatchEvent(new Event(FightLibManager.GAINAWARD));
  }

}
$class(FightLibManager, "ddt.manager.FightLibManager", {
  fields(this: FightLibManager) {
    this._currentInfo ??= null;
    this.lastInfo ??= null;
    this.lastFightLibMission ??= null;
    this._lastWin = false;
    this._awardList ??= null;
    this._script ??= null;
    this._reAnswerNum ??= 0;
    this.award = false;
    this._isWork ??= false;
  },
  describe: "v:lastInfo:ddt.data.fightLib::FightLibInfo;v:lastFightLibMission:String;v:award:Boolean;a:isWork:Boolean:readwrite;a:lastWin:Boolean:readwrite;a:currentInfo:ddt.data.fightLib::FightLibInfo:readwrite;a:currentInfoID:int:writeonly;a:script:fightLib.script::BaseScript:readwrite;a:reAnswerNum:int:readwrite",
});

class SingletonFocer {
  constructor() {
    $init(this);
  }

}
$class(SingletonFocer, "ddt.manager.SingletonFocer");
