// Gerado de `ddt/manager/BossBoxManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { TimeCountDown } from "../view/bossbox/TimeCountDown";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { EquipType } from "../data/EquipType";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { Event } from "@ddt/flash/events/Event";
import { SmallBoxButton } from "../view/bossbox/SmallBoxButton";
import { PlayerManager } from "./PlayerManager";
import { PlayerPropertyEvent } from "../events/PlayerPropertyEvent";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { BossBoxView } from "../view/bossbox/BossBoxView";
import { TimeBoxEvent } from "../view/bossbox/TimeBoxEvent";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { BoxGoodsTempInfo } from "../data/box/BoxGoodsTempInfo";
import type { UserBoxInfoAnalyzer } from "../data/analyze/UserBoxInfoAnalyzer";
import type { BoxTempInfoAnalyzer } from "../data/analyze/BoxTempInfoAnalyzer";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { TimeBoxInfo } from "../data/box/TimeBoxInfo";
import type { GradeBoxInfo } from "../data/box/GradeBoxInfo";
import type { AwardsView } from "../view/bossbox/AwardsView";

export class BossBoxManager extends EventDispatcher {
  declare _time: TimeCountDown;
  declare _delayBox: number;
  declare _startDelayTime: boolean;
  declare _isShowGradeBox: boolean;
  declare _isBoxShowedNow: boolean;
  declare _boxShowArray: any[];
  declare _delaySumTime: number;
  declare _isTimeBoxOver: boolean;
  declare _boxButtonShowType: number;
  declare _currentGrade: number;
  declare _selectedBoxID: string;
  declare timeBoxList: DictionaryData;
  declare gradeBoxList: DictionaryData;
  declare caddyBoxGoodsInfo: BoxGoodsTempInfo[];
  declare boxTemplateID: Dictionary;
  declare inventoryItemList: DictionaryData;
  declare boxTempIDList: DictionaryData;
  declare beadTempInfoList: DictionaryData;
  declare exploitTemplateIDs: Dictionary;
  declare _receieGrade: number;
  declare _needGetBoxTime: number;

  static readonly GradeBox: number = 1;
  static readonly FightLibAwardBox: number = 3;
  static readonly SignAward: number = 4;
  static _instance: BossBoxManager = null;
  static readonly LOADUSERBOXINFO_COMPLETE: string = "loadUserBoxInfo_complete";
  static DataLoaded: boolean = false;

  constructor() {
    super();
    $init(this);
    this.setup();
  }

  static get instance(): BossBoxManager {
    if (BossBoxManager._instance == null) {
      BossBoxManager._instance = new BossBoxManager();
    }
    return BossBoxManager._instance;
  }

  init(): void {
    this._time = new TimeCountDown(1000);
    this._boxShowArray = new Array();
    this.initExploitTemplateIDs();
  }

  initExploitTemplateIDs(): void {
    this.exploitTemplateIDs = new Dictionary();
    this.exploitTemplateIDs.set(EquipType.OFFER_PACK_I, []);
    this.exploitTemplateIDs.set(EquipType.OFFER_PACK_II, []);
    this.exploitTemplateIDs.set(EquipType.OFFER_PACK_III, []);
    this.exploitTemplateIDs.set(EquipType.OFFER_PACK_IV, []);
    this.exploitTemplateIDs.set(EquipType.OFFER_PACK_V, []);
  }

