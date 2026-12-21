// Gerado de `ddt/loader/StartupResourceLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $is, $m, int, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { QueueLoader } from "../../com/pickgliss/loader/QueueLoader";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { Event } from "@ddt/flash/events/Event";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../manager/PathManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { UIModuleTypes } from "../data/UIModuleTypes";
import { PlayerManager } from "../manager/PlayerManager";
import { MailManager } from "../../email/manager/MailManager";
import { ConsortionModelControl } from "../../consortion/ConsortionModelControl";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../manager/LeavePageManager";
import { StartupEvent } from "../events/StartupEvent";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { ShopManager } from "../manager/ShopManager";
import { ShopItemDisCountAnalyzer } from "../data/analyze/ShopItemDisCountAnalyzer";
import { VoteSubmitAnalyzer } from "../data/analyze/VoteSubmitAnalyzer";
import { VoteManager } from "../manager/VoteManager";
import { VoteInfoAnalyzer } from "../data/analyze/VoteInfoAnalyzer";
import { CalendarManager } from "../../calendar/CalendarManager";
import { BallManager } from "../manager/BallManager";
import { BallInfoAnalyzer } from "../data/analyze/BallInfoAnalyzer";
import { BossBoxManager } from "../manager/BossBoxManager";
import { BoxTempInfoAnalyzer } from "../data/analyze/BoxTempInfoAnalyzer";
import { MapManager } from "../manager/MapManager";
import { DungeonAnalyzer } from "../data/analyze/DungeonAnalyzer";
import { PetSkillManager } from "../manager/PetSkillManager";
import { PetSkillAnalyzer } from "../data/analyze/PetSkillAnalyzer";
import { EffortManager } from "../manager/EffortManager";
import { EffortItemTemplateInfoAnalyzer } from "../data/analyze/EffortItemTemplateInfoAnalyzer";
import { RequestVairableCreater } from "../utils/RequestVairableCreater";
import { FriendListAnalyzer } from "../data/analyze/FriendListAnalyzer";
import { MyAcademyPlayersAnalyze } from "../data/analyze/MyAcademyPlayersAnalyze";
import { ItemManager } from "../manager/ItemManager";
import { GoodCategoryAnalyzer } from "../data/analyze/GoodCategoryAnalyzer";
import { ItemTempleteAnalyzer } from "../data/analyze/ItemTempleteAnalyzer";
import { SuitTempleteAnalyzer } from "../data/analyze/SuitTempleteAnalyzer";
import { EquipSuitTempleteAnalyzer } from "../data/analyze/EquipSuitTempleteAnalyzer";
import { BadgeInfoManager } from "../manager/BadgeInfoManager";
import { BadgeInfoAnalyzer } from "../data/analyze/BadgeInfoAnalyzer";
import { LanguageAnalyzer } from "../data/analyze/LanguageAnalyzer";
import { MovingNotificationManager } from "../../roomList/movingNotification/MovingNotificationManager";
import { MovingNotificationAnalyzer } from "../data/analyze/MovingNotificationAnalyzer";
import { DaylyGiveAnalyzer } from "../data/analyze/DaylyGiveAnalyzer";
import { MapAnalyzer } from "../data/analyze/MapAnalyzer";
import { WeekOpenMapAnalyze } from "../data/analyze/WeekOpenMapAnalyze";
import { TaskManager } from "../manager/TaskManager";
import { QuestListAnalyzer } from "../data/analyze/QuestListAnalyzer";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { RegisterAnalyzer } from "../data/analyze/RegisterAnalyzer";
import { SelectListManager } from "../manager/SelectListManager";
import { LoginSelectListAnalyzer } from "../data/analyze/LoginSelectListAnalyzer";
import { ServerManager } from "../manager/ServerManager";
import { ServerListAnalyzer } from "../data/analyze/ServerListAnalyzer";
import { CardControl } from "../../cardSystem/CardControl";
import { SetsSortRuleAnalyzer } from "../../cardSystem/analyze/SetsSortRuleAnalyzer";
import { UpgradeRuleAnalyzer } from "../../cardSystem/analyze/UpgradeRuleAnalyzer";
import { CardPropIncreaseRuleAnalyzer } from "../../cardSystem/analyze/CardPropIncreaseRuleAnalyzer";
import { SetsPropertiesAnalyzer } from "../../cardSystem/analyze/SetsPropertiesAnalyzer";
import { ShopItemAnalyzer } from "../data/analyze/ShopItemAnalyzer";
import { GoodsAdditioner } from "../data/GoodsAdditioner";
import { GoodsAdditionAnalyer } from "../data/analyze/GoodsAdditionAnalyer";
import { ShopItemSortAnalyzer } from "../data/analyze/ShopItemSortAnalyzer";
import { QuestionInfoMannager } from "../manager/QuestionInfoMannager";
import { QuestionInfoAnalyze } from "../data/analyze/QuestionInfoAnalyze";
import { UserBoxInfoAnalyzer } from "../data/analyze/UserBoxInfoAnalyzer";
import { FilterWordManager } from "../utils/FilterWordManager";
import { FilterWordAnalyzer } from "../data/analyze/FilterWordAnalyzer";
import { ConsortionMemberAnalyer } from "../../consortion/analyze/ConsortionMemberAnalyer";
import { ConsortionListAnalyzer } from "../../consortion/analyze/ConsortionListAnalyzer";
import { FeedbackManager } from "../../feedback/FeedbackManager";
import { LoadFeedbackReplyAnalyzer } from "../../feedback/analyze/LoadFeedbackReplyAnalyzer";
import { Experience } from "../data/Experience";
import { ExpericenceAnalyze } from "../data/analyze/ExpericenceAnalyze";
import { TexpManager } from "../../texpSystem/controller/TexpManager";
import { TexpExpAnalyze } from "../data/analyze/TexpExpAnalyze";
import { WeaponBallManager } from "../manager/WeaponBallManager";
import { WeaponBallInfoAnalyze } from "../data/analyze/WeaponBallInfoAnalyze";
import { VipController } from "../../vip/VipController";
import { VipSettingAnalyzer } from "../data/analyze/VipSettingAnalyzer";
import { DailyLeagueManager } from "../manager/DailyLeagueManager";
import { DailyLeagueAwardAnalyzer } from "../data/analyze/DailyLeagueAwardAnalyzer";
import { DailyLeagueLevelAnalyzer } from "../data/analyze/DailyLeagueLevelAnalyzer";
import { WishBeadManager } from "../../store/forge/wishBead/WishBeadManager";
import { WishInfoAnalyzer } from "../data/analyze/WishInfoAnalyzer";
import { ServerConfigManager } from "../manager/ServerConfigManager";
import { ServerConfigAnalyz } from "../data/analyze/ServerConfigAnalyz";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { DesktopManager } from "../manager/DesktopManager";
import { ContextMenu } from "@ddt/flash/ui/ContextMenu";
import { ContextMenuItem } from "@ddt/flash/ui/ContextMenuItem";
import { ContextMenuEvent } from "@ddt/flash/events/ContextMenuEvent";
import { System } from "@ddt/flash/system/System";
import { PetInfoManager } from "../manager/PetInfoManager";
import { PetInfoAnalyzer } from "../data/analyze/PetInfoAnalyzer";
import { SoundManager } from "../manager/SoundManager";
import { NoviceActivityManager } from "../../noviceactivity/NoviceActivityManager";
import { NoviceActivityAnalyzer } from "../../noviceactivity/NoviceActivityAnalyzer";
import { PetconfigAnalyzer } from "../data/analyze/PetconfigAnalyzer";
import { PetExperience } from "../data/PetExperience";
import { PetExpericenceAnalyze } from "../data/analyze/PetExpericenceAnalyze";
import { PetsAdvancedManager } from "../../petsBag/petsAdvanced/PetsAdvancedManager";
import { PetMoePropertyAnalyzer } from "../data/analyze/PetMoePropertyAnalyzer";
import { ItemStrengthenGoodsInfoManager } from "../../store/view/strength/manager/ItemStrengthenGoodsInfoManager";
import { ItemStrengthenGoodsInfoAnalyzer } from "../../store/view/strength/analyzer/ItemStrengthenGoodsInfoAnalyzer";
import { PetsEvolutionDataAnalyzer } from "../../petsBag/petsAdvanced/PetsEvolutionDataAnalyzer";
import { PetsRisingStarDataAnalyzer } from "../../petsBag/petsAdvanced/PetsRisingStarDataAnalyzer";
import { FarmComposeHouseController } from "../../farm/control/FarmComposeHouseController";
import { FoodComposeListAnalyzer } from "../../farm/analyzer/FoodComposeListAnalyzer";
import { TextLoader } from "../../com/pickgliss/loader/TextLoader";
import { AccumulativeManager } from "../../accumulativeLogin/AccumulativeManager";
import { AccumulativeLoginAnalyer } from "../../accumulativeLogin/AccumulativeLoginAnalyer";
import { NewTitleManager } from "../../newTitle/NewTitleManager";
import { NewTitleDataAnalyz } from "../../newTitle/analyzer/NewTitleDataAnalyz";
import { ActivitySystemItemsDataAnalyzer } from "../data/analyze/ActivitySystemItemsDataAnalyzer";
import { GuildMemberWeekManager } from "../../guildMemberWeek/manager/GuildMemberWeekManager";
import { ChickActivationManager } from "../../chickActivation/ChickActivationManager";
import { AvatarCollectionManager } from "../../AvatarCollection/AvatarCollectionManager";
import { AvatarCollectionUnitDataAnalyzer } from "../../AvatarCollection/data/AvatarCollectionUnitDataAnalyzer";
import { AvatarCollectionItemDataAnalyzer } from "../../AvatarCollection/data/AvatarCollectionItemDataAnalyzer";
import { TotemManager } from "../../totem/TotemManager";
import { TotemDataAnalyz } from "../../totem/data/TotemDataAnalyz";
import { HonorUpManager } from "../../totem/HonorUpManager";
import { HonorUpDataAnalyz } from "../../totem/data/HonorUpDataAnalyz";
import { StoreEquipExperience } from "../../store/data/StoreEquipExperience";
import { StoreEquipExpericenceAnalyze } from "../../store/analyze/StoreEquipExpericenceAnalyze";
import { FineSuitManager } from "../manager/FineSuitManager";
import { FineSuitAnalyze } from "../data/analyze/FineSuitAnalyze";
import type { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import type { RequestLoader } from "../../com/pickgliss/loader/RequestLoader";
import type { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";

export class StartupResourceLoader extends EventDispatcher {
  declare _currentMode: number;
  declare _uimoduleProgress: number;
  declare _progressArr: any[];
  declare _trainerComplete: boolean;
  declare _trainerUIComplete: boolean;
  declare _queueIsComplete: boolean;
  declare _loaderQueue: QueueLoader;
  declare _requestProgress: number;
  declare _rechargeCount: number;

  static readonly NEWBIE: number = 1;
  static readonly NORMAL: number = 2;
  static readonly USER_GUILD_RESOURCE_COMPLETE: string = "userGuildResourceComplete";
  static _instance: StartupResourceLoader = null;

  constructor() {
    super();
    $init(this);
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIMoudleComplete"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIModuleProgress"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onUIModuleLoadError"));
  }

  static get Instance(): StartupResourceLoader {
    if (StartupResourceLoader._instance == null) {
      StartupResourceLoader._instance = new StartupResourceLoader();
    }
    return StartupResourceLoader._instance;
  }

  __onUIModuleLoadError(param1: UIModuleEvent): void {
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), LanguageMgr.GetTranslation("ddt.StartupResourceLoader.Error.LoadModuleError", param1.module), LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm"));
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  get progress(): number {
    if (this._queueIsComplete) {
      return 99;
    }
    var _loc1_: number = this._uimoduleProgress + this._requestProgress + 40;
    return _loc1_ > 99 ? int(int(99)) : int(int(_loc1_));
  }

  start(param1: number): void {
    param1 |= 0;
    this._currentMode = param1;
    this.loadLanguage();
  }

  loadLanguage(): void {
    var _loc1_: QueueLoader = new QueueLoader();
    var _loc2_: BaseLoader = this.creatLanguageLoader();
    _loc1_.addLoader(_loc2_);
    _loc1_.addLoader(this.creatZhanLoader());
    _loc1_.addEventListener(Event.COMPLETE, $m(this, "__onLoadLanguageComplete"));
    _loc1_.start();
  }

  __onLoadLanguageComplete(param1: Event): void {
    var _loc2_: QueueLoader = $as(param1.currentTarget, QueueLoader);
    _loc2_.removeEventListener(Event.COMPLETE, $m(this, "__onLoadLanguageComplete"));
    this.loadExppression();
    this._setStageRightMouse();
  }

  loadExppression(): void {
    var _loc1_: ModuleLoader = LoaderManager.Instance.creatLoader(PathManager.getExpressionPath(), BaseLoader.MODULE_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingExpressionResourcesFailure");
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    _loc1_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onExpressionLoadComplete"));
    LoaderManager.Instance.startLoad(_loc1_);
  }

  __onExpressionLoadComplete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.PROGRESS, $m(this, "__onLoadError"));
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onExpressionLoadComplete"));
    this.loadUIModule();
  }

  __onUIModuleProgress(param1: UIModuleEvent): void {
    var _loc5_: number = 0;
    var _loc7_: string = null;
    var _loc2_: BaseLoader = param1.loader;
    if (param1.module == UIModuleTypes.ROAD_COMPONENT) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.COREI) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.COREII) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.CORE_ICON_AND_TIP) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.CORE_SCALE_BITMAP) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.CHAT) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.PLAYER_TIP) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.LEVEL_ICON) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.ENTHRALL) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.TRAINER) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.TRAINER_UI) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.HALL) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.TOOLBAR) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.QUEST) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.TIMEBOX) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.ACADEMY_COMMON) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (param1.module == UIModuleTypes.DDT_HALLICON) {
      this.setLoaderProgressArr(param1.module, _loc2_.progress);
    }
    if (!this._progressArr) {
      return;
    }
    var _loc4_: number = 0;
    var _loc6_: number = uint(this._progressArr.length);
    _loc5_ = 0;
    while (_loc5_ < _loc6_) {
      _loc7_ = this._progressArr[_loc5_];
      _loc4_ += this._progressArr[_loc7_];
      _loc5_++;
    }
    this._uimoduleProgress = int(_loc4_ / _loc6_ * 35);
  }

  setLoaderProgressArr(param1: string, param2: number = 0): void {
    param2 = +param2;
    if (!this._progressArr) {
      this._progressArr = [];
    }
    if (this._progressArr.indexOf(param1) < 0) {
      this._progressArr.push(param1);
      this._progressArr[param1] = param2;
    }
    else {
      this._progressArr[param1] = param2;
    }
  }

  addUserGuildResource(): void {
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.TRAINER);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.TRAINER_UI);
  }

  finishLoadingProgress(): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onUIMoudleComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onUIModuleProgress"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onUIModuleLoadError"));
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  startLoadRelatedInfo(): void {
    var _loc1_: QueueLoader = new QueueLoader();
    if (PlayerManager.Instance.Self.Grade >= 20) {
      _loc1_.addLoader(this.creatVoteSubmit());
    }
    _loc1_.addLoader(this.creatBallInfoLoader());
    _loc1_.addLoader(this.creatFriendListLoader());
    _loc1_.addLoader(this.creatMyacademyPlayerListLoader());
    _loc1_.addLoader(this.getMyConsortiaData());
    _loc1_.addLoader(this.createCalendarRequest());
    _loc1_.addLoader(MailManager.Instance.getAllEmailLoader());
    _loc1_.addLoader(MailManager.Instance.getSendedEmailLoader());
    _loc1_.addLoader(ConsortionModelControl.Instance.getLevelUpInfo());
    _loc1_.addLoader(this.creatFeedbackInfoLoader());
    _loc1_.addLoader(this.createConsortiaLoader());
    _loc1_.addLoader(this.creatShopDisCountRealTimesLoader());
    _loc1_.start();
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      if (param1.loader.analyzer.message != null) {
        _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
      }
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), _loc2_, LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onSetupSourceLoadComplete(param1: Event): void {
    var _loc2_: QueueLoader = $as(param1.currentTarget, QueueLoader);
    _loc2_.removeEventListener(Event.COMPLETE, $m(this, "__onSetupSourceLoadComplete"));
    _loc2_.removeEventListener(Event.CHANGE, $m(this, "__onSetupSourceLoadChange"));
    _loc2_.dispose();
    _loc2_ = null;
    this._queueIsComplete = true;
    this.dispatchEvent(new StartupEvent(StartupEvent.CORE_SETUP_COMPLETE));
  }

  __onUIMoudleComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.TRAINER || param1.module == UIModuleTypes.TRAINER_UI) {
      if (param1.module == UIModuleTypes.TRAINER) {
        this._trainerComplete = true;
      }
      if (param1.module == UIModuleTypes.TRAINER_UI) {
        this._trainerUIComplete = true;
      }
      if (this._trainerComplete && this._trainerUIComplete) {
        this.dispatchEvent(new Event(StartupResourceLoader.USER_GUILD_RESOURCE_COMPLETE));
      }
    }
    if (param1.module == UIModuleTypes.TIMEBOX) {
      this.dispatchEvent(new StartupEvent(StartupEvent.CORE_LOAD_COMPLETE));
      this._loaderQueue = new QueueLoader();
      this._queueIsComplete = false;
      this._loaderQueue.addEventListener(Event.CHANGE, $m(this, "__onSetupSourceLoadChange"));
      this._loaderQueue.addEventListener(Event.COMPLETE, $m(this, "__onSetupSourceLoadComplete"));
      this.addLoader(this.creatActiveInfoLoader());
      this.addLoader(this.creatItemTempleteLoader());
      this.addLoader(this.creatGoodCategoryLoader());
      this.addLoader(this.creatShopTempleteLoader());
      this.addLoader(this.createCardSetsUpgradeRule());
      this.addLoader(this.createCardPropIncreaseRule());
      this.addLoader(this.createCardSetsSortRule());
      this.addLoader(this.createCardSetsProperties());
      this.addLoader(ConsortionModelControl.Instance.loadSkillInfoList());
      this.addLoader(this.creatServerListLoader());
      this.addLoader(this.creatSelectListLoader());
      this.addLoader(this.creatQuestTempleteLoader());
      this.addLoader(this.creatEffortTempleteLoader());
      this.addLoader(this.creatAllQuestionInfoLoader());
      this.addLoader(this.creatUserBoxInfoLoader());
      this.addLoader(this.creatBoxTempInfoLoader());
      this.addLoader(this.creatDailyInfoLoader());
      this.addLoader(this.creatMovingNotificationLoader());
      this.addLoader(this.creatShopSortLoader());
      this.addLoader(this.creatMapInfoLoader());
      this.addLoader(this.creatDungeonInfoLoader());
      this.addLoader(this.creatOpenMapInfoLoader());
      this.addLoader(this.creatExpericenceAnalyzeLoader());
      this.addLoader(this.creatWeaponBallAnalyzeLoader());
      this.addLoader(this.creatBallInfoLoader());
      this.addLoader(this.creatTexpExpLoader());
      this.addLoader(this.creatBadgeInfoLoader());
      this.addLoader(this.creatDailyLeagueAwardLoader());
      this.addLoader(this.creatDailyLeagueLevelLoader());
      this.addLoader(this.createWishInfoLader());
      this.addLoader(this.creatServerConfigLoader());
      this.addLoader(this.createNoviceAndRechargeLoader());
      this.addLoader(this.creatPetInfoLoader());
      this.addLoader(this.creatPetSkillLoader());
      this.addLoader(this.creatPetConfigLoader());
      this.addLoader(this.creatPetExpericenceAnalyzeLoader());
      this.addLoader(this.createLoadPetMoePropertyLoader());
      this.addLoader(this.createStoreEquipConfigLoader());
      this.addLoader(this.creatItemStrengthenGoodsInfoLoader());
      this.addLoader(this.createPetsEvolutionDataLoader());
      this.addLoader(this.createPetsRisingStarDataLoader());
      if (PathManager.suitEnable) {
        this.addLoader(this.creatSuitTempleteLoader());
        this.addLoader(this.creatEquipSuitTempleteLoader());
      }
      this.addLoader(this.accumulativeLoginLoader());
      this.addLoader(this.createNewTitleDataLoader());
      this.addLoader(this.createActivitySystemItemsLoader());
      this.addLoader(this.createAvatarCollectionUnitDataLoader());
      this.addLoader(this.createAvatarCollectionItemDataLoader());
      this.addLoader(this.createTotemTemplateLoader());
      this.addLoader(this.createHonorUpTemplateLoader());
      this.addLoader(this.createFineSuitInfoLoader());
      this._loaderQueue.start();
    }
  }

  addLoader(param1: BaseLoader): void {
    this._loaderQueue.addLoader(param1);
  }

  __onSetupSourceLoadChange(param1: Event): void {
    this._requestProgress = ($as(param1.currentTarget, QueueLoader)).completeCount;
  }

  creatShopDisCountRealTimesLoader(): BaseLoader {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "rnd", Math.random());
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ShopCheapItemList.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.ShopDisCountRealTimesFailure");
    _loc2_.analyzer = new ShopItemDisCountAnalyzer($m(ShopManager.Instance, "updateRealTimesItemsByDisCount"));
    return _loc2_;
  }

  creatVoteSubmit(): BaseLoader {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "userId", PlayerManager.Instance.Self.ID);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("VoteSubmit.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.vip.loadVip.error");
    _loc2_.analyzer = new VoteSubmitAnalyzer($m(this, "loadVoteXml"));
    return _loc2_;
  }

  loadVoteXml(param1: VoteSubmitAnalyzer): void {
    var _loc2_: BaseLoader = null;
    if (param1.result == VoteSubmitAnalyzer.FILENAME) {
      _loc2_ = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath(VoteSubmitAnalyzer.FILENAME), BaseLoader.TEXT_LOADER);
      _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.view.vote.loadXMLError");
      _loc2_.analyzer = new VoteInfoAnalyzer($m(VoteManager.Instance, "loadCompleted"));
      LoaderManager.Instance.startLoad(_loc2_);
    }
  }

  creatActiveInfoLoader(): BaseLoader {
    return CalendarManager.getInstance().requestActiveEvent();
  }

  creatBallInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("BallList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingBombMetadataFailure");
    _loc1_.analyzer = new BallInfoAnalyzer($m(BallManager, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatBoxTempInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadBoxTemp.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingChestsListFailure");
    _loc1_.analyzer = new BoxTempInfoAnalyzer($m(BossBoxManager.instance, "setupBoxTempInfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatDungeonInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadPVEItems.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingCopyMapsInformationFailure");
    _loc1_.analyzer = new DungeonAnalyzer($m(MapManager, "setupDungeonInfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatPetSkillLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("Petskillinfo.xml"), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadPetSkillFail");
    _loc1_.analyzer = new PetSkillAnalyzer($m(PetSkillManager, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatEffortTempleteLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("AchievementList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingAchievementTemplateFormFailure");
    _loc1_.analyzer = new EffortItemTemplateInfoAnalyzer($m(EffortManager.Instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatFriendListLoader(): BaseLoader {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "id", PlayerManager.Instance.Self.ID);
    $dset(_loc1_, "uname", PlayerManager.Instance.Account.Account);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("IMListLoad.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingBuddyListFailure");
    _loc2_.analyzer = new FriendListAnalyzer($m(PlayerManager.Instance, "setupFriendList"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  creatMyacademyPlayerListLoader(): BaseLoader {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "RelationshipID", PlayerManager.Instance.Self.masterID);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("UserApprenticeshipInfoList.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.data.analyze.MyAcademyPlayersAnalyze");
    _loc2_.analyzer = new MyAcademyPlayersAnalyze($m(PlayerManager.Instance, "setupMyacademyPlayers"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  creatGoodCategoryLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadItemsCategory.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingItemTypeFailure");
    _loc1_.analyzer = new GoodCategoryAnalyzer($m(ItemManager.Instance, "setupGoodsCategory"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatItemTempleteLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("TemplateAllList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingGoodsTemplateFailure");
    _loc1_.analyzer = new ItemTempleteAnalyzer($m(ItemManager.Instance, "setupGoodsTemplates"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatSuitTempleteLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("SuitTemplateInfoList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingGoodsTemplateFailure");
    _loc1_.analyzer = new SuitTempleteAnalyzer($m(ItemManager.Instance, "setupSuitTemplates"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatEquipSuitTempleteLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("SuitPartEquipInfoList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingGoodsTemplateFailure");
    _loc1_.analyzer = new EquipSuitTempleteAnalyzer($m(ItemManager.Instance, "setupEquipSuitTemplates"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatBadgeInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ConsortiaBadgeConfig.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingBadgeInfoFailure");
    _loc1_.analyzer = new BadgeInfoAnalyzer($m(BadgeInfoManager.instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatLanguageLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.getLanguagePath(), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = "Load Language Error!!!";
    _loc1_.analyzer = new LanguageAnalyzer($m(LanguageMgr, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatMovingNotificationLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.getMovingNotificationPath(), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingAnnouncementFailure");
    _loc1_.analyzer = new MovingNotificationAnalyzer($m(MovingNotificationManager.Instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatDailyInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("DailyAwardList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingLoginFailedRewardInformation");
    _loc1_.analyzer = new DaylyGiveAnalyzer($m(CalendarManager.getInstance(), "setDailyInfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatMapInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadMapsItems.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadMapInformationFailure");
    _loc1_.analyzer = new MapAnalyzer($m(MapManager, "setupMapInfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatOpenMapInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("MapServerList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingOpenMapListFailure");
    _loc1_.analyzer = new WeekOpenMapAnalyze($m(MapManager, "setupOpenMapInfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatQuestTempleteLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("QuestList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingTaskListFailure");
    _loc1_.analyzer = new QuestListAnalyzer($m(TaskManager, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatRegisterLoader(): BaseLoader {
    var _loc1_: any = getDefinitionByName("register.RegisterState");
    var _loc2_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc2_, "Sex", _loc1_.SelectedSex);
    $dset(_loc2_, "NickName", _loc1_.Nickname);
    $dset(_loc2_, "Name", PlayerManager.Instance.Account.Account);
    $dset(_loc2_, "Pass", PlayerManager.Instance.Account.Password);
    $dset(_loc2_, "site", "");
    var _loc3_: RequestLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("VisualizeRegister.ashx"), BaseLoader.REQUEST_LOADER, _loc2_);
    _loc3_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.FailedToRegister");
    _loc3_.analyzer = new RegisterAnalyzer(null);
    _loc3_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc3_;
  }

  creatSelectListLoader(): BaseLoader {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "username", PlayerManager.Instance.Account.Account);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoginSelectList.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingRoleListFailure");
    _loc2_.analyzer = new LoginSelectListAnalyzer($m(SelectListManager.Instance, "setup"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  creatServerListLoader(): BaseLoader {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "rnd", Math.random());
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ServerList.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingServerListFailure");
    _loc2_.analyzer = new ServerListAnalyzer($m(ServerManager.Instance, "setup"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  createCardSetsSortRule(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("CardInfoList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.cardSystem.loadfail.setsSortRule");
    _loc1_.analyzer = new SetsSortRuleAnalyzer($m(CardControl.Instance, "initSetsSortRule"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createCardSetsUpgradeRule(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("CardUpdateCondition.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.cardSystem.loadfail.setsUpgradeRule");
    _loc1_.analyzer = new UpgradeRuleAnalyzer($m(CardControl.Instance, "initSetsUpgradeRule"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createCardPropIncreaseRule(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("CardUpdateInfo.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.cardSystem.loadfail.propIncreaseRule");
    _loc1_.analyzer = new CardPropIncreaseRuleAnalyzer($m(CardControl.Instance, "initPropIncreaseRule"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createCardSetsProperties(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("CardBuffList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.cardSystem.loadfail.setsProperties");
    _loc1_.analyzer = new SetsPropertiesAnalyzer($m(CardControl.Instance, "initSetsProperties"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatShopTempleteLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ShopItemList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingStoreItemsFail");
    _loc1_.analyzer = new ShopItemAnalyzer($m(ShopManager.Instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatGoodsAdditionLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ItemStrengthenPlusData.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingGoodsAdditionFail");
    _loc1_.analyzer = new GoodsAdditionAnalyer($m(GoodsAdditioner.Instance, "addGoodsAddition"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatShopSortLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ShopGoodsShowList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.TheClassificationOfGoodsLoadingShopFailure");
    _loc1_.analyzer = new ShopItemSortAnalyzer($m(ShopManager.Instance, "sortShopItems"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatAllQuestionInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadAllQuestions.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingTestFailure");
    _loc1_.analyzer = new QuestionInfoAnalyze($m(QuestionInfoMannager.Instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatUserBoxInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadUserBox.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingChestsInformationFailure");
    _loc1_.analyzer = new UserBoxInfoAnalyzer($m(BossBoxManager.instance, "setupBoxInfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatZhanLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.getZhanPath(), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = "LoadingDirtyCharacterSheetsFailure";
    _loc1_.analyzer = new FilterWordAnalyzer($m(FilterWordManager, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createConsortiaLoader(): BaseLoader {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "id", PlayerManager.Instance.Self.ID);
    $dset(_loc1_, "page", 1);
    $dset(_loc1_, "size", 10000);
    $dset(_loc1_, "order", -1);
    $dset(_loc1_, "consortiaID", PlayerManager.Instance.Self.ConsortiaID);
    $dset(_loc1_, "userID", -1);
    $dset(_loc1_, "state", -1);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ConsortiaUsersList.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingGuildMembersListFailure");
    _loc2_.analyzer = new ConsortionMemberAnalyer($m(ConsortionModelControl.Instance, "memberListComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  createCalendarRequest(): BaseLoader {
    return CalendarManager.getInstance().request();
  }

  getMyConsortiaData(): BaseLoader {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "page", 1);
    $dset(_loc1_, "size", 1);
    $dset(_loc1_, "name", "");
    $dset(_loc1_, "level", -1);
    $dset(_loc1_, "ConsortiaID", PlayerManager.Instance.Self.ConsortiaID);
    $dset(_loc1_, "order", -1);
    $dset(_loc1_, "openApply", -1);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ConsortiaList.ashx"), BaseLoader.COMPRESS_REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.LoadMyconsortiaInfoError");
    _loc2_.analyzer = new ConsortionListAnalyzer($m(ConsortionModelControl.Instance, "selfConsortionComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  creatFeedbackInfoLoader(): BaseLoader {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc1_, "userid", PlayerManager.Instance.Self.ID);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("AdvanceQuestionRead.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingComplainInformationFailure");
    _loc2_.analyzer = new LoadFeedbackReplyAnalyzer($m(FeedbackManager.instance, "setupFeedbackData"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  creatExpericenceAnalyzeLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LevelList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingAchievementTemplateFormFailure");
    _loc1_.analyzer = new ExpericenceAnalyze($m(Experience, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatTexpExpLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ExerciseInfoList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingTexpExpFailure");
    _loc1_.analyzer = new TexpExpAnalyze($m(TexpManager.Instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatWeaponBallAnalyzeLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("BombConfig.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingWeaponBallListFormFailure");
    _loc1_.analyzer = new WeaponBallInfoAnalyze($m(WeaponBallManager, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatVipSettingLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("VipSettingList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingVipSettingFailure");
    _loc1_.analyzer = new VipSettingAnalyzer($m(VipController.instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatDailyLeagueAwardLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("DailyLeagueAward.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingDailyLeagueAwardFailure");
    _loc1_.analyzer = new DailyLeagueAwardAnalyzer($m(DailyLeagueManager.Instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatDailyLeagueLevelLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("DailyLeagueLevel.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingDailyLeagueLevelFailure");
    _loc1_.analyzer = new DailyLeagueLevelAnalyzer($m(DailyLeagueManager.Instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createWishInfoLader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("GoldEquipTemplateLoad.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingDailyLeagueLevelFailure");
    _loc1_.analyzer = new WishInfoAnalyzer($m(WishBeadManager.instance, "getwishInfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatServerConfigLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ServerConfig.xml"), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingDailyLeagueLevelFailure");
    _loc1_.analyzer = new ServerConfigAnalyz($m(ServerConfigManager.instance, "getserverConfigInfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  addRegisterUIModule(): void {
    this.addUIModlue(UIModuleTypes.ROAD_COMPONENT);
    this.addUIModlue(UIModuleTypes.CORE_ICON_AND_TIP);
    this.addUIModlue(UIModuleTypes.CORE_SCALE_BITMAP);
    this.addUIModlue(UIModuleTypes.COREI);
    this.addUIModlue(UIModuleTypes.COREII);
    this.addUIModlue(UIModuleTypes.CHAT);
    this.addUIModlue(UIModuleTypes.PLAYER_TIP);
    this.addUIModlue(UIModuleTypes.LEVEL_ICON);
    this.addUIModlue(UIModuleTypes.ENTHRALL);
    this.addUIModlue(UIModuleTypes.TRAINER);
    this.addUIModlue(UIModuleTypes.TRAINER_UI);
    this.addUIModlue(UIModuleTypes.HALL);
    this.addUIModlue(UIModuleTypes.TOOLBAR);
    this.addUIModlue(UIModuleTypes.QUEST);
    this.addUIModlue(UIModuleTypes.ACADEMY_COMMON);
    this.addUIModlue(UIModuleTypes.DDT_HALLICON);
    this.setLoaderProgressArr(UIModuleTypes.ROAD_COMPONENT);
    this.setLoaderProgressArr(UIModuleTypes.CORE_ICON_AND_TIP);
    this.setLoaderProgressArr(UIModuleTypes.CORE_SCALE_BITMAP);
    this.setLoaderProgressArr(UIModuleTypes.COREI);
    this.setLoaderProgressArr(UIModuleTypes.COREII);
    this.setLoaderProgressArr(UIModuleTypes.CHAT);
    this.setLoaderProgressArr(UIModuleTypes.PLAYER_TIP);
    this.setLoaderProgressArr(UIModuleTypes.LEVEL_ICON);
    this.setLoaderProgressArr(UIModuleTypes.ENTHRALL);
    this.setLoaderProgressArr(UIModuleTypes.TRAINER);
    this.setLoaderProgressArr(UIModuleTypes.TRAINER_UI);
    this.setLoaderProgressArr(UIModuleTypes.HALL);
    this.setLoaderProgressArr(UIModuleTypes.TOOLBAR);
    this.setLoaderProgressArr(UIModuleTypes.QUEST);
    this.setLoaderProgressArr(UIModuleTypes.ACADEMY_COMMON);
    this.setLoaderProgressArr(UIModuleTypes.DDT_HALLICON);
  }

  loadUIModule(): void {
    if (this._currentMode == StartupResourceLoader.NEWBIE) {
      this.addUIModlue(UIModuleTypes.TIMEBOX);
      this.setLoaderProgressArr(UIModuleTypes.TIMEBOX);
    }
    else if (this._currentMode == StartupResourceLoader.NORMAL) {
      this.addUIModlue(UIModuleTypes.ROAD_COMPONENT);
      this.addUIModlue(UIModuleTypes.CORE_ICON_AND_TIP);
      this.addUIModlue(UIModuleTypes.CORE_SCALE_BITMAP);
      this.addUIModlue(UIModuleTypes.COREI);
      this.addUIModlue(UIModuleTypes.COREII);
      this.addUIModlue(UIModuleTypes.CHAT);
      this.addUIModlue(UIModuleTypes.PLAYER_TIP);
      this.addUIModlue(UIModuleTypes.LEVEL_ICON);
      this.addUIModlue(UIModuleTypes.ENTHRALL);
      this.addUIModlue(UIModuleTypes.HALL);
      this.addUIModlue(UIModuleTypes.TOOLBAR);
      this.addUIModlue(UIModuleTypes.QUEST);
      this.addUIModlue(UIModuleTypes.TIMEBOX);
      this.addUIModlue(UIModuleTypes.ACADEMY_COMMON);
      this.addUIModlue(UIModuleTypes.DDTCORESCALEBITMAP);
      this.addUIModlue(UIModuleTypes.DDT_HALLICON);
      this.addUIModlue(UIModuleTypes.WONDERFULACTIVI);
      this.setLoaderProgressArr(UIModuleTypes.ROAD_COMPONENT);
      this.setLoaderProgressArr(UIModuleTypes.CORE_ICON_AND_TIP);
      this.setLoaderProgressArr(UIModuleTypes.CORE_SCALE_BITMAP);
      this.setLoaderProgressArr(UIModuleTypes.COREI);
      this.setLoaderProgressArr(UIModuleTypes.COREII);
      this.setLoaderProgressArr(UIModuleTypes.CHAT);
      this.setLoaderProgressArr(UIModuleTypes.PLAYER_TIP);
      this.setLoaderProgressArr(UIModuleTypes.LEVEL_ICON);
      this.setLoaderProgressArr(UIModuleTypes.ENTHRALL);
      this.setLoaderProgressArr(UIModuleTypes.HALL);
      this.setLoaderProgressArr(UIModuleTypes.TOOLBAR);
      this.setLoaderProgressArr(UIModuleTypes.QUEST);
      this.setLoaderProgressArr(UIModuleTypes.TIMEBOX);
      this.setLoaderProgressArr(UIModuleTypes.ACADEMY_COMMON);
      this.setLoaderProgressArr(UIModuleTypes.DDTCORESCALEBITMAP);
      this.setLoaderProgressArr(UIModuleTypes.DDT_HALLICON);
    }
  }

  addNotStartupNeededResource(): void {
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.BAG);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.CHAT_BALL);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.ROOM_LIST);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.ROOM);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.CHALLENGE_ROOM);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.GAME);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.GAMEII);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.GAMEOVER);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.STORE);
    UIModuleLoader.Instance.addUIModlue(UIModuleTypes.IM);
  }

  addUIModlue(param1: string): void {
    UIModuleLoader.Instance.addUIModlue(param1);
  }

  _setStageRightMouse(): void {
    LayerManager.Instance.getLayerByType(LayerManager.STAGE_BOTTOM_LAYER).contextMenu = this.creatRightMenu();
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      ExternalInterface.addCallback("sendSwfNowUrl", $m(this, "receivedFromJavaScript"));
    }
  }

  creatRightMenu(): ContextMenu {
    var _loc1_: ContextMenu = new ContextMenu();
    _loc1_.hideBuiltInItems();
    var _loc2_: ContextMenuItem = new ContextMenuItem(LanguageMgr.GetTranslation("Crazytank.share"));
    _loc2_.separatorBefore = true;
    _loc1_.customItems.push(_loc2_);
    _loc2_.addEventListener(ContextMenuEvent.MENU_ITEM_SELECT, $m(this, "onQQMSNClick"));
    var _loc3_: ContextMenuItem = new ContextMenuItem(LanguageMgr.GetTranslation("Crazytank.collection"));
    _loc3_.separatorBefore = true;
    _loc1_.customItems.push(_loc3_);
    _loc3_.addEventListener(ContextMenuEvent.MENU_ITEM_SELECT, $m(this, "addFavClick"));
    var _loc4_: ContextMenuItem = new ContextMenuItem(LanguageMgr.GetTranslation("Crazytank.supply"));
    _loc4_.addEventListener(ContextMenuEvent.MENU_ITEM_SELECT, $m(this, "goPayClick"));
    _loc1_.customItems.push(_loc4_);
    _loc1_.builtInItems.zoom = true;
    return _loc1_;
  }

  onQQMSNClick(param1: ContextMenuEvent): void {
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      ExternalInterface.call("getLocationUrl", "");
    }
  }

  receivedFromJavaScript(param1: string): void {
    this._receivedFromJavaScriptII(param1);
  }

  _receivedFromJavaScriptII(param1: string): void {
    System.setClipboard(param1);
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("crazytank.copyOK"), "", "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  addFavClick(param1: ContextMenuEvent): void {
    if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
      ExternalInterface.call("addToFavorite", "");
    }
  }

  creatPetInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("PetTemplateInfo.xml"), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadPetInfoFail");
    _loc1_.analyzer = new PetInfoAnalyzer($m(PetInfoManager, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  goPayClick(param1: ContextMenuEvent): void {
    LeavePageManager.leaveToFillPath();
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = (param1.currentTarget as BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    ObjectUtils.disposeObject(param1.target);
  }

  createNoviceAndRechargeLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("EventRewardItemList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingLeagueAwardFailure");
    _loc1_.analyzer = new NoviceActivityAnalyzer($m(NoviceActivityManager.instance, "setList"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatPetConfigLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("PetConfigInfo.xml"), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadPetConfigFail");
    _loc1_.analyzer = new PetconfigAnalyzer(null);
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatPetExpericenceAnalyzeLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("PetLevelInfo.xml"), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingPetExpirenceTemplateFormFailure");
    _loc1_.analyzer = new PetExpericenceAnalyze($m(PetExperience, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createLoadPetMoePropertyLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadPetMoeProperty.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.rescueRewardFail");
    _loc1_.analyzer = new PetMoePropertyAnalyzer($m(PetsAdvancedManager.Instance, "moePropertyComplete"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatItemStrengthenGoodsInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ItemStrengthenGoodsInfo.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadItemStrengthenGoodsInfoListFail");
    _loc1_.analyzer = new ItemStrengthenGoodsInfoAnalyzer($m(ItemStrengthenGoodsInfoManager, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createPetsEvolutionDataLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadPetFightProperty.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.PetsAdvancedDataFail");
    _loc1_.analyzer = new PetsEvolutionDataAnalyzer($m(PetsAdvancedManager.Instance, "evolutionDataComplete"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createPetsRisingStarDataLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadPetStarExp.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.PetsAdvancedDataFail");
    _loc1_.analyzer = new PetsRisingStarDataAnalyzer($m(PetsAdvancedManager.Instance, "risingStarDataComplete"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  creatFoodComposeLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("FoodComposeList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadFoodComposeListFail");
    _loc1_.analyzer = new FoodComposeListAnalyzer($m(FarmComposeHouseController.instance(), "setupFoodComposeList"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  accumulativeLoginLoader(): BaseLoader {
    ++this._rechargeCount;
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "rnd", TextLoader.TextLoaderKey + this._rechargeCount.toString());
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoginAwardItemTemplate.xml"), BaseLoader.COMPRESS_TEXT_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.accumulativeLoginInfoFail");
    _loc2_.analyzer = new AccumulativeLoginAnalyer($m(AccumulativeManager.instance, "loadTempleteDataComplete"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  createNewTitleDataLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("NewTitleInfo.xml"), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.newTitleDataFail");
    _loc1_.analyzer = new NewTitleDataAnalyz($m(NewTitleManager.instance, "newTitleDataSetup"));
    return _loc1_;
  }

  activitySystemItemsDataHandler(param1: DataAnalyzer): void {
    var _loc2_: ActivitySystemItemsDataAnalyzer = null;
    if ($is(param1, ActivitySystemItemsDataAnalyzer)) {
      _loc2_ = $as(param1, ActivitySystemItemsDataAnalyzer);
      //PyramidManager.instance.templateDataSetup(_loc2_.pyramidSystemDataList);
      GuildMemberWeekManager.instance.templateDataSetup(_loc2_.guildMemberWeekDataList);
      //GrowthPackageManager.instance.templateDataSetup(_loc2_.growthPackageDataList);
      //KingDivisionManager.Instance.templateDataSetup(_loc2_.kingDivisionDataList);
      ChickActivationManager.instance.templateDataSetup(_loc2_.chickActivationDataList);
    }
  }

  createActivitySystemItemsLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ActivitySystemItems.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.activitySystemItemsInfoFail");
    _loc1_.analyzer = new ActivitySystemItemsDataAnalyzer($m(this, "activitySystemItemsDataHandler"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createAvatarCollectionUnitDataLoader(): BaseLoader {
    var loc1: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ClothPropertyTemplateInfo.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    loc1.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.AvatarCollectionUnitDataFail");
    loc1.analyzer = new AvatarCollectionUnitDataAnalyzer($m(AvatarCollectionManager.instance, "unitListDataSetup"));
    loc1.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return loc1;
  }

  createAvatarCollectionItemDataLoader(): BaseLoader {
    var loc1: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ClothGroupTemplateInfo.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    loc1.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.AvatarCollectionItemDataFail");
    loc1.analyzer = new AvatarCollectionItemDataAnalyzer($m(AvatarCollectionManager.instance, "itemListDataSetup"));
    loc1.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return loc1;
  }

  createTotemTemplateLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("TotemInfo.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadTotemInfoFail");
    _loc1_.analyzer = new TotemDataAnalyz($m(TotemManager.instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createHonorUpTemplateLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("TotemHonorTemplate.xml"), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadHonorUpInfoFail");
    _loc1_.analyzer = new HonorUpDataAnalyz($m(HonorUpManager.instance, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createStoreEquipConfigLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LoadStrengthExp.xml"), BaseLoader.TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadStoreEquipExperienceAllFail");
    _loc1_.analyzer = new StoreEquipExpericenceAnalyze($m(StoreEquipExperience, "setup"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc1_;
  }

  createFineSuitInfoLoader(): BaseLoader {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("SetsBuildTemp.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadSuitInfoFail");
    _loc1_.analyzer = new FineSuitAnalyze($m(FineSuitManager.Instance, "setup"));
    return _loc1_;
  }

}
$class(StartupResourceLoader, "ddt.loader.StartupResourceLoader", {
  fields(this: StartupResourceLoader) {
    this._currentMode = 0;
    this._uimoduleProgress ??= 0;
    this._progressArr ??= null;
    this._trainerComplete ??= false;
    this._trainerUIComplete ??= false;
    this._queueIsComplete ??= false;
    this._loaderQueue ??= null;
    this._requestProgress ??= 0;
    this._rechargeCount = 0;
  },
  describe: "v:_queueIsComplete:Boolean;a:progress:int:readonly",
});
