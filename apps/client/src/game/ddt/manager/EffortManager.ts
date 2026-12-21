// Gerado de `ddt/manager/EffortManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { EffortInfo } from "../data/effort/EffortInfo";
import { EffortRewardInfo } from "../data/effort/EffortRewardInfo";
import { EffortEvent } from "../events/EffortEvent";
import { EffortProgressInfo } from "../data/effort/EffortProgressInfo";
import { EffortCompleteStateInfo } from "../data/effort/EffortCompleteStateInfo";
import { NewTitleModel } from "../../newTitle/model/NewTitleModel";
import { DateUtils } from "../../road7th/utils/DateUtils";
import { NewTitleManager } from "../../newTitle/NewTitleManager";
import { EffortMovieClipManager } from "./EffortMovieClipManager";
import { PlayerManager } from "./PlayerManager";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleSmallLoading } from "../view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleTypes } from "../data/UIModuleTypes";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "./SoundManager";
import type { EffortMainFrame } from "../../effortView/EffortMainFrame";
import type { EffortItemTemplateInfoAnalyzer } from "../data/analyze/EffortItemTemplateInfoAnalyzer";
import type { EffortQualificationInfo } from "../data/effort/EffortQualificationInfo";

export class EffortManager extends EventDispatcher {
  declare allEfforts: DictionaryData;
  declare integrationEfforts: any[];
  declare roleEfforts: any[];
  declare taskEfforts: any[];
  declare duplicateEfforts: any[];
  declare combatEfforts: any[];
  declare currentEfforts: any[];
  declare newlyCompleteEffort: any[];
  declare preEfforts: DictionaryData;
  declare preTopEfforts: DictionaryData;
  declare nextEfforts: DictionaryData;
  declare completeEfforts: DictionaryData;
  declare completeTopEfforts: DictionaryData;
  declare inCompleteEfforts: DictionaryData;
  declare progressEfforts: DictionaryData;
  declare honorEfforts: any[];
  declare completeHonorEfforts: any[];
  declare inCompleteHonorEfforts: any[];
  declare honorArray: any[];
  declare tempPreEfforts: DictionaryData;
  declare tempCompleteEfforts: DictionaryData;
  declare tempInCompleteEfforts: DictionaryData;
  declare tempInCompleteTopEfforts: DictionaryData;
  declare tempIntegrationEfforts: any[];
  declare tempRoleEfforts: any[];
  declare tempTaskEfforts: any[];
  declare tempDuplicateEfforts: any[];
  declare tempCombatEfforts: any[];
  declare tempNewlyCompleteEffort: any[];
  declare tempCompleteID: any[];
  declare tempAchievementPoint: number;
  declare tempPreTopEfforts: DictionaryData;
  declare tempCompleteNextEfforts: DictionaryData;
  declare tempHonorEfforts: any[];
  declare tempCompleteHonorEfforts: any[];
  declare tempInCompleteHonorEfforts: any[];
  declare _isSelf: boolean;
  declare currentType: number;
  declare count: number;
  declare _view: EffortMainFrame;
  declare _titleEndTimeList: DictionaryData;