  initEvent(): void {
    this._time.addEventListener(TimeCountDown.COUNTDOWN_COMPLETE, $m(this, "_timeOver"));
    this._time.addEventListener(TimeCountDown.COUNTDOWN_ONE, $m(this, "_timeOne"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GET_TIME_BOX, $m(this, "_getTimeBox"));
  }

  setup(): void {
    this.init();
    this.initEvent();
  }

  setupBoxInfo(param1: UserBoxInfoAnalyzer): void {
    this.timeBoxList = param1.timeBoxList;
    this.gradeBoxList = param1.gradeBoxList;
    this.boxTemplateID = param1.boxTemplateID;
    BossBoxManager.DataLoaded = true;
    this.dispatchEvent(new Event(BossBoxManager.LOADUSERBOXINFO_COMPLETE));
  }

  setupBoxTempInfo(param1: BoxTempInfoAnalyzer): void {
    this.inventoryItemList = param1.inventoryItemList;
    this.boxTempIDList = param1.caddyTempIDList;
    this.beadTempInfoList = param1.beadTempInfoList;
    this.caddyBoxGoodsInfo = param1.caddyBoxGoodsInfo;
  }

  startDelayTime(): void {
    this.resetTime();
  }

  resetTime(): void {
    if (this.timeBoxList == null) {
      return;
    }
    if (this.timeBoxList.get(this._delayBox) && this.startDelayTimeB && this.timeBoxList.get(this._delayBox).Level >= this.currentGrade) {
      this._time.setTimeOnMinute(this.timeBoxList.get(this._delayBox).Condition);
      this.delaySumTime = int(this.timeBoxList.get(this._delayBox).Condition * 60);
      this.boxButtonShowType = SmallBoxButton.showTypeCountDown;
    }
  }

  startGradeChangeEvent(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "_updateGradeII"));
  }

  _updateGradeII(param1: PlayerPropertyEvent): void {
    if (PlayerManager.Instance.Self.Grade > this.currentGrade) {
      if (this.timeBoxList.get(1) && PlayerManager.Instance.Self.Grade > this.timeBoxList.get(1).Level) {
        this.boxButtonShowType = SmallBoxButton.showTypeHide;
      }
    }
  }

  _checkeGradeForBox(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    this.currentGrade = PlayerManager.Instance.Self.Grade;
    return this._findGetedBoxGrade(param1, param2);
  }

  showSignAward(param1: number, param2: any[]): void {
    param1 |= 0;
    this._showBox(BossBoxManager.SignAward, param1, param2);
  }

  showFightLibAwardBox(param1: number, param2: number, param3: any[]): void {
    param1 |= 0; param2 |= 0;
    if (StateManager.currentStateType != StateType.FIGHTING) {
      this.isShowGradeBox = false;
      this._showBox(BossBoxManager.FightLibAwardBox, 1, param3, param1, param2);
    }
    else {
      this.isShowGradeBox = true;
    }
  }

  showBoxOfGrade(): void {
    if (StateManager.currentStateType != StateType.FIGHTING) {
      this.isShowGradeBox = false;
      this.showGradeBox();
    }
    else {
      this.isShowGradeBox = true;
    }
  }

  removeEvent(): void {
    this._time.removeEventListener(TimeCountDown.COUNTDOWN_COMPLETE, $m(this, "_timeOver"));
    this._time.removeEventListener(TimeCountDown.COUNTDOWN_ONE, $m(this, "_timeOne"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GET_TIME_BOX, $m(this, "_getTimeBox"));
  }

  _getTimeBox(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: boolean = _loc2_.readBoolean();
    var _loc4_: number = _loc2_.readInt();
    if (_loc3_) {
      this._isBoxShowedNow = false;
      this._selectedBoxID = null;
      this._findBoxIdByTime_II(_loc4_);
      this.resetTime();
      this._showOtherBox();
    }
  }

  _findBoxIdByTime_II(param1: number): void {
    param1 |= 0;
    var _loc2_: TimeBoxInfo = null;
    var _loc3_: TimeBoxInfo = null;
    for (_loc3_ of $each(this.timeBoxList)) {
      if (_loc3_.Condition > param1) {
        if (_loc2_ == null) {
          _loc2_ = _loc3_;
        }
        if (_loc3_.Condition < _loc2_.Condition) {
          _loc2_ = _loc3_;
        }
      }
    }
    if (_loc2_) {
      this._delayBox = _loc2_.ID;
      this.startDelayTimeB = true;
    }
    else {
      this.startDelayTimeB = false;
      this._isTimeBoxOver = true;
      this.boxButtonShowType = SmallBoxButton.showTypeHide;
    }
  }

  _findGetedBoxByTime(param1: number): void {
    param1 |= 0;
    var _loc2_: TimeBoxInfo = null;
    for (_loc2_ of $each(this.timeBoxList)) {
      if (param1 == _loc2_.Condition) {
        this._delayBox = _loc2_.ID;
        if (this.timeBoxList.get(this._delayBox)) {
          this.startDelayTimeB = true;
        }
        else {
          this.startDelayTimeB = false;
        }
        return;
      }
    }
  }

  _findGetedBoxGrade(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    var _loc4_: GradeBoxInfo = null;
    var _loc3_: boolean = false;
    for (_loc4_ of $each(this.gradeBoxList)) {
      if (PlayerManager.Instance.Self.Sex) {
        if (_loc4_.Level > param1 && _loc4_.Level <= param2 && _loc4_.Condition) {
          if (this._boxShowArray.indexOf(_loc4_.ID + ",grade") == -1) {
            this._boxShowArray.push(_loc4_.ID + ",grade");
          }
          _loc3_ = true;
        }
      }
      else if (_loc4_.Level > param1 && _loc4_.Level <= param2 && !_loc4_.Condition) {
        if (this._boxShowArray.indexOf(_loc4_.ID + ",grade") == -1) {
          this._boxShowArray.push(_loc4_.ID + ",grade");
        }
        _loc3_ = true;
      }
    }
    return _loc3_;
  }

  _showOtherBox(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._boxShowArray.length) {
      if (String(this._boxShowArray[_loc1_]).indexOf("grade") > 0) {
        this.showGradeBox();
        return;
      }
      _loc1_++;
    }
  }

  _timeOver(param1: Event): void {
    if (this.timeBoxList.get(this._delayBox)) {
      this._boxShowArray.push(this._delayBox + ",time");
      this.boxButtonShowType = SmallBoxButton.showTypeOpenbox;
      SocketManager.Instance.out.sendGetTimeBox(0, this.timeBoxList.get(this._delayBox).Condition);
    }
  }

  _timeOne(param1: Event): void {
    --this.delaySumTime;
  }

  _getShowBoxID(param1: string): number {
    var _loc3_: number = 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._boxShowArray.length) {
      if (String(this._boxShowArray[_loc2_]).indexOf(param1) > 0) {
        _loc3_ = int(String(this._boxShowArray[_loc2_]).split(",")[0]);
        this._selectedBoxID = this._boxShowArray.splice(_loc2_, 1)[0];
        return _loc3_;
      }
      _loc2_++;
    }
    return 0;
  }

  showTimeBox(): void {
    var _loc1_: number = 0;
    var _loc2_: AwardsView = null;
    if (!this._isBoxShowedNow) {
      _loc1_ = this._getShowBoxID("time");
      if (_loc1_ != 0) {
        this._showBox(0, _loc1_, this.inventoryItemList.get(this.timeBoxList.get(_loc1_).TemplateID));
      }
      else {
        _loc2_ = ComponentFactory.Instance.creat("bossbox.AwardsViewAsset");
        _loc2_.boxType = 0;
        _loc2_.goodsList = this.inventoryItemList.get(this.timeBoxList.get(this._delayBox).TemplateID);
        _loc2_.setCheck();
        LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
      }
    }
  }

  showGradeBox(): void {
  }

  _showBox(param1: number, param2: number, param3: any[], param4: number = -1, param5: number = -1): void {
    param1 |= 0; param2 |= 0; param4 |= 0; param5 |= 0;
    this._isBoxShowedNow = true;
    LayerManager.Instance.addToLayer(new BossBoxView(param1, param2, param3, param4, param5), LayerManager.GAME_DYNAMIC_LAYER);
  }

  showOtherGradeBox(): void {
    this._isBoxShowedNow = false;
    this._showOtherBox();
  }

  isShowBoxButton(): boolean {
    if (this.timeBoxList == null || PlayerManager.Instance.Self.Grade < 8) {
      return false;
    }
    if (PlayerManager.Instance.Self.Grade > this.timeBoxList.get(1).Level || this._isTimeBoxOver) {
      return false;
    }
    return true;
  }

  deleteBoxButton(): void {
    this.stopShowTimeBox(this._delayBox);
  }

  stopShowTimeBox(param1: number): void {
    param1 |= 0;
    if (this._isBoxShowedNow && this._selectedBoxID != null) {
      this._boxShowArray.push(this._selectedBoxID);
    }
    this._isBoxShowedNow = false;
  }

  set receieGrade(param1: number) {
    param1 |= 0;
    this._receieGrade = param1;
    if (this._findGetedBoxGrade(this._receieGrade, PlayerManager.Instance.Self.Grade)) {
      this.isShowGradeBox = true;
    }
  }

  set needGetBoxTime(param1: number) {
    param1 |= 0;
    this._needGetBoxTime = param1;
    if (this._needGetBoxTime > 0) {
      this._findGetedBoxByTime(this._needGetBoxTime);
      if (this.startDelayTimeB) {
        this.startDelayTimeB = false;
        if (this._boxShowArray.indexOf(this._delayBox + ",time") == -1) {
          this._boxShowArray.push(this._delayBox + ",time");
        }
        this.boxButtonShowType = SmallBoxButton.showTypeOpenbox;
      }
    }
  }

  set receiebox(param1: number) {
    param1 |= 0;
    this._findBoxIdByTime_II(param1);
  }

  set isShowGradeBox(param1: boolean) {
    this._isShowGradeBox = param1;
  }

  get isShowGradeBox(): boolean {
    return this._isShowGradeBox;
  }

  set currentGrade(param1: number) {
    param1 |= 0;
    var _loc2_: TimeBoxInfo = null;
    this._currentGrade = param1;
    for (_loc2_ of $each(this.timeBoxList)) {
      if (this._currentGrade > _loc2_.Level) {
        this.startDelayTimeB = false;
        this._isTimeBoxOver = true;
        this.boxButtonShowType = SmallBoxButton.showTypeHide;
        break;
      }
    }
  }

  get currentGrade(): number {
    return this._currentGrade;
  }

  set boxButtonShowType(param1: number) {
    param1 |= 0;
    this._boxButtonShowType = param1;
    var _loc2_: TimeBoxEvent = new TimeBoxEvent(TimeBoxEvent.UPDATESMALLBOXBUTTONSTATE);
    _loc2_.boxButtonShowType = this._boxButtonShowType;
    this.dispatchEvent(_loc2_);
  }

  get boxButtonShowType(): number {
    return this._boxButtonShowType;
  }

  set delaySumTime(param1: number) {
    param1 |= 0;
    this._delaySumTime = param1;
    var _loc2_: TimeBoxEvent = new TimeBoxEvent(TimeBoxEvent.UPDATETIMECOUNT);
    _loc2_.delaySumTime = this._delaySumTime;
    this.dispatchEvent(_loc2_);
  }

  get delaySumTime(): number {
    return this._delaySumTime;
  }

  set startDelayTimeB(param1: boolean) {
    this._startDelayTime = param1;
  }

  get startDelayTimeB(): boolean {
    return this._startDelayTime;
  }

}
$class(BossBoxManager, "ddt.manager.BossBoxManager", {
  fields(this: BossBoxManager) {
    this._time ??= null;
    this._delayBox = 1;
    this._startDelayTime = true;
    this._isShowGradeBox ??= false;
    this._isBoxShowedNow = false;
    this._boxShowArray ??= null;
    this._delaySumTime = 0;
    this._isTimeBoxOver = false;
    this._boxButtonShowType = 1;
    this._currentGrade ??= 0;
    this._selectedBoxID = null;
    this.timeBoxList ??= null;
    this.gradeBoxList ??= null;
    this.caddyBoxGoodsInfo ??= null;
    this.boxTemplateID ??= null;
    this.inventoryItemList ??= null;
    this.boxTempIDList ??= null;
    this.beadTempInfoList ??= null;
    this.exploitTemplateIDs ??= null;
    this._receieGrade ??= 0;
    this._needGetBoxTime ??= 0;
  },
  describe: "v:timeBoxList:road7th.data::DictionaryData;v:gradeBoxList:road7th.data::DictionaryData;v:caddyBoxGoodsInfo:__AS3__.vec::Vector.<ddt.data.box::BoxGoodsTempInfo>;v:boxTemplateID:flash.utils::Dictionary;v:inventoryItemList:road7th.data::DictionaryData;v:boxTempIDList:road7th.data::DictionaryData;v:beadTempInfoList:road7th.data::DictionaryData;v:exploitTemplateIDs:flash.utils::Dictionary;v:_receieGrade:int;v:_needGetBoxTime:int;a:receieGrade:int:writeonly;a:needGetBoxTime:int:writeonly;a:receiebox:int:writeonly;a:isShowGradeBox:Boolean:readwrite;a:currentGrade:int:readwrite;a:boxButtonShowType:int:readwrite;a:delaySumTime:int:readwrite;a:startDelayTimeB:Boolean:readwrite",
});
