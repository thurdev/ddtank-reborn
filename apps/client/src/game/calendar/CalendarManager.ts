// Gerado de `calendar/CalendarManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, $m, $toXML, XML, int } from "@ddt/flash/as3";
import { CalendarModel } from "./CalendarModel";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Timer } from "@ddt/flash/utils/Timer";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ComponentEvent } from "../com/pickgliss/events/ComponentEvent";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { getTimer } from "@ddt/flash/utils/functions";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { CalendarSignAnalyze } from "../ddt/data/analyze/CalendarSignAnalyze";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { ActiveEventsAnalyzer } from "../ddt/data/analyze/ActiveEventsAnalyzer";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { CrytoUtils } from "../ddt/utils/CrytoUtils";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { CalendarFrame } from "./view/CalendarFrame";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ActiveEventsInfo } from "../activeEvents/data/ActiveEventsInfo";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { DaylyGiveInfo } from "../ddt/data/DaylyGiveInfo";
import type { SignAwardFrame } from "./view/SignAwardFrame";
import type { AccountInfo } from "../ddt/data/AccountInfo";
import type { DailyAwardFrame } from "./view/DailyAwardFrame";
import type { DaylyGiveAnalyzer } from "../ddt/data/analyze/DaylyGiveAnalyzer";

export class CalendarManager {
  declare _localVisible: boolean;
  declare _model: CalendarModel;
  declare _today: Date;
  declare _signCount: number;
  declare _dayLogDic: Dictionary;
  declare _timer: Timer;
  declare _startTime: number;
  declare _localMarkDate: Date;
  declare _frame: CalendarFrame;
  declare _luckyNum: number;
  declare _myLuckyNum: number;
  declare _initialized: boolean;
  declare _responseLuckyNum: boolean;
  declare _signBtn: MovieClip;
  declare _isQQopen: boolean;
  declare _activeID: number;
  declare _reciveActive: ActiveEventsInfo;
  declare _showInfo: ActiveEventsInfo;
  declare _eventActives: any[];
  declare _dailyInfo: any[];
  declare _signAwards: any[];
  declare _signAwardCounts: any[];
  declare _dailyAwardState: boolean;

  static _ins: CalendarManager = null;

  constructor() {
    $init(this);
  }

  static getInstance(): CalendarManager {
    if (CalendarManager._ins == null) {
      CalendarManager._ins = new CalendarManager();
    }
    return CalendarManager._ins;
  }

