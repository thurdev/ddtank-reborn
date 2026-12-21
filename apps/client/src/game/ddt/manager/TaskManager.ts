// Gerado de `ddt/manager/TaskManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init, $m, $statics, int } from "@ddt/flash/as3";
import { QuestInfo } from "../data/quest/QuestInfo";
import { TaskMainFrame } from "../../quest/TaskMainFrame";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BitArray } from "../utils/BitArray";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TryonSystemController } from "../../tryonSystem/TryonSystemController";
import { Event } from "@ddt/flash/events/Event";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { QuestDataInfo } from "../data/quest/QuestDataInfo";
import { QuestCategory } from "../data/quest/QuestCategory";
import { PathManager } from "./PathManager";
import { PlayerManager } from "./PlayerManager";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { UpdatePetFarmGuildeEvent } from "../../petsBag/event/UpdatePetFarmGuildeEvent";
import { TaskEvent } from "../events/TaskEvent";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { NewHandGuideManager } from "../../trainer/controller/NewHandGuideManager";
import { Step } from "../../trainer/data/Step";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CacheSysManager } from "../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../constants/CacheConsts";
import { ShowTipAction } from "../../com/pickgliss/action/ShowTipAction";
import { LevelRewardManager } from "../../trainer/controller/LevelRewardManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MessageTipManager } from "./MessageTipManager";
import { LanguageMgr } from "./LanguageMgr";
import { BagInfo } from "../data/BagInfo";
import { BagEvent } from "../events/BagEvent";
import { PlayerPropertyEvent } from "../events/PlayerPropertyEvent";
import { DesktopManager } from "./DesktopManager";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { ChatManager } from "./ChatManager";
import { ChatEvent } from "../view/chat/ChatEvent";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { RequestVairableCreater } from "../utils/RequestVairableCreater";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { ExitPromptManager } from "../../exitPrompt/ExitPromptManager";
import { MainToolBar } from "../view/MainToolBar";
import type { TextLoader } from "../../com/pickgliss/loader/TextLoader";
import type { QuestCondition } from "../data/quest/QuestCondition";
import type { QuestListAnalyzer } from "../data/analyze/QuestListAnalyzer";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { SelfInfo } from "../data/player/SelfInfo";
import type { InventoryItemInfo } from "../data/goods/InventoryItemInfo";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class TaskManager {
  static readonly GUIDE_QUEST_ID: number = 339;
  static readonly COLLECT_INFO_EMAIL: number = 544;
  static readonly COLLECT_INFO_CELLPHONE: number = 545;
  static readonly achievementQuestNo: number = 1000;
  static itemAwardSelected: number = 0;
  static _selectedQuest: QuestInfo = null;
  static _questListLoader: TextLoader = null;
  static _mainFrame: TaskMainFrame = null;
  static _questDataInited: boolean = false;
  static _instance: TaskManager = null;
  static _isShown: boolean = false;
  static readonly _questListPath: string = "QuestList.xml";
  static _allQuests: Dictionary = null;
  declare static _dispatcher: EventDispatcher;
  static _questLog: BitArray = null;
  declare static _newQuests: any[];
  static _currentCategory: number = 0;
  static currentQuest: QuestInfo = null;
  static _currentNewQuest: QuestInfo = null;
  static _isShowing: boolean = false;
  static mc: MovieClipWrapper = null;
  static _itemListenerArr: any[] = null;
  static _annexListenerArr: any[] = null;
  static _desktopCond: QuestCondition = null;
  static _friendListenerArr: any[] = null;
  static _consortChatConditions: any[] = null;

  constructor() {
    $init(this);
  }

  static set selectedQuest(param1: QuestInfo) {
    TaskManager._selectedQuest = param1;
  }

  static get selectedQuest(): QuestInfo {
    return TaskManager._selectedQuest;
  }

  static get instance(): TaskManager {
    if (TaskManager._instance == null) {
      TaskManager._instance = new TaskManager();
    }
    return TaskManager._instance;
  }

  static get MainFrame(): TaskMainFrame {
    if (!TaskManager._mainFrame) {
      TaskManager._mainFrame = ComponentFactory.Instance.creat("QuestFrame");
    }
    return TaskManager._mainFrame;
  }

  static switchVisible(): void {
    //ExternalInterface.call("console.log", "_isShown", _isShown);
    if (!TaskManager._isShown) {
      TaskManager.MainFrame.open();
      TaskManager._isShown = true;
      return;
    }
    else {
      if (TryonSystemController.Instance.view != null) {
        return;
      }
      TaskManager._mainFrame.dispose();
      TaskManager._mainFrame = null;
      TaskManager._isShown = false;
      TaskManager._dispatcher.dispatchEvent(new Event(TaskMainFrame.TASK_FRAME_HIDE));
      return;
    }
  }

  static get isShow(): boolean {
    return TaskManager._isShown;
  }

  static set isShow(param1: boolean) {
    TaskManager._isShown = param1;
    if (!TaskManager._isShown) {
      TaskManager._mainFrame = null;
    }
  }

  static addEventListener(param1: string, param2: Function): void {
    TaskManager._dispatcher.addEventListener(param1, param2);
  }

  static removeEventListener(param1: string, param2: Function): void {
    TaskManager._dispatcher.removeEventListener(param1, param2);
  }

  static setup(param1: QuestListAnalyzer): void {
    TaskManager.allQuests = param1.list;
    TaskManager._questDataInited = false;
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.QUEST_UPDATE, $m(TaskManager, "__updateAcceptedTask"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.QUEST_FINISH, $m(TaskManager, "__questFinish"));
  }

  static addQuest(param1: QuestInfo): void {
    TaskManager.allQuests.set(param1.Id, param1);
  }

  static loadQuestLog(param1: ByteArray): void {
    param1.position = 0;
    if (TaskManager._questLog == null) {
      TaskManager._questLog = new BitArray();
    }
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      TaskManager._questLog.writeByte(param1.readByte());
      _loc2_++;
    }
  }

  static IsQuestFinish(questId: number): boolean {
    questId |= 0;
    if (!TaskManager._questLog) {
      return false;
    }
    if (questId > TaskManager._questLog.length * 8 || questId < 1) {
      return false;
    }
    questId--;
    var index: number = int(questId / 8);
    var offset: number = questId % 8;
    var result: number = TaskManager._questLog.$get(index) & 1 << offset;
    return result != 0;
  }

  static get allQuests(): Dictionary {
    if (!TaskManager._allQuests) {
      TaskManager._allQuests = new Dictionary();
    }
    return TaskManager._allQuests;
  }

  static set allQuests(param1: Dictionary) {
    TaskManager._allQuests = param1;
  }

  static getQuestByID(param1: number): QuestInfo {
    param1 |= 0;
    if (!TaskManager.allQuests) {
      return null;
    }
    return TaskManager.allQuests.get(param1);
  }

  static getQuestDataByID(param1: number): QuestDataInfo {
    param1 |= 0;
    if (!TaskManager.getQuestByID(param1)) {
      return null;
    }
    return TaskManager.getQuestByID(param1).data;
  }

  static getAvailableQuests(param1: number = -1, param2: boolean = true): QuestCategory {
    param1 |= 0;
    var _loc4_: QuestInfo = null;
    var _loc3_: QuestCategory = new QuestCategory();
    for (_loc4_ of $each(TaskManager.allQuests)) {
      if (param1 > -1) {
        if (param1 == 5) {
          if (_loc4_.Type <= 100) {
            continue;
          }
        }
        else if (param1 != _loc4_.Type) {
          continue;
        }
      }
      if (param1 == 3) {
        if (_loc4_.id >= 2000 && _loc4_.id <= 2018) {
          continue;
        }
      }
      if (param2 && _loc4_.data && !_loc4_.data.isExist) {
        TaskManager.requestQuest(_loc4_);
      }
      else if (TaskManager.isAvailableQuest(_loc4_, true)) {
        if (_loc4_.Id != TaskManager.achievementQuestNo) {
          if (_loc4_.isCompleted) {
            _loc3_.addCompleted(_loc4_);
          }
          else if (_loc4_.data && _loc4_.data.isNew) {
            _loc3_.addNew(_loc4_);
          }
          else {
            _loc3_.addQuest(_loc4_);
          }
        }
      }
    }
    return _loc3_;
  }

  static getQuestCategory(): void {
  }

  static get allAvailableQuests(): any[] {
    return TaskManager.getAvailableQuests(-1, false).list;
  }

  static get allCurrentQuest(): any[] {
    return TaskManager.getAvailableQuests(-1, true).list;
  }

  static get mainQuests(): any[] {
    return TaskManager.getAvailableQuests(0, true).list;
  }

  static get sideQuests(): any[] {
    return TaskManager.getAvailableQuests(1, true).list;
  }

  static get dailyQuests(): any[] {
    return TaskManager.getAvailableQuests(2, true).list;
  }

  static get texpQuests(): any[] {
    return TaskManager.getAvailableQuests(5, true).list;
  }

  static get newQuests(): any[] {
    var _loc2_: QuestInfo = null;
    var _loc1_: any[] = new Array();
    for (_loc2_ of $each(TaskManager.allAvailableQuests)) {
      if (_loc2_.data && _loc2_.data.needInformed && _loc2_.Type != 2) {
        _loc1_.push(_loc2_);
      }
    }
    TaskManager._newQuests = _loc1_;
    return _loc1_;
  }

  static set currentCategory(param1: number) {
    param1 |= 0;
    TaskManager._currentCategory = param1;
  }

  static get currentCategory(): number {
    if (TaskManager.selectedQuest) {
      return TaskManager.selectedQuest.Type;
    }
    return TaskManager._currentCategory;
  }

  static get welcomeQuests(): any[] {
    var _loc2_: QuestInfo = null;
    var _loc1_: any[] = new Array();
    for (_loc2_ of $each(TaskManager.dailyQuests)) {
      if (_loc2_.otherCondition != 1) {
        _loc1_.push(_loc2_);
      }
    }
    return _loc1_.reverse();
  }

  static get welcomeGuildQuests(): any[] {
    var _loc2_: QuestInfo = null;
    var _loc1_: any[] = new Array();
    for (_loc2_ of $each(TaskManager.dailyQuests)) {
      if (_loc2_.otherCondition == 1) {
        _loc1_.push(_loc2_);
      }
    }
    return _loc1_.reverse();
  }

  static getTaskData(param1: number): QuestDataInfo {
    param1 |= 0;
    if (TaskManager.getQuestByID(param1)) {
      return TaskManager.getQuestByID(param1).data;
    }
    return null;
  }

  static isAvailableQuest(param1: QuestInfo, param2: boolean = false): boolean {
    var _loc5_: number = 0;
    var _loc6_: any[] = null;
    var _loc7_: number = 0;
    var _loc8_: QuestInfo = null;
    var _loc3_: any[] = PathManager.DISABLE_TASK_ID;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_.length) {
      if (param1.id == parseInt(_loc3_[_loc4_])) {
        return false;
      }
      _loc4_++;
    }
    if (param1.disabled) {
      return false;
    }
    if (param1.texpTaskIsTimeOut()) {
      return false;
    }
    if (param1.Type <= 100) {
      _loc5_ = PlayerManager.Instance.Self.Grade;
      if (param1.NeedMinLevel > _loc5_ || param1.NeedMaxLevel < _loc5_) {
        return false;
      }
    }
    if (param1.PreQuestID != "0,") {
      _loc6_ = [];
      _loc6_ = param1.PreQuestID.split(",");
      for (_loc7_ of $each(_loc6_)) {
        if (_loc7_ != 0) {
          if (TaskManager.getQuestByID(_loc7_)) {
            _loc8_ = TaskManager.getQuestByID(_loc7_);
            if (!_loc8_) {
              return false;
            }
            if (!TaskManager.isAchieved(_loc8_)) {
              return false;
            }
          }
        }
      }
    }
    if (!(TaskManager.isValidateByDate(param1) && TaskManager.isAvailableByGuild(param1) && TaskManager.isAvailableByMarry(param1))) {
      return false;
    }
    if (param1.Type <= 100 && TaskManager.haveLog(param1)) {
      return false;
    }
    if (!param1.isAvailable) {
      return false;
    }
    if (param1.data == null || !param1.data.isExist && param1.CanRepeat) {
      TaskManager.requestQuest(param1);
      if (param2 && param1.Type != 4) {
        return false;
      }
    }
    return true;
  }

  static isAchieved(param1: QuestInfo): boolean {
    if (param1.isAchieved) {
      return true;
    }
    if (!param1.CanRepeat) {
      if (TaskManager.IsQuestFinish(param1.Id)) {
        return true;
      }
    }
    return false;
  }

  static haveLog(param1: QuestInfo): boolean {
    if (param1.CanRepeat) {
      if (param1.data && param1.data.repeatLeft == 0) {
        return true;
      }
      return false;
    }
    if (TaskManager.IsQuestFinish(param1.Id)) {
      return true;
    }
    return false;
  }

  static isValidateByDate(param1: QuestInfo): boolean {
    if (!param1) {
      return false;
    }
    return !param1.isTimeOut();
  }

  static isAvailableByGuild(param1: QuestInfo): boolean {
    if (!param1) {
      return false;
    }
    return param1.otherCondition != 1 || PlayerManager.Instance.Self.ConsortiaID != 0;
  }

  static isAvailableByMarry(param1: QuestInfo): boolean {
    if (!param1) {
      return false;
    }
    return param1.otherCondition != 2 || PlayerManager.Instance.Self.IsMarried;
  }

  static __updateAcceptedTask(param1: CrazyTankSocketEvent): void {
    var _loc5_: number = 0;
    var _loc6_: QuestInfo = null;
    var _loc7_: QuestDataInfo = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    var _loc11_: number = 0;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = _loc2_.readInt();
      _loc6_ = new QuestInfo();
      if (TaskManager.getQuestByID(_loc5_)) {
        _loc6_ = TaskManager.getQuestByID(_loc5_);
        if (_loc6_.data) {
          _loc7_ = _loc6_.data;
        }
        else {
          _loc7_ = new QuestDataInfo(_loc5_);
          if (_loc6_.required) {
            _loc7_.isNew = true;
          }
        }
        _loc7_.isAchieved = _loc2_.readBoolean();
        _loc8_ = _loc2_.readInt();
        _loc9_ = _loc2_.readInt();
        _loc10_ = _loc2_.readInt();
        _loc11_ = _loc2_.readInt();
        _loc7_.setProgress(_loc8_, _loc9_, _loc10_, _loc11_);
        _loc7_.CompleteDate = _loc2_.readDate();
        _loc7_.repeatLeft = _loc2_.readInt();
        _loc7_.quality = _loc2_.readInt();
        _loc7_.isExist = _loc2_.readBoolean();
        _loc6_.data = _loc7_;
        if (_loc7_.isNew) {
          TaskManager.addNewQuest(_loc6_);
        }
        if (PetBagController.instance().isPetFarmGuildeTask(_loc6_.QuestID)) {
          PetBagController.instance().dispatchEvent(new UpdatePetFarmGuildeEvent(UpdatePetFarmGuildeEvent.FINISH, _loc6_));
        }
        TaskManager._dispatcher.dispatchEvent(new TaskEvent(TaskEvent.CHANGED, _loc6_, _loc7_));
      }
      _loc4_++;
    }
    TaskManager.loadQuestLog(_loc2_.readByteArray());
    TaskManager._questDataInited = true;
    TaskManager.checkHighLight();
  }

  static addNewQuest(param1: QuestInfo): void {
    if (!TaskManager._newQuests) {
      TaskManager._newQuests = new Array();
    }
    if (TaskManager._newQuests.indexOf(param1) == -1 && !TaskManager._isShowing) {
      TaskManager.showGetNewQuest();
    }
    TaskManager._newQuests.push(param1);
  }

  static availableForMainToolBar(): boolean {
    if (StateManager.currentStateType == null || StateManager.currentStateType == StateType.LOGIN) {
      return false;
    }
    return true;
  }

  static clearNewQuest(): void {
    var _loc1_: QuestInfo = null;
    for (_loc1_ of $each(TaskManager.allAvailableQuests)) {}
  }

  static showGetNewQuest(): void {
    if (NewHandGuideManager.Instance.progress < Step.PICK_ONE) {
      return;
    }
    if (TaskManager.mc == null) {
      TaskManager.mc = new MovieClipWrapper(ComponentFactory.Instance.creatCustomObject("core.quest.GetNewQuestMovie"), false, true);
      TaskManager.mc.movie.buttonMode = true;
      TaskManager.mc.movie.addEventListener(MouseEvent.CLICK, $m(TaskManager, "__onclicked"));
      TaskManager.mc.addEventListener(Event.COMPLETE, $m(TaskManager, "__onComplete"));
      if (CacheSysManager.isLock(CacheConsts.ALERT_IN_FIGHT)) {
        CacheSysManager.getInstance().cache(CacheConsts.ALERT_IN_FIGHT, new ShowTipAction(TaskManager.mc.movie));
      }
      else if (!LevelRewardManager.Instance.isShow) {
        LayerManager.Instance.addToLayer(TaskManager.mc.movie, LayerManager.GAME_TOP_LAYER, false, LayerManager.NONE_BLOCKGOUND, false);
        TaskManager.mc.play();
        TaskManager._isShowing = true;
      }
      else {
        WeakGuildManager.Instance.newTask = true;
        TaskManager.mc = null;
      }
    }
  }

  static __onComplete(param1: Event): void {
    TaskManager.mc.movie.removeEventListener(MouseEvent.CLICK, $m(TaskManager, "__onclicked"));
    TaskManager.mc.removeEventListener(Event.COMPLETE, $m(TaskManager, "__onComplete"));
    ObjectUtils.disposeObject(TaskManager.mc);
    TaskManager.mc = null;
    TaskManager._isShowing = false;
  }

  static __onclicked(param1: MouseEvent): void {
    TaskManager.mc.movie.removeEventListener(MouseEvent.CLICK, $m(TaskManager, "__onclicked"));
    if (StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW || StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.TRAINER || StateManager.currentStateType == StateType.GAME_LOADING) {
      return;
    }
    TaskManager.mc.movie.visible = false;
    //false;
    if (!TaskManager._isShown) {
      TaskManager.switchVisible();
    }
  }

  static get currentNewQuest(): QuestInfo {
    return TaskManager._currentNewQuest;
  }

  /*private static function __questFinish(param1:CrazyTankSocketEvent) : void
  {
  var _loc2_:PackageIn = param1.pkg;
  var _loc3_:int = _loc2_.readInt();

  if(_loc3_ == TaskManager.achievementQuestNo)
  {
  return;
  }

  if(_loc3_ == 319)
  {
  TrainStep.send(TrainStep.Step.FIGHT_FIRST);
  }
  if(_loc3_ == 321)
  {
  TrainStep.send(TrainStep.Step.FIGHT_TWO);
  }
  else if(_loc3_ == 537)
  {
  TrainStep.send(TrainStep.Step.WEAPONRY_AND_CLOTHING);
  }
  else if(_loc3_ == 2011)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.PvP"));
  }
  else if(_loc3_ == 2012)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.GUILD"));
  }
  else if(_loc3_ == 2015)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.GUILD.Win"));
  }
  else if(_loc3_ == 2018)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.PVP2v2"));
  }
  else if(_loc3_ == 2006)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.BaseStore.qianghua"));
  }
  else if(_loc3_ == 2007)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.BaseStore.hecheng"));
  }
  else if(_loc3_ == 2010)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.boss.mayi"));
  }
  else if(_loc3_ == 2013)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.bogu.jiandan"));
  }
  else if(_loc3_ == 2014)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.bogu.putong"));
  }
  else if(_loc3_ == 2016)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.bogu.kunnan"));
  }
  else if(_loc3_ == 2017)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.xieshen.kunnan"));
  }
  else if(_loc3_ == 2008)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.ChurchBuyRing"));
  }
  else if(_loc3_ == 2009)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.Consortion"));
  }
  else if(_loc3_ == 2000)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.level.5"));
  }
  else if(_loc3_ == 2001)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.level.6"));
  }
  else if(_loc3_ == 2002)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.level.7"));
  }
  else if(_loc3_ == 2003)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.level.8"));
  }
  else if(_loc3_ == 2004)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.level.9"));
  }
  else if(_loc3_ == 2005)
  {
  OverSeasCommunController.instance().facebookSendToFeed(LanguageMgr.GetTranslation("setFacebookParam.level.10"));
  }
  }*/
  static __questFinish(param1: CrazyTankSocketEvent): void {
    var _loc3_: PackageIn = param1.pkg;
    var _loc2_: number = _loc3_.readInt();
    var _clickDate: number = 0;
    if (_loc2_ == 1000) {
      return;
    }
    if (new Date().time - _clickDate <= 1000) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.TaskManager.questFinish.TooQuickly"));
      return;
    }
    _clickDate = new Date().time;
    TaskManager.onFinishQuest(_loc2_);
  }

  static onFinishQuest(param1: number): void {
    param1 |= 0;
    var _loc2_: QuestInfo = TaskManager.getQuestByID(param1);
    if (_loc2_.isAvailable || _loc2_.NextQuestID) {
      TaskManager.requestCanAcceptTask();
    }
    TaskManager._dispatcher.dispatchEvent(new TaskEvent(TaskEvent.FINISH, _loc2_, _loc2_.data));
  }

  static jumpToQuest(param1: QuestInfo): void {
    TaskManager.selectedQuest = param1;
    TaskManager.MainFrame.jumpToQuest(param1);
  }

  static onBagChanged(): void {
    TaskManager.checkHighLight();
  }

  static onGuildUpdate(): void {
    TaskManager.checkHighLight();
  }

  static onPlayerLevelUp(): void {
    TaskManager.checkHighLight();
  }

  static finshMarriage(): void {
    var _loc1_: QuestInfo = null;
    var _loc2_: QuestDataInfo = null;
    for (var _loc5_ of $each(TaskManager.allQuests)) {
      _loc1_ = _loc5_;
      _loc5_;
      _loc2_ = _loc1_.data;
      if (_loc2_) {
        if (!_loc2_.isAchieved) {
          if (_loc1_.Condition == 21) {
            TaskManager.showTaskHightLight();
          }
        }
      }
    }
    TaskManager.requestCanAcceptTask();
  }

  static get achievementQuest(): QuestInfo {
    return TaskManager.getQuestByID(TaskManager.achievementQuestNo);
  }

  static requestAchievementReward(): void {
    SocketManager.Instance.out.sendQuestFinish(TaskManager.achievementQuestNo, 0);
  }

  static requestCanAcceptTask(): void {
    var _loc2_: any[] = null;
    var _loc3_: QuestInfo = null;
    var _loc1_: any[] = TaskManager.allAvailableQuests;
    if (_loc1_.length != 0) {
      _loc2_ = new Array();
      for (var _loc6_ of $each(_loc1_)) {
        _loc3_ = _loc6_;
        _loc6_;
        if (_loc3_.Type <= 100) {
          if (!(_loc3_.data && _loc3_.data.isExist)) {
            _loc2_.push(_loc3_.QuestID);
            if (TaskManager._questDataInited) {
              _loc3_.required = true;
            }
          }
        }
      }
      TaskManager.socketSendQuestAdd(_loc2_);
    }
  }

  static requestQuest(param1: QuestInfo): void {
    if (StateManager.currentStateType == StateType.LOGIN) {
      return;
    }
    if (param1.Type > 100) {
      return;
    }
    var _loc2_: any[] = new Array();
    _loc2_.push(param1.QuestID);
    if (TaskManager._questDataInited) {
      param1.required = true;
      true;
    }
    TaskManager.socketSendQuestAdd(_loc2_);
  }

  static requestClubTask(): void {
    var _loc2_: QuestInfo = null;
    var _loc1_: any[] = new Array();
    for (var _loc5_ of $each(TaskManager.allAvailableQuests)) {
      _loc2_ = _loc5_;
      _loc5_;
      if (_loc2_.otherCondition == 1) {
        if (TaskManager.isAvailableQuest(_loc2_)) {
          _loc1_.push(_loc2_.QuestID);
        }
      }
    }
    if (_loc1_.length > 0) {
      TaskManager.socketSendQuestAdd(_loc1_);
    }
  }

  static addItemListener(param1: number): void {
    param1 |= 0;
    if (!TaskManager._itemListenerArr) {
      TaskManager._itemListenerArr = new Array();
    }
    TaskManager._itemListenerArr.push(param1);
    var _loc2_: SelfInfo = PlayerManager.Instance.Self;
    _loc2_.getBag(BagInfo.EQUIPBAG).addEventListener(BagEvent.UPDATE, $m(TaskManager, "__onBagUpdate"));
    _loc2_.getBag(BagInfo.PROPBAG).addEventListener(BagEvent.UPDATE, $m(TaskManager, "__onBagUpdate"));
  }

  static __onBagUpdate(param1: BagEvent): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: number = 0;
    for (var _loc6_ of $each(param1.changedSlots)) {
      _loc2_ = _loc6_;
      _loc6_;
      for (var _loc8_ of $each(TaskManager._itemListenerArr)) {
        _loc3_ = int(_loc8_);
        _loc8_;
        if (_loc3_ == _loc2_.TemplateID) {
          TaskManager.checkHighLight();
        }
      }
    }
  }

  static addGradeListener(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(TaskManager, "__onPlayerPropertyChange"));
  }

  static __onPlayerPropertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Grade")) {
      TaskManager.checkHighLight();
    }
  }

  static onMarriaged(): void {
    TaskManager.checkHighLight();
  }

  static addGuildMemberListener(): void {
  }

  static addAnnexListener(param1: QuestCondition): void {
    if (!TaskManager._annexListenerArr) {
      TaskManager._annexListenerArr = new Array();
    }
    TaskManager._annexListenerArr.push(param1);
  }

  static addDesktopListener(param1: QuestCondition): void {
    TaskManager._desktopCond = param1;
    if (DesktopManager.Instance.isDesktop) {
      TaskManager.checkQuest(TaskManager._desktopCond.questID, TaskManager._desktopCond.ConID, 0);
    }
  }

  static onDesktopApp(): void {
    if (TaskManager._desktopCond) {
      TaskManager.checkQuest(TaskManager._desktopCond.questID, TaskManager._desktopCond.ConID, 0);
    }
  }

  static onSendAnnex(param1: any[]): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: QuestCondition = null;
    for (var _loc6_ of $each(param1)) {
      _loc2_ = _loc6_;
      _loc6_;
      for (var _loc8_ of $each(TaskManager._annexListenerArr)) {
        _loc3_ = _loc8_;
        _loc8_;
        if (_loc3_.param2 == _loc2_.TemplateID) {
          if (TaskManager.isAvailableQuest(TaskManager.getQuestByID(_loc3_.questID), true)) {
            TaskManager.checkQuest(_loc3_.questID, _loc3_.ConID, 0);
          }
        }
      }
    }
  }

  static addFriendListener(param1: QuestCondition): void {
    if (!TaskManager._friendListenerArr) {
      TaskManager._friendListenerArr = new Array();
    }
    TaskManager._friendListenerArr.push(param1);
    PlayerManager.Instance.addEventListener(PlayerManager.FRIENDLIST_COMPLETE, $m(TaskManager, "__onFriendListComplete"));
    TaskManager.addEventListener(TaskEvent.CHANGED, $m(TaskManager, "__onQuestChange"));
  }

  static __onQuestChange(param1: TaskEvent): void {
    var _loc2_: QuestCondition = null;
    for (var _loc5_ of $each(TaskManager._friendListenerArr)) {
      _loc2_ = _loc5_;
      _loc5_;
      if (param1.info.Id == _loc2_.questID) {
        TaskManager.checkQuest(_loc2_.questID, _loc2_.ConID, _loc2_.param2 - PlayerManager.Instance.friendList.length);
      }
    }
  }

  static __onFriendListComplete(param1: Event): void {
    var _loc2_: QuestCondition = null;
    PlayerManager.Instance.friendList.addEventListener(DictionaryEvent.ADD, $m(TaskManager, "__onFriendListUpdated"));
    PlayerManager.Instance.friendList.addEventListener(DictionaryEvent.REMOVE, $m(TaskManager, "__onFriendListUpdated"));
    for (var _loc5_ of $each(TaskManager._friendListenerArr)) {
      _loc2_ = _loc5_;
      _loc5_;
      TaskManager.checkQuest(_loc2_.questID, _loc2_.ConID, _loc2_.param2 - PlayerManager.Instance.friendList.length);
    }
  }

  static __onFriendListUpdated(param1: DictionaryEvent): void {
    var _loc2_: QuestCondition = null;
    for (var _loc5_ of $each(TaskManager._friendListenerArr)) {
      _loc2_ = _loc5_;
      _loc5_;
      TaskManager.checkQuest(_loc2_.questID, _loc2_.ConID, _loc2_.param2 - PlayerManager.Instance.friendList.length);
    }
  }

  static hasConsortiaSayTask(): boolean {
    var _loc2_: QuestInfo = null;
    var _loc3_: QuestCondition = null;
    var _loc1_: any[] = TaskManager.getAvailableQuests(-1, true).list;
    for (var _loc6_ of $each(_loc1_)) {
      _loc2_ = _loc6_;
      _loc6_;
      if (!_loc2_.isAchieved) {
        for (var _loc8_ of $each(_loc2_._conditions)) {
          _loc3_ = _loc8_;
          _loc8_;
          if (_loc3_.type == 20 && _loc3_.param == 4) {
            return true;
          }
        }
      }
    }
    return false;
  }

  static addConsortaChatCondition(param1: QuestCondition): void {
    if (TaskManager._consortChatConditions == null) {
      TaskManager._consortChatConditions = [];
    }
    TaskManager._consortChatConditions.push(param1);
    ChatManager.Instance.addEventListener(ChatEvent.SEND_CONSORTIA, $m(TaskManager, "__onConsortiaChat"));
  }

  static __onConsortiaChat(param1: ChatEvent): void {
    var _loc2_: QuestCondition = null;
    if (!TaskManager.hasConsortiaSayTask()) {
      return;
    }
    for (var _loc5_ of $each(TaskManager._consortChatConditions)) {
      _loc2_ = _loc5_;
      _loc5_;
      TaskManager.checkQuest(_loc2_.questID, _loc2_.ConID, 0);
    }
  }

  static sendQuestFinish(param1: number): void {
    param1 >>>= 0;
    SocketManager.Instance.out.sendQuestFinish(param1, TaskManager.itemAwardSelected);
    TaskManager.questFinishHook(param1);
  }

  static questFinishHook(param1: number): void {
    param1 >>>= 0;
    var _loc2_: number = NaN;
    var _loc3_: URLVariables = null;
    var _loc4_: BaseLoader = null;
    switch (param1) {
      case TaskManager.COLLECT_INFO_EMAIL:
        _loc2_ = PlayerManager.Instance.Self.ID;
        _loc3_ = RequestVairableCreater.creatWidthKey(true);
        $dset(_loc3_, "selfid", _loc2_);
        $dset(_loc3_, "url", PathManager.solveLogin());
        $dset(_loc3_, "nickname", PlayerManager.Instance.Self.NickName);
        $dset(_loc3_, "rnd", Math.random());
        _loc4_ = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("SendMailGameUrl.ashx"), BaseLoader.REQUEST_LOADER, _loc3_);
        LoaderManager.Instance.startLoad(_loc4_);
        break;
    }
  }

  static sendQuestData(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    if (!TaskManager.getQuestByID(param1).data) {
      return;
    }
    var _loc3_: number = int(TaskManager.getQuestByID(param1).data.progress[param2]);
    _loc3_--;
    TaskManager.checkQuest(param1, param2, _loc3_);
  }

  static HighLightChecked(param1: QuestInfo): void {
    if (param1.isCompleted) {
      param1.hadChecked = true;
      true;
    }
  }

  static checkQuest(param1: number, param2: number, param3: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    SocketManager.Instance.out.sendQuestCheck(param1, param2, param3);
  }

  static socketSendQuestAdd(param1: any[]): void {
    SocketManager.Instance.out.sendQuestAdd(param1);
  }

  static checkHighLight(): void {
    var _loc2_: QuestInfo = null;
    ExitPromptManager.Instance.changeJSQuestVar();
    var _loc1_: number = 0;
    for (var _loc5_ of $each(TaskManager.allCurrentQuest)) {
      _loc2_ = _loc5_;
      _loc5_;
      if (!_loc2_.isAchieved || _loc2_.CanRepeat) {
        if (_loc2_.isCompleted) {
          if (!_loc2_.hadChecked) {
            _loc1_++;
          }
        }
      }
    }
    if (_loc1_ > 0) {
      TaskManager.showTaskHightLight();
    }
    else {
      MainToolBar.Instance.hideTaskHightLight();
    }
  }

  static showTaskHightLight(): void {
    if (TaskManager.availableForMainToolBar()) {
      if (!TaskManager._isShown) {
        MainToolBar.Instance.showTaskHightLight();
      }
    }
  }

  isAvailable(param1: QuestInfo): boolean {
    if (!param1) {
      return false;
    }
    return TaskManager.isAvailableQuest(param1) && !param1.isCompleted;
  }

}
$class(TaskManager, "ddt.manager.TaskManager");
$statics(TaskManager, ["_dispatcher","_newQuests"], () => {
  TaskManager._dispatcher = new EventDispatcher();
  TaskManager._newQuests = new Array();
});