  static _instance: EffortManager = null;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): EffortManager {
    if (EffortManager._instance == null) {
      EffortManager._instance = new EffortManager();
    }
    return EffortManager._instance;
  }

  setup(param1: EffortItemTemplateInfoAnalyzer): void {
    this.allEfforts = param1.list;
    this.initDictionaryData();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ACHIEVEMENT_UPDATE, $m(this, "__updateAchievement"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ACHIEVEMENT_FINISH, $m(this, "__AchievementFinish"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ACHIEVEMENT_INIT, $m(this, "__initializeAchievement"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ACHIEVEMENTDATA_INIT, $m(this, "__initializeAchievementData"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LOOKUP_EFFORT, $m(this, "__lookUpEffort"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.USER_RANK, $m(this, "__userRank"));
  }

  initDictionaryData(): void {
    this.preEfforts = new DictionaryData();
    this.preTopEfforts = new DictionaryData();
    this.nextEfforts = new DictionaryData();
    this.progressEfforts = new DictionaryData();
    this.completeEfforts = new DictionaryData();
    this.completeTopEfforts = new DictionaryData();
    this.inCompleteEfforts = new DictionaryData();
  }

  getProgressEfforts(): DictionaryData {
    return this.progressEfforts;
  }

  getEffortByID(param1: number): EffortInfo {
    param1 |= 0;
    if (!this.allEfforts) {
      return null;
    }
    return this.allEfforts.get(param1);
  }

  getIntegrationEffort(): any[] {
    return this.integrationEfforts;
  }

  getRoleEffort(): any[] {
    return this.roleEfforts;
  }

  getTaskEffort(): any[] {
    return this.taskEfforts;
  }

  getDuplicateEffort(): any[] {
    return this.duplicateEfforts;
  }

  getCombatEffort(): any[] {
    return this.combatEfforts;
  }

  getNewlyCompleteEffort(): any[] {
    return this.newlyCompleteEffort;
  }

  getHonorArray(): any[] {
    return this.honorArray;
  }

  splitHonorEffort(): void {
    var _loc1_: EffortInfo = null;
    var _loc2_: number = 0;
    this.honorEfforts = [];
    this.completeHonorEfforts = [];
    this.inCompleteHonorEfforts = [];
    for (_loc1_ of $each(this.allEfforts)) {
      if (_loc1_.effortRewardArray) {
        _loc2_ = 0;
        while (_loc2_ < _loc1_.effortRewardArray.length) {
          if (($as(_loc1_.effortRewardArray[_loc2_], EffortRewardInfo)).RewardType == 1) {
            this.honorEfforts.push(_loc1_);
            if (_loc1_.CompleteStateInfo) {
              this.completeHonorEfforts.push(_loc1_);
            }
            else {
              this.inCompleteHonorEfforts.push(_loc1_);
            }
          }
          _loc2_++;
        }
      }
    }
  }

  getHonorEfforts(): any[] {
    this.splitHonorEffort();
    return this.honorEfforts;
  }

  getCompleteHonorEfforts(): any[] {
    this.splitHonorEffort();
    return this.completeHonorEfforts;
  }

  getInCompleteHonorEfforts(): any[] {
    this.splitHonorEffort();
    return this.inCompleteHonorEfforts;
  }

  get completeList(): DictionaryData {
    return this.completeEfforts;
  }

  get fullList(): DictionaryData {
    return this.allEfforts;
  }

  get currentEffortList(): any[] {
    return this.currentEfforts;
  }

  set currentEffortList(param1: any[]) {
    this.currentEfforts = [];
    this.currentEfforts = param1;
    this.dispatchEvent(new EffortEvent(EffortEvent.LIST_CHANGED));
  }

  setEffortType(param1: number): void {
    param1 |= 0;
    this.currentType = param1;
    switch (param1) {
      case 0:
        this.splitEffort(this.preTopEfforts);
        break;
      case 1:
        this.splitEffort(this.completeTopEfforts);
        break;
      case 2:
        this.splitEffort(this.inCompleteEfforts);
    }
    this.dispatchEvent(new EffortEvent(EffortEvent.TYPE_CHANGED));
  }

  splitEffort(param1: DictionaryData): void {
    var _loc2_: EffortInfo = null;
    if (!param1) {
      return;
    }
    this.integrationEfforts = [];
    this.roleEfforts = [];
    this.taskEfforts = [];
    this.duplicateEfforts = [];
    this.combatEfforts = [];
    for (_loc2_ of $each(param1)) {
      if (!_loc2_) {
        continue;
      }
      switch (_loc2_.PlaceID) {
        case 0:
          this.integrationEfforts.push(_loc2_);
          break;
        case 1:
          this.roleEfforts.push(_loc2_);
          break;
        case 2:
          this.taskEfforts.push(_loc2_);
          break;
        case 3:
          this.duplicateEfforts.push(_loc2_);
          break;
        case 4:
          this.combatEfforts.push(_loc2_);
          break;
      }
    }
  }

  __updateAchievement(param1: CrazyTankSocketEvent): void {
    var _loc4_: EffortProgressInfo = null;
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = new EffortProgressInfo();
      _loc4_.RecordID = param1.pkg.readInt();
      _loc4_.Total = param1.pkg.readInt();
      this.progressEfforts.set(_loc4_.RecordID, _loc4_);
      this.updateProgress(_loc4_);
      _loc3_++;
    }
  }

  __initializeAchievement(param1: CrazyTankSocketEvent): void {
    var _loc4_: EffortProgressInfo = null;
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = new EffortProgressInfo();
      _loc4_.RecordID = param1.pkg.readInt();
      _loc4_.Total = param1.pkg.readInt();
      this.progressEfforts.add(_loc4_.RecordID, _loc4_);
      _loc3_++;
    }
    this.updateWholeProgress();
    this.splitHonorEffort();
  }

  __initializeAchievementData(param1: CrazyTankSocketEvent): void {
    var _loc4_: EffortCompleteStateInfo = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: Date = null;
    this.newlyCompleteEffort = [];
    var _loc2_: number = param1.pkg.readInt();
    this.count = _loc2_;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = new EffortCompleteStateInfo();
      _loc4_.ID = param1.pkg.readInt();
      _loc5_ = param1.pkg.readInt();
      _loc6_ = param1.pkg.readInt();
      _loc7_ = param1.pkg.readInt();
      _loc8_ = new Date(_loc5_, _loc6_ - 1, _loc7_);
      _loc4_.CompletedDate = _loc8_;
      if (this.allEfforts.get(_loc4_.ID)) {
        ($as(this.allEfforts.get(_loc4_.ID), EffortInfo)).CompleteStateInfo = _loc4_;
        ($as(this.allEfforts.get(_loc4_.ID), EffortInfo)).completedDate = _loc4_.CompletedDate;
        if (_loc3_ < 4) {
          this.newlyCompleteEffort.push(this.allEfforts.get(_loc4_.ID));
        }
      }
      _loc3_++;
    }
    this.splitPreEffort();
  }

  get titleEndTimeList(): DictionaryData {
    return this._titleEndTimeList;
  }

  __userRank(event: CrazyTankSocketEvent): void {
    var _loc10_: number = 0;
    var _loc6_: any = null;
    var _loc2_: number = 0;
    var _loc3_: any = null;
    var _loc5_: any = null;
    var _loc7_: any = null;
    var _loc9_: number = 0;
    this._titleEndTimeList = new DictionaryData();
    this.honorArray = [];
    var _loc4_: any[] = [];
    var _loc8_: number = event.pkg.readInt();
    _loc10_ = 0;
    while (_loc10_ < _loc8_) {
      _loc6_ = new NewTitleModel();
      _loc2_ = event.pkg.readInt();
      _loc6_.id = _loc2_;
      _loc6_.Name = event.pkg.readUTF();
      _loc3_ = event.pkg.readDate();
      _loc5_ = event.pkg.readDate();
      _loc6_.Valid = DateUtils.getHourDifference(new Date().time, _loc5_.time) / 24 + 1;
      if (_loc2_ >= NewTitleManager.FIRST_TITLEID) {
        NewTitleManager.instance.titleInfo.get(_loc2_).Valid = _loc6_.Valid;
        this._titleEndTimeList.add(_loc2_, { "id": _loc2_, "endTime": _loc5_.time });
        this.honorArray.push(NewTitleManager.instance.titleInfo.get(_loc2_));
      }
      else {
        _loc7_ = NewTitleManager.instance.getTitleByName(_loc6_.Name);
        if (_loc7_) {
          _loc6_.Desc = _loc7_.Desc;
          _loc4_.push(_loc6_);
        }
      }
      _loc10_++;
    }
    this.honorArray.sortOn("id", 16);
    _loc9_ = 0;
    while (_loc9_ < _loc4_.length) {
      this.honorArray.push(_loc4_[_loc9_]);
      _loc9_++;
    }
    this.dispatchEvent(new EffortEvent("finish"));
  }

  __userRank2(param1: CrazyTankSocketEvent): void {
    this.honorArray = [];
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      this.honorArray.push(param1.pkg.readUTF());
      _loc3_++;
    }
    this.dispatchEvent(new EffortEvent(EffortEvent.FINISH));
  }

  splitPreEffort(): void {
    var _loc1_: EffortInfo = null;
    for (_loc1_ of $each(this.allEfforts)) {
      if (this.estimateEffortState(_loc1_)) {
        this.preEfforts.add(_loc1_.ID, _loc1_);
      }
      if (this.estimateEffortState(_loc1_) && (this.isTopEffort(_loc1_) || !_loc1_.CompleteStateInfo)) {
        this.preTopEfforts.add(_loc1_.ID, _loc1_);
      }
      else if (!this.estimateEffortState(_loc1_)) {
        this.nextEfforts.add(_loc1_.ID, _loc1_);
      }
    }
    this.splitCompleteEffort();
    this.splitEffort(this.preEfforts);
  }

  inCompletedToPreTopEfforts(): void {
    var _loc1_: EffortInfo = null;
    var _loc2_: any[] = null;
    var _loc3_: EffortInfo = null;
    var _loc4_: number = 0;
    for (_loc1_ of $each(this.completeEfforts)) {
      _loc2_ = this.getFellNextEffort(_loc1_.ID);
      _loc2_.sortOn("ID");
      _loc4_ = 0;
      while (_loc4_ < _loc2_.length) {
        _loc3_ = $as(_loc2_[_loc4_], EffortInfo);
        if (!_loc3_.CompleteStateInfo && !this.isTopEffort(_loc3_)) {
          this.preTopEfforts.add(_loc3_.ID, _loc3_);
          return;
        }
        _loc4_++;
      }
    }
  }

  estimateEffortState(param1: EffortInfo): boolean {
    var _loc2_: any[] = [];
    _loc2_ = param1.PreAchievementID.split(",");
    if (_loc2_.length == 2 && _loc2_[0] == "0") {
      return true;
    }
    var _loc3_: number = 0;
    while (_loc3_ <= _loc2_.length) {
      if (_loc2_[_loc3_] == "") {
        break;
      }
      if (($as(this.allEfforts.get(int(_loc2_[_loc3_])), EffortInfo)).CompleteStateInfo == null) {
        return false;
      }
      _loc3_++;
    }
    return true;
  }

  getTopEffort(param1: EffortInfo): number {
    if (this.isTopEffort(param1) || !param1.CompleteStateInfo) {
      return param1.ID;
    }
    var _loc2_: number = 1;
    while (!this.isTopEffort(this.getEffortByID(param1.ID - _loc2_))) {
      _loc2_++;
    }
    return this.getEffortByID(param1.ID - _loc2_).ID;
  }

  getCompleteNextEffort(param1: number): any[] {
    param1 |= 0;
    var _loc5_: number = 0;
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    if (this.completeEfforts.get(param1)) {
      _loc2_.push(this.completeEfforts.get(param1));
    }
    var _loc4_: number = 1;
    while (this.completeEfforts.get(param1 + _loc4_)) {
      _loc3_ = ($as(this.completeEfforts.get(param1 + _loc4_), EffortInfo)).PreAchievementID.split(",");
      _loc5_ = 0;
      while (_loc5_ < _loc3_.length) {
        if (this.isTopEffort(this.completeEfforts.get(param1 + _loc4_))) {
          return _loc2_;
        }
        if (param1 + _loc4_ - 1 == int(_loc3_[_loc5_])) {
          _loc2_.push(this.completeEfforts.get(param1 + _loc4_));
        }
        _loc5_++;
      }
      _loc4_++;
    }
    return _loc2_;
  }

  getFellNextEffort(param1: number): any[] {
    param1 |= 0;
    var _loc5_: number = 0;
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    if (this.allEfforts.get(param1)) {
      _loc2_.push(this.allEfforts.get(param1));
    }
    var _loc4_: number = 1;
    while (this.allEfforts.get(param1 + _loc4_)) {
      _loc3_ = ($as(this.allEfforts.get(param1 + _loc4_), EffortInfo)).PreAchievementID.split(",");
      _loc5_ = 0;
      while (_loc5_ < _loc3_.length) {
        if (this.isTopEffort(this.allEfforts.get(param1 + _loc4_))) {
          return _loc2_;
        }
        if (param1 + _loc4_ - 1 == int(_loc3_[_loc5_])) {
          _loc2_.push(this.allEfforts.get(param1 + _loc4_));
        }
        _loc5_++;
      }
      _loc4_++;
    }
    return _loc2_;
  }

  splitCompleteEffort(): void {
    var _loc1_: EffortInfo = null;
    for (_loc1_ of $each(this.preEfforts)) {
      if (_loc1_.CompleteStateInfo != null && this.isTopEffort(_loc1_)) {
        this.completeTopEfforts.add(_loc1_.ID, _loc1_);
      }
      if (_loc1_.CompleteStateInfo != null) {
        this.completeEfforts.add(_loc1_.ID, _loc1_);
      }
      else {
        this.inCompleteEfforts.add(_loc1_.ID, _loc1_);
      }
    }
  }

  __AchievementFinish(param1: CrazyTankSocketEvent): void {
    var _loc2_: EffortCompleteStateInfo = new EffortCompleteStateInfo();
    _loc2_.ID = param1.pkg.readInt();
    var _loc3_: number = param1.pkg.readInt();
    var _loc4_: number = param1.pkg.readInt();
    var _loc5_: number = param1.pkg.readInt();
    var _loc6_: Date = new Date(_loc3_, _loc4_ - 1, _loc5_);
    _loc2_.CompletedDate = _loc6_;
    EffortMovieClipManager.Instance.addQueue($as(this.allEfforts.get(_loc2_.ID), EffortInfo));
    if (this.inCompleteEfforts.get(_loc2_.ID)) {
      ($as(this.inCompleteEfforts.get(_loc2_.ID), EffortInfo)).CompleteStateInfo = _loc2_;
      ($as(this.inCompleteEfforts.get(_loc2_.ID), EffortInfo)).completedDate = _loc2_.CompletedDate;
    }
    if (this.allEfforts.get(_loc2_.ID)) {
      ($as(this.allEfforts.get(_loc2_.ID), EffortInfo)).CompleteStateInfo = _loc2_;
      ($as(this.allEfforts.get(_loc2_.ID), EffortInfo)).completedDate = _loc2_.CompletedDate;
    }
    this.completeToInComplete(_loc2_.ID);
    if (this.newlyCompleteEffort) {
      this.newlyCompleteEffort.unshift(this.completeEfforts.get(_loc2_.ID));
    }
    this.dispatchEvent(new EffortEvent(EffortEvent.FINISH));
  }

  updateWholeProgress(): void {
    var _loc1_: EffortInfo = null;
    var _loc2_: any[] = null;
    var _loc3_: EffortInfo = null;
    var _loc4_: EffortQualificationInfo = null;
    var _loc5_: number = 0;
    for (_loc1_ of $each(this.allEfforts)) {
      for (_loc4_ of $each(_loc1_.EffortQualificationList)) {
        if (this.progressEfforts.get(_loc4_.CondictionType)) {}
        _loc4_.para2_currentValue = ($as(this.progressEfforts.get(_loc4_.CondictionType), EffortProgressInfo)).Total;
        _loc1_.addEffortQualification(_loc4_);
      }
      this.allEfforts.set(_loc1_.ID, _loc1_);
    }
    _loc2_ = [];
    for (_loc3_ of $each(this.allEfforts)) {
      if (this.testEffortIsComplete(_loc3_)) {
        _loc2_.push(_loc3_);
      }
    }
    _loc2_.sortOn("ID");
    if (this.count != _loc2_.length) {
      _loc5_ = 0;
      while (_loc5_ < _loc2_.length) {
        SocketManager.Instance.out.sendAchievementFinish(_loc2_[_loc5_].ID);
        _loc5_++;
      }
    }
  }

  updateProgress(param1: EffortProgressInfo): void {
    var _loc3_: EffortInfo = null;
    var _loc4_: EffortInfo = null;
    var _loc5_: EffortInfo = null;
    var _loc7_: EffortQualificationInfo = null;
    var _loc2_: any[] = [];
    for (_loc3_ of $each(this.allEfforts)) {
      for (_loc7_ of $each(_loc3_.EffortQualificationList)) {
        if (_loc7_.CondictionType == param1.RecordID) {
          _loc7_.para2_currentValue = param1.Total;
          _loc3_.addEffortQualification(_loc7_);
        }
      }
    }
    for (_loc4_ of $each(this.inCompleteEfforts)) {
      if (this.testEffortIsComplete(_loc4_)) {
        _loc2_.push(_loc4_);
      }
    }
    for (_loc5_ of $each(this.nextEfforts)) {
      if (this.testEffortIsComplete(_loc5_)) {
        _loc2_.push(_loc5_);
      }
    }
    if (_loc2_ && _loc2_[0]) {
      _loc2_.sortOn("ID");
    }
    var _loc6_: number = 0;
    while (_loc6_ < _loc2_.length) {
      SocketManager.Instance.out.sendAchievementFinish(_loc2_[_loc6_].ID);
      _loc6_++;
    }
  }

  testEffortIsComplete(param1: EffortInfo): boolean {
    var _loc2_: EffortQualificationInfo = null;
    for (_loc2_ of $each(param1.EffortQualificationList)) {
      if (_loc2_.para2_currentValue < _loc2_.Condiction_Para2) {
        return false;
      }
    }
    return true;
  }

  splitTitle(param1: string): string {
    var _loc2_: any[] = [];
    _loc2_ = param1.split("/");
    if (_loc2_.length > 1 && _loc2_[1] != "") {
      if (PlayerManager.Instance.Self.Sex) {
        return _loc2_[0];
      }
      return _loc2_[1];
    }
    return _loc2_[0];
  }

  testFunction(param1: number): void {
    param1 |= 0;
  }

  completeToInComplete(param1: number): void {
    param1 |= 0;
    if (this.inCompleteEfforts.get(param1) && this.isTopEffort(this.inCompleteEfforts.get(param1))) {
      this.completeTopEfforts.add(param1, this.inCompleteEfforts.get(param1));
      this.preTopEfforts.add(param1, this.inCompleteEfforts.get(param1));
    }
    if (this.inCompleteEfforts.get(param1)) {
      this.completeEfforts.add(param1, this.inCompleteEfforts.get(param1));
    }
    var _loc2_: any[] = this.getFellNextEffort(param1);
    if (param1 == _loc2_[_loc2_.length - 1].ID && ($as(this.allEfforts.get(param1), EffortInfo)).IsOther) {
      this.preTopEfforts.remove(param1);
    }
    this.inCompleteEfforts.remove(param1);
    this.nextToPre();
  }

  isTopEffort(param1: EffortInfo): boolean {
    return param1.PreAchievementID == "0,";
  }

  nextToPre(): void {
    var _loc1_: EffortInfo = null;
    for (_loc1_ of $each(this.nextEfforts)) {
      if (this.estimateEffortState(_loc1_)) {
        this.preEfforts.add(_loc1_.ID, _loc1_);
        this.nextEfforts.remove(_loc1_.ID);
        this.nexToPreTop(_loc1_);
        if (this.testEffortIsComplete(_loc1_) && this.isTopEffort(_loc1_)) {
          this.completeTopEfforts.add(_loc1_.ID, _loc1_);
        }
        if (this.testEffortIsComplete(_loc1_)) {
          this.completeEfforts.add(_loc1_.ID, _loc1_);
        }
        else {
          this.inCompleteEfforts.add(_loc1_.ID, _loc1_);
        }
      }
    }
    this.setEffortType(this.currentType);
  }

  nexToPreTop(param1: EffortInfo): void {
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    if (!param1.CompleteStateInfo) {
      this.preTopEfforts.add(param1.ID, param1);
      if (param1.PreAchievementID != "0,") {
        _loc2_ = [];
        _loc2_ = param1.PreAchievementID.split(",");
        _loc3_ = 0;
        while (_loc3_ <= _loc2_.length) {
          if (_loc2_[_loc3_] == "") {
            break;
          }
          if (this.preTopEfforts.get(int(_loc2_[_loc3_])) && !this.isTopEffort(this.preTopEfforts.get(int(_loc2_[_loc3_])))) {
            this.preTopEfforts.remove(int(_loc2_[_loc3_]));
          }
          _loc3_++;
        }
      }
    }
  }

  lookUpEffort(param1: number): void {
    param1 |= 0;
    SocketManager.Instance.out.sendLookupEffort(param1);
  }

  __lookUpEffort(param1: CrazyTankSocketEvent): void {
    var _loc4_: EffortInfo = null;
    this.tempPreEfforts = new DictionaryData();
    this.tempPreTopEfforts = new DictionaryData();
    this.tempCompleteEfforts = new DictionaryData();
    this.tempInCompleteEfforts = new DictionaryData();
    this.tempCompleteNextEfforts = new DictionaryData();
    this.tempInCompleteTopEfforts = new DictionaryData();
    this.tempNewlyCompleteEffort = [];
    this.tempCompleteID = [];
    this.tempAchievementPoint = param1.pkg.readInt();
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      if (_loc2_ == 0) {
        break;
      }
      this.tempCompleteID[_loc3_] = param1.pkg.readInt();
      if (this.allEfforts.get(this.tempCompleteID[_loc3_]) && this.isTopEffort(this.allEfforts.get(this.tempCompleteID[_loc3_]))) {
        this.tempInCompleteTopEfforts.add(this.tempCompleteID[_loc3_], this.allEfforts.get(this.tempCompleteID[_loc3_]));
      }
      if (this.allEfforts.get(this.tempCompleteID[_loc3_])) {
        this.tempCompleteEfforts.add(this.tempCompleteID[_loc3_], this.allEfforts.get(this.tempCompleteID[_loc3_]));
      }
      if (_loc3_ < 4) {
        this.tempNewlyCompleteEffort[_loc3_] = this.allEfforts.get(this.tempCompleteID[_loc3_]);
      }
      _loc3_++;
    }
    for (_loc4_ of $each(this.allEfforts)) {
      if (this.estimateTempEffortState(_loc4_)) {
        this.tempPreEfforts.add(_loc4_.ID, _loc4_);
        if (this.isTopEffort(_loc4_) || !this.tempCompleteEfforts.get(_loc4_.ID)) {
          this.tempPreTopEfforts.add(_loc4_.ID, _loc4_);
        }
        if (!this.tempCompleteEfforts.get(_loc4_.ID)) {
          this.tempInCompleteEfforts.add(_loc4_.ID, _loc4_);
        }
      }
    }
    this.setTempEffortType(0);
    this.isSelf = false;
    EffortManager.Instance.switchVisible();
  }

  estimateTempEffortState(param1: EffortInfo): boolean {
    var _loc2_: any[] = [];
    _loc2_ = param1.PreAchievementID.split(",");
    if (_loc2_.length == 2 && _loc2_[0] == "0") {
      return true;
    }
    var _loc3_: number = 0;
    while (_loc3_ <= _loc2_.length) {
      if (_loc2_[_loc3_] == "") {
        break;
      }
      if (this.tempCompleteEfforts.get(int(_loc2_[_loc3_])) == null) {
        return false;
      }
      _loc3_++;
    }
    return true;
  }

  setTempEffortType(param1: number): void {
    param1 |= 0;
    switch (param1) {
      case 0:
        this.splitTempEffort(this.tempPreTopEfforts);
        break;
      case 1:
        this.splitTempEffort(this.tempInCompleteTopEfforts);
        break;
      case 2:
        this.splitTempEffort(this.tempInCompleteEfforts);
    }
    this.dispatchEvent(new EffortEvent(EffortEvent.TYPE_CHANGED));
  }

  splitTempEffort(param1: DictionaryData): void {
    var _loc2_: EffortInfo = null;
    if (!param1) {
      return;
    }
    this.tempIntegrationEfforts = [];
    this.tempRoleEfforts = [];
    this.tempTaskEfforts = [];
    this.tempDuplicateEfforts = [];
    this.tempCombatEfforts = [];
    for (_loc2_ of $each(param1)) {
      if (!_loc2_) {
        continue;
      }
      switch (_loc2_.PlaceID) {
        case 0:
          this.tempIntegrationEfforts.push(_loc2_);
          break;
        case 1:
          this.tempRoleEfforts.push(_loc2_);
          break;
        case 2:
          this.tempTaskEfforts.push(_loc2_);
          break;
        case 3:
          this.tempDuplicateEfforts.push(_loc2_);
          break;
        case 4:
          this.tempCombatEfforts.push(_loc2_);
          break;
      }
    }
  }

  getTempTopEffort(param1: EffortInfo): number {
    if (this.isTopEffort(param1) || !this.tempEffortIsComplete(param1.ID)) {
      return param1.ID;
    }
    var _loc2_: number = 1;
    while (!this.isTopEffort(this.getEffortByID(param1.ID - _loc2_))) {
      _loc2_++;
    }
    return this.getEffortByID(param1.ID - _loc2_).ID;
  }

  getTempCompleteNextEffort(param1: number): any[] {
    param1 |= 0;
    var _loc5_: number = 0;
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    if (this.tempEffortIsComplete(param1)) {
      _loc2_.push(this.tempCompleteEfforts.get(param1));
    }
    var _loc4_: number = 1;
    while (this.tempCompleteEfforts.get(param1 + _loc4_)) {
      _loc3_ = ($as(this.tempCompleteEfforts.get(param1 + _loc4_), EffortInfo)).PreAchievementID.split(",");
      _loc5_ = 0;
      while (_loc5_ < _loc3_.length) {
        if (this.isTopEffort(this.tempCompleteEfforts.get(param1 + _loc4_))) {
          return _loc2_;
        }
        if (param1 + _loc4_ - 1 == int(_loc3_[_loc5_])) {
          _loc2_.push(this.tempCompleteEfforts.get(param1 + _loc4_));
        }
        _loc5_++;
      }
      _loc4_++;
    }
    return _loc2_;
  }

  splitTempHonorEffort(): void {
    var _loc1_: EffortInfo = null;
    var _loc2_: number = 0;
    this.tempHonorEfforts = [];
    this.tempCompleteHonorEfforts = [];
    this.tempInCompleteHonorEfforts = [];
    for (_loc1_ of $each(this.allEfforts)) {
      if (_loc1_.effortRewardArray) {
        _loc2_ = 0;
        while (_loc2_ < _loc1_.effortRewardArray.length) {
          if (($as(_loc1_.effortRewardArray[_loc2_], EffortRewardInfo)).RewardType == 1) {
            this.tempHonorEfforts.push(_loc1_);
            if (EffortManager.Instance.tempEffortIsComplete(_loc1_.ID)) {
              this.tempCompleteHonorEfforts.push(_loc1_);
            }
            else {
              this.tempInCompleteHonorEfforts.push(_loc1_);
            }
          }
          _loc2_++;
        }
      }
    }
  }

  getTempHonorEfforts(): any[] {
    this.splitTempHonorEffort();
    return this.tempHonorEfforts;
  }

  getTempCompleteHonorEfforts(): any[] {
    this.splitTempHonorEffort();
    return this.tempCompleteHonorEfforts;
  }

  getTempInCompleteHonorEfforts(): any[] {
    this.splitTempHonorEffort();
    return this.tempInCompleteHonorEfforts;
  }

  tempEffortIsComplete(param1: number): boolean {
    param1 |= 0;
    return this.tempCompleteEfforts.get(param1);
  }

  getTempIntegrationEffort(): any[] {
    return this.tempIntegrationEfforts;
  }

  getTempRoleEffort(): any[] {
    return this.tempRoleEfforts;
  }

  getTempTaskEffort(): any[] {
    return this.tempTaskEfforts;
  }

  getTempDuplicateEffort(): any[] {
    return this.tempDuplicateEfforts;
  }

  getTempCombatEffort(): any[] {
    return this.tempCombatEfforts;
  }

  getTempNewlyCompleteEffort(): any[] {
    return this.tempNewlyCompleteEffort;
  }

  set isSelf(param1: boolean) {
    this._isSelf = param1;
  }

  get isSelf(): boolean {
    return this._isSelf;
  }

  getTempAchievementPoint(): number {
    return this.tempAchievementPoint;
  }

  getMainFrameVisible(): boolean {
    if (this._view == null) {
      return false;
    }
    if (this._view && this._view.parent == null) {
      return false;
    }
    return true;
  }

  switchVisible(): void {
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.EFFORT);
  }

  __onClose(param1: Event): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
  }

  __onProgress(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
  }

  __onUIModuleComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.EFFORT) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIModuleComplete"));
      if (this.getMainFrameVisible()) {
        this.hide();
      }
      else {
        if (this._view) {
          this.hide();
        }
        this.show();
      }
    }
  }

  show(): void {
    this._view = ComponentFactory.Instance.creatComponentByStylename("effortView.effortMainFrame");
    this._view.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    LayerManager.Instance.addToLayer(this._view, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        this.hide();
    }
  }

  hide(): void {
    this._view.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this._view.dispose();
    this._view = null;
  }

}
$class(EffortManager, "ddt.manager.EffortManager", {
  fields(this: EffortManager) {
    this.allEfforts ??= null;
    this.integrationEfforts ??= null;
    this.roleEfforts ??= null;
    this.taskEfforts ??= null;
    this.duplicateEfforts ??= null;
    this.combatEfforts ??= null;
    this.currentEfforts ??= null;
    this.newlyCompleteEffort ??= null;
    this.preEfforts ??= null;
    this.preTopEfforts ??= null;
    this.nextEfforts ??= null;
    this.completeEfforts ??= null;
    this.completeTopEfforts ??= null;
    this.inCompleteEfforts ??= null;
    this.progressEfforts ??= null;
    this.honorEfforts ??= null;
    this.completeHonorEfforts ??= null;
    this.inCompleteHonorEfforts ??= null;
    this.honorArray ??= null;
    this.tempPreEfforts ??= null;
    this.tempCompleteEfforts ??= null;
    this.tempInCompleteEfforts ??= null;
    this.tempInCompleteTopEfforts ??= null;
    this.tempIntegrationEfforts ??= null;
    this.tempRoleEfforts ??= null;
    this.tempTaskEfforts ??= null;
    this.tempDuplicateEfforts ??= null;
    this.tempCombatEfforts ??= null;
    this.tempNewlyCompleteEffort ??= null;
    this.tempCompleteID ??= null;
    this.tempAchievementPoint ??= 0;
    this.tempPreTopEfforts ??= null;
    this.tempCompleteNextEfforts ??= null;
    this.tempHonorEfforts ??= null;
    this.tempCompleteHonorEfforts ??= null;
    this.tempInCompleteHonorEfforts ??= null;
    this._isSelf ??= false;
    this.currentType ??= 0;
    this.count ??= 0;
    this._view ??= null;
    this._titleEndTimeList ??= null;
  },
  describe: "a:completeList:road7th.data::DictionaryData:readonly;a:fullList:road7th.data::DictionaryData:readonly;a:currentEffortList:Array:readwrite;a:titleEndTimeList:road7th.data::DictionaryData:readonly;a:isSelf:Boolean:readwrite",
});