  initialize(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.USER_LUCKYNUM, $m(this, "__userLuckyNum"));
  }

  requestLuckyNum(): void {
    if (this._responseLuckyNum) {
      SocketManager.Instance.out.sendUserLuckyNum(-1, false);
      this._responseLuckyNum = false;
    }
  }

  __userLuckyNum(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    this._luckyNum = _loc2_.readInt();
    var _loc3_: string = _loc2_.readUTF();
    if (this._model) {
      this._model.luckyNum = this._luckyNum;
      this._model.myLuckyNum = this._myLuckyNum;
    }
    this._responseLuckyNum = true;
  }

  open(): void {
    var _loc1_: Date = null;
    if (this._initialized && !this._localVisible && this._today) {
      this._localVisible = true;
      this._model = new CalendarModel(this._today, this._signCount, this._dayLogDic, this._signAwards, this._signAwardCounts, this._eventActives);
      this._model.luckyNum = this._luckyNum;
      this._model.myLuckyNum = this._myLuckyNum;
      _loc1_ = new Date();
      if (_loc1_.time - this._today.time > CalendarModel.MS_of_Day) {
        SocketManager.Instance.out.sendErrorMsg("打开签到的时候，客户端时间与服务器时间间隔超过一天。by" + PlayerManager.Instance.Self.NickName);
      }
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__loadingClose"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__moduleComplete"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__moduleIOError"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.CALENDAR);
      this.requestLuckyNum();
    }
  }

  showButton(): void {
    this._signBtn = ComponentFactory.Instance.creat("asset.sign.signBtnMc");
    this._signBtn.buttonMode = true;
    PositionUtils.setPos(this._signBtn, "calendarManager.signBtnMcPos");
    this._signBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBtnClick"));
    LayerManager.Instance.addToLayer(this._signBtn, LayerManager.GAME_DYNAMIC_LAYER, false, 0, false);
  }

  __onBtnClick(param1: MouseEvent): void {
    this.open();
  }

  get luckyNum(): number {
    return this._luckyNum;
  }

  __onProgress(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
  }

  qqOpen(param1: number): void {
    param1 |= 0;
    this._isQQopen = true;
    this._activeID = param1;
    if (this._initialized && !this._localVisible) {
      this.open();
    }
    else if (this._frame != null) {
      this._isQQopen = false;
      this._frame.showByQQ(this._activeID);
    }
  }

  _qqOpenComplete(): void {
    this._frame.showByQQ(this._activeID);
  }

  close(): void {
    this._localVisible = false;
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__moduleComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__moduleIOError"));
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingClose"));
    ObjectUtils.disposeObject(this._model);
    this._model = null;
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__mark"));
      this._timer = null;
    }
    if (this._frame) {
      ObjectUtils.disposeObject(this._frame);
      this._frame = null;
    }
  }

  __moduleIOError(param1: UIModuleEvent): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__moduleComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__moduleIOError"));
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingClose"));
    UIModuleSmallLoading.Instance.hide();
    this.close();
  }

  __loadingClose(param1: Event): void {
    this.close();
  }

  __moduleComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.CALENDAR) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__moduleComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__moduleIOError"));
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingClose"));
      UIModuleSmallLoading.Instance.hide();
      if (this._localVisible) {
        this._frame = ComponentFactory.Instance.creatCustomObject("CalendarFrame", [this._model]);
        this._frame.addEventListener(ComponentEvent.DISPOSE, $m(this, "__frameDispose"));
        this._frame.titleText = LanguageMgr.GetTranslation("tank.calendar.title");
        this._frame.setState(CalendarModel.Calendar);
        this.lookActivity(this._model.today);
        LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
        if (this._timer == null) {
          this._timer = new Timer(1000);
          this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__mark"));
          this._timer.start();
        }
      }
      if (this._isQQopen) {
        this._isQQopen = false;
        this._qqOpenComplete();
      }
    }
  }

  __frameDispose(param1: ComponentEvent): void {
    this._localVisible = false;
    param1.currentTarget.removeEventListener(ComponentEvent.DISPOSE, $m(this, "__frameDispose"));
    ObjectUtils.disposeObject(this._model);
    this._model = null;
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__mark"));
      this._timer = null;
    }
  }

  __mark(param1: TimerEvent): void {
    var _loc2_: Date = null;
    if (this._localVisible && this._model) {
      _loc2_ = this._model.today;
      this._localMarkDate.time = _loc2_.time + getTimer() - this._startTime;
      if (this._localMarkDate.fullYear > _loc2_.fullYear || this._localMarkDate.month > _loc2_.month || this._localMarkDate.date > _loc2_.date) {
        this.localToNextDay(this._model, this._localMarkDate);
      }
    }
  }

  closeActivity(): void {
    this.setState(CalendarModel.Calendar);
  }

  setState(param1: number, param2: any = null): void {
    param1 |= 0;
    if (this._frame) {
      this._frame.setState(param1, param2);
    }
  }

  request(): BaseLoader {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "rnd", Math.random());
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("DailyLogList.ashx"), BaseLoader.COMPRESS_REQUEST_LOADER, _loc1_);
    _loc2_.analyzer = new CalendarSignAnalyze($m(this, "calendarSignComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc2_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    LoaderManager.Instance.startLoad(_loc2_);
    return _loc2_;
  }

  requestActiveEvent(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ActiveList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadingActivityInformationFailure");
    _loc1_.analyzer = new ActiveEventsAnalyzer($m(this, "setEventActivity"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc1_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    return _loc1_;
  }

  __complete(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = $as(param1.currentTarget, BaseLoader);
    _loc2_.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = $as(param1.currentTarget, BaseLoader);
    _loc2_.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
  }

  calendarSignComplete(param1: CalendarSignAnalyze): void {
    this._startTime = getTimer();
    this._today = param1.date;
    this._signCount = 0;
    var _loc2_: any[] = param1.dayLog.split(",");
    var _loc3_: number = CalendarModel.getMonthMaxDay(this._today.month, this._today.fullYear);
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      if (_loc4_ < _loc2_.length && _loc2_[_loc4_] == "True") {
        ++this._signCount;
        this._dayLogDic.set(String(_loc4_ + 1), "True");
      }
      else {
        this._dayLogDic.set(String(_loc4_ + 1), "False");
      }
      _loc4_++;
    }
    if (this._model && this._localVisible) {
      this._model.today = this._today;
      this._model.signCount = this._signCount;
      this._model.dayLog = this._dayLogDic;
    }
  }

  localToNextDay(param1: CalendarModel, param2: Date): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (param2.date == 1) {
      _loc3_ = CalendarModel.getMonthMaxDay(param2.month, param2.fullYear);
      _loc4_ = 1;
      while (_loc4_ <= _loc3_) {
        this._model.dayLog.set(String(_loc4_), "False");
        _loc4_++;
      }
      this._model.signCount = 0;
    }
    this._model.today = param2;
  }

  sign(param1: Date): boolean {
    var _loc3_: Date = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc2_: boolean = false;
    if (this._localVisible && this._model) {
      _loc3_ = this._model.today;
      if (param1.fullYear == _loc3_.fullYear && param1.month == _loc3_.month && param1.date == _loc3_.date && !this._model.hasSigned(param1)) {
        SocketManager.Instance.out.sendDailyAward(5);
        this._model.dayLog.set(param1.date.toString(), "True");
        ++this._model.signCount;
        this._signCount = this._model.signCount;
        _loc2_ = true;
        _loc4_ = this._model.awardCounts.length;
        _loc5_ = 0;
        while (_loc5_ < _loc4_) {
          if (this._model.signCount == this._model.awardCounts[_loc5_]) {
            this.receive(this._model.awardCounts[_loc5_], this._model.awards);
            return _loc2_;
          }
          _loc5_++;
        }
      }
    }
    this.lookActivity(param1);
    return _loc2_;
  }

  lookActivity(param1: Date): void {
    if (this._frame && this._model && this.hasSameWeek(this._model.today, param1)) {
      this._frame.activityList.setActivityDate(param1);
    }
  }

  hasSameWeek(param1: Date, param2: Date): boolean {
    if (Math.abs(param2.time - param1.time) >= CalendarModel.MS_of_Day) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.calendar.OutWeek"));
      return false;
    }
    return true;
  }

  getWeekCount(param1: Date): number {
    var _loc2_: Date = new Date();
    _loc2_.setFullYear(param1.fullYear, 1, 1);
    var _loc3_: number = int((param1.time - _loc2_.time) / CalendarModel.MS_of_Day);
    return int(_loc3_ / 7);
  }

  receive(param1: number, param2: any[]): void {
    param1 |= 0;
    var _loc4_: DaylyGiveInfo = null;
    var _loc5_: SignAwardFrame = null;
    SocketManager.Instance.out.sendSignAward(param1);
    var _loc3_: any[] = [];
    for (_loc4_ of $each(param2)) {
      if (_loc4_.AwardDays == param1) {
        _loc3_.push(_loc4_);
      }
    }
    _loc5_ = ComponentFactory.Instance.creatComponentByStylename("SignAwardFrame");
    _loc5_.show(param1, _loc3_);
    LayerManager.Instance.addToLayer(_loc5_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  reciveActivityAward(param1: ActiveEventsInfo, param2: string): BaseLoader {
    this._reciveActive = param1;
    var _loc3_: ByteArray = new ByteArray();
    _loc3_.writeUTFBytes(param2);
    var _loc4_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loc5_: AccountInfo = PlayerManager.Instance.Account;
    $dset(_loc4_, "activeKey", CrytoUtils.rsaEncry4(_loc5_.Key, _loc3_));
    $dset(_loc4_, "activeID", param1.ActiveID);
    var _loc6_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ActivePullDown.ashx"), BaseLoader.REQUEST_LOADER, _loc4_);
    _loc6_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc6_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__activityLoadComplete"), false, 99);
    LoaderManager.Instance.startLoad(_loc6_, true);
    return _loc6_;
  }

  __activityLoadComplete(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = $as(param1.currentTarget, BaseLoader);
    _loc2_.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__activityLoadComplete"));
    var _loc3_: XML = $toXML(param1.loader.content);
    if (String(_loc3_.attribute("value")) == "True") {
      this._reciveActive.isAttend = true;
    }
    if (String(_loc3_.attribute("message")).length > 0) {
      MessageTipManager.getInstance().show(String(_loc3_.attribute("message")));
    }
  }

  isShowLimiAwardButton(): boolean {
    return this._reciveActive && this._reciveActive.IsShow;
  }

  reciveDayAward(): void {
    var _loc1_: DailyAwardFrame = null;
    if (!this._dailyAwardState) {
      AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("tank.calendar.DailyAward", this._model.today.month + 1, this._model.today.date), LanguageMgr.GetTranslation("ok"), "", true, false, false, LayerManager.ALPHA_BLOCKGOUND);
    }
    else {
      _loc1_ = ComponentFactory.Instance.creatComponentByStylename("DailyAwardFrame");
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__dailyFrameResponse"));
      LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    }
  }

  __dailyFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    ObjectUtils.disposeObject(_loc2_);
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this._dailyAwardState = false;
        SocketManager.Instance.out.sendDailyAward(0);
    }
  }

  hasTodaySigned(): boolean {
    return this._dayLogDic && this._today && this._dayLogDic.get(this._today.date.toString()) == "True";
  }

  addEvent(): void {
  }

  removeEvent(): void {
  }

  get isShow(): boolean {
    return this._localVisible;
  }

  checkEventInfo(): boolean {
    var _loc1_: ActiveEventsInfo = null;
    for (_loc1_ of $each(this._eventActives)) {
      if (_loc1_.IsShow == true && !_loc1_.overdue()) {
        this._showInfo = _loc1_;
        return true;
      }
    }
    return false;
  }

  getShowActiveInfo(): ActiveEventsInfo {
    return this._showInfo;
  }

  setEventActivity(param1: ActiveEventsAnalyzer): void {
    this._eventActives = param1.list;
  }

  get eventActives(): any[] {
    return this._eventActives;
  }

  setDailyInfo(param1: DaylyGiveAnalyzer): void {
    this._dailyInfo = param1.list;
    this._signAwards = param1.signAwardList;
    this._signAwardCounts = param1.signAwardCounts;
    this._initialized = true;
  }

  setDailyAwardState(param1: boolean): void {
    this._dailyAwardState = param1;
  }

}
$class(CalendarManager, "calendar.CalendarManager", {
  fields(this: CalendarManager) {
    this._localVisible = false;
    this._model ??= null;
    this._today ??= null;
    this._signCount ??= 0;
    this._dayLogDic ??= null;
    this._timer ??= null;
    this._startTime ??= 0;
    this._localMarkDate ??= null;
    this._frame ??= null;
    this._luckyNum = -1;
    this._myLuckyNum = -1;
    this._initialized = false;
    this._responseLuckyNum = true;
    this._signBtn ??= null;
    this._isQQopen = false;
    this._activeID ??= 0;
    this._reciveActive ??= null;
    this._showInfo ??= null;
    this._eventActives ??= null;
    this._dailyInfo ??= null;
    this._signAwards ??= null;
    this._signAwardCounts ??= null;
    this._dailyAwardState = true;
    this._dayLogDic = new Dictionary();
    this._localMarkDate = new Date();
  },
  describe: "a:luckyNum:int:readonly;a:isShow:Boolean:readonly;a:eventActives:Array:readonly",
});
