// Gerado de `hall/HallStateView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { SmallBoxButton } from "../ddt/view/bossbox/SmallBoxButton";
import { LimitAwardButton } from "../LimitAward/LimitAwardButton";
import { MovieClipWrapper } from "../road7th/utils/MovieClipWrapper";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { HallRightIconView } from "../hallIcon/view/HallRightIconView";
import { WeakGuildManager } from "../trainer/controller/WeakGuildManager";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { PathManager } from "../ddt/manager/PathManager";
import { LabyrinthManager } from "../labyrinth/LabyrinthManager";
import { PetBagController } from "../petsBag/controller/PetBagController";
import { UpdatePetFarmGuildeEvent } from "../petsBag/event/UpdatePetFarmGuildeEvent";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { ChatManager } from "../ddt/manager/ChatManager";
import { StateType } from "../ddt/states/StateType";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { KeyboardShortcutsManager } from "../ddt/manager/KeyboardShortcutsManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { TaskManager } from "../ddt/manager/TaskManager";
import { DailyButtunBar } from "../ddt/view/DailyButtunBar";
import { TimesManager } from "../times/TimesManager";
import { CalendarManager } from "../calendar/CalendarManager";
import { StartupResourceLoader } from "../ddt/loader/StartupResourceLoader";
import { NewHandGuideManager } from "../trainer/controller/NewHandGuideManager";
import { Step } from "../trainer/data/Step";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { CacheSysManager } from "../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../ddt/constants/CacheConsts";
import { StrengthDataManager } from "../store/StrengthDataManager";
import { IMController } from "../im/IMController";
import { SharedManager } from "../ddt/manager/SharedManager";
import { DivorcePromptFrame } from "../church/view/weddingRoomList/DivorcePromptFrame";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { TaskMainFrame } from "../quest/TaskMainFrame";
import { FriendBirthdayManager } from "../socialContact/friendBirthday/FriendBirthdayManager";
import { EdictumManager } from "../ddt/manager/EdictumManager";
import { FirstRechargeManager } from "../firstRecharge/FirstRechargeManager";
import { HallIconManager } from "../hallIcon/HallIconManager";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { GuildMemberWeekManager } from "../guildMemberWeek/manager/GuildMemberWeekManager";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { WorldBossManager } from "../worldboss/WorldBossManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { StateManager } from "../ddt/manager/StateManager";
import { HallIconType } from "../hallIcon/HallIconType";
import { LittleGameManager } from "../littleGame/LittleGameManager";
import { LittleGameEvent } from "../littleGame/events/LittleGameEvent";
import { LeagueManager } from "../league/manager/LeagueManager";
import { ChickActivationManager } from "../chickActivation/ChickActivationManager";
import { LeftGunRouletteManager } from "../roulette/LeftGunRouletteManager";
import { AccumulativeManager } from "../accumulativeLogin/AccumulativeManager";
import { NoviceActivityManager } from "../noviceactivity/NoviceActivityManager";
import { RouletteFrameEvent } from "../roulette/RouletteFrameEvent";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { BossBoxManager } from "../ddt/manager/BossBoxManager";
import { AwardsView } from "../ddt/view/bossbox/AwardsView";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { TimeManager } from "../ddt/manager/TimeManager";
import { ShopRechargeEquipServer } from "../shop/view/ShopRechargeEquipServer";
import { FunctionAction } from "../com/pickgliss/action/FunctionAction";
import { ShopRechargeEquipAlert } from "../shop/view/ShopRechargeEquipAlert";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { AcademyManager } from "../ddt/manager/AcademyManager";
import { VoteManager } from "../ddt/manager/VoteManager";
import { VipController } from "../vip/VipController";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { BagStore } from "../ddt/bagStore/BagStore";
import { ComponentSetting } from "../com/pickgliss/ui/ComponentSetting";
import { RoomManager } from "../room/RoomManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { LoaderSavingManager } from "../com/pickgliss/loader/LoaderSavingManager";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import { NewHandContainer } from "../trainer/view/NewHandContainer";
import { ArrowType } from "../trainer/data/ArrowType";
import { StageCurtain } from "../game/view/stage/StageCurtain";
import { ShowTipManager } from "../com/pickgliss/ui/ShowTipManager";
import { FarmModelController } from "../farm/FarmModelController";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ChatView } from "../ddt/view/chat/ChatView";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { ServerDropList } from "../serverlist/view/ServerDropList";
import type { AwardsViewII } from "../ddt/view/bossbox/AwardsViewII";
import type { WelcomeView } from "../trainer/view/WelcomeView";
import type { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../com/pickgliss/ui/controls/TextButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { NovicePlatinumCard } from "../ddt/view/NovicePlatinumCard";
import type { DictionaryData } from "../road7th/data/DictionaryData";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { SaveFileWidow } from "./SaveFileWidow";
import type { Point } from "@ddt/flash/geom/Point";

export class HallStateView extends BaseStateView {
  declare _hallMainView: MovieClip;
  declare _chatView: ChatView;
  declare _boxButton: SmallBoxButton;
  declare _limitAwardButton: LimitAwardButton;
  declare _eventActives: any[];
  declare _isIMController: boolean;
  declare isShow: boolean;
  declare _renewal: BaseAlerFrame;
  declare _isAddFrameComplete: boolean;
  declare list: ServerDropList;
  declare btnArray: any[];
  declare txtArray: any[];
  declare _shine: MovieClipWrapper[];
  declare awards: AwardsViewII;
  declare VIP_LEVEL1: string;
  declare VIP_LEVEL2: string;
  declare VIP_LEVEL3: string;
  declare VIP_LEVEL4: string;
  declare VIP_LEVEL5: string;
  declare VIP_LEVEL6: string;
  declare VIP_LEVEL7: string;
  declare VIP_LEVEL8: string;
  declare VIP_LEVEL9: string;
  declare _vipChestsArr: any[];
  declare _trainerWelcomeView: WelcomeView;
  declare _battleFrame: Frame;
  declare _battlePanel: ScrollPanel;
  declare _battleImg: Bitmap;
  declare _stockIcon: Bitmap;
  declare _battleBtn: TextButton;
  declare _isFirst: boolean;
  declare _farmIcon: MovieClip;
  declare _WBIcon: DisplayObject;
  declare _hallRightIconView: HallRightIconView;

  static readonly VIP_LEFT_DAY_TO_COMFIRM: number = 3;
  static readonly VIP_LEFT_DAY_FIRST_PROMPT: number = 7;
  static SoundLoaded: boolean = false;

  constructor() {
    super();
    try {
      WeakGuildManager.Instance.timeStatistics(0, getDefinitionByName("DDT_Loading").time);
      if (PathManager.isStatistics) {
        WeakGuildManager.Instance.statistics(3, getDefinitionByName("DDT_Loading").time);
      }
    } catch (e: any) {
    }
    this.initEvent();
  }

  initEvent(): void {
    LabyrinthManager.Instance.addEventListener(LabyrinthManager.LABYRINTH_CHAT, $m(this, "__labyrinthChat"));
    PetBagController.instance().addEventListener(UpdatePetFarmGuildeEvent.FINISH, $m(this, "__updatePetFarmGuilde"));
  }

  __updatePetFarmGuilde(param1: UpdatePetFarmGuildeEvent): void {
    PetBagController.instance().finishTask();
  }

  __labyrinthChat(param1: Event): void {
    LayerManager.Instance.addToLayer(ChatManager.Instance.view, LayerManager.GAME_DYNAMIC_LAYER);
  }

  getType(): string {
    return StateType.MAIN;
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    var _loc3_: BaseLoader = null;
    var _loc4_: NovicePlatinumCard = null;
    KeyboardShortcutsManager.Instance.cancelForbidden();
    super.enter(param1, param2);
    SoundManager.instance.playMusic("062", true, false);
    KeyboardShortcutsManager.Instance.setup();
    SocketManager.Instance.out.sendSceneLogin(1);
    if (!this._hallMainView) {
      this._hallMainView = ComponentFactory.Instance.creat("asset.hall.hallMainViewAsset");
    }
    this._hallMainView.gotoAndStop(13);
    this.addChild(this._hallMainView);
    MainToolBar.Instance.show();
    if (!this._isAddFrameComplete) {
      TaskManager.checkHighLight();
    }
    MainToolBar.Instance.enabled = true;
    DailyButtunBar.Insance.show();
    ChatManager.Instance.state = ChatManager.CHAT_HALL_STATE;
    ChatManager.Instance.view.visible = true;
    ChatManager.Instance.chatDisabled = false;
    this.addChild(ChatManager.Instance.view);
    if (PathManager.solveWeeklyEnable()) {
      TimesManager.Instance.showButton();
    }
    //if(PlayerManager.Instance.Self.Grade >= 8 && PlayerManager.Instance.Self.Grade <= 28)
    //{
    //   InviteFriendsManager.Instance.showButton();
    //}
    CalendarManager.getInstance().showButton();
    this._hallMainView.svrname_txt.text = "";
    if (this.list == null) {
      this.list = ComponentFactory.Instance.creat("serverlist.hall.ServerDropList");
    }
    else {
      this.list.refresh();
    }
    this.addChild(this.list);
    this.initBuild();
    this.setOptionalModule(this._hallMainView["spa_no_mc"], 10, !PathManager.solveSPAEnable());
    StartupResourceLoader.Instance.finishLoadingProgress();
    if (NewHandGuideManager.Instance.progress < Step.POP_EXPLAIN_ONE && WeakGuildManager.Instance.switchUserGuide) {
      StartupResourceLoader.Instance.addNotStartupNeededResource();
    }
    else {
      StartupResourceLoader.Instance.addNotStartupNeededResource();
      if (!HallStateView.SoundLoaded) {
        _loc3_ = LoaderManager.Instance.creatLoader(PathManager.solveSoundSwf(), BaseLoader.MODULE_LOADER);
        _loc3_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onAudioLoadComplete"));
        LoaderManager.Instance.startLoad(_loc3_);
      }
    }
    this.loadUserGuide();
    CacheSysManager.unlock(CacheConsts.ALERT_IN_MARRY);
    this.checkShowVote();
    this.checkShowVIPAward();
    CacheSysManager.unlock(CacheConsts.ALERT_IN_FIGHT);
    CacheSysManager.getInstance().singleRelease(CacheConsts.ALERT_IN_FIGHT);
    this.checkShowVipAlert_New();
    this.checkShowLimiAward();
    this.checkShowStoreFromShop();
    StrengthDataManager.instance.setup();
    if (!this._isIMController && PathManager.CommunityExist()) {
      this._isIMController = true;
      IMController.Instance.createConsortiaLoader();
    }
    if (SharedManager.Instance.divorceBoolean) {
      DivorcePromptFrame.Instance.show();
    }
    if (PlayerManager.Instance.Self.baiduEnterCode == "true") {
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("core.NovicePlatinumCard");
      _loc4_.setup();
    }
    TaskManager.MainFrame.addEventListener(TaskMainFrame.TASK_FRAME_HIDE, $m(this, "__taskFrameHide"));
    this.loadWeakGuild();
    if (!this._isAddFrameComplete) {
      this.addFrame();
    }
    CacheSysManager.getInstance().singleRelease(CacheConsts.ALERT_IN_HALL);
    FriendBirthdayManager.Instance.findFriendBirthday();
    EdictumManager.Instance.showEdictum();
    if (FirstRechargeManager.instance.isGetAward == false) {
      FirstRechargeManager.instance.addIcon();
    }
    this._eventActives = CalendarManager.getInstance().eventActives;
    HallIconManager.instance.checkDefaultIconShow();
    this._hallRightIconView = new HallRightIconView();
    PositionUtils.setPos(this._hallRightIconView, "hallIcon.hallRightIconViewPos");
    LayerManager.Instance.addToLayer(this._hallRightIconView, LayerManager.GAME_UI_LAYER);
    HallIconManager.instance.checkCacheRightIconShow();
    HallIconManager.instance.checkCacheRightIconTask();
    this.defaultRightWonderfulPlayIconShow();
    this.defaultRightActivityIconShow();
    this.setFarmIcon();
    GuildMemberWeekManager.instance.setup();
    //this._stockIcon = ComponentFactory.Instance.creatBitmap("asset.hall.stockIcon");
    //this._stockIcon.x = 50;
    //this._stockIcon.y = 50;
    //LayerManager.Instance.addToLayer(this._stockIcon, LayerManager.GAME_DYNAMIC_LAYER, false, 0, false);
  }

  setWorldBossIcon(): void {
    if (this._WBIcon && this._WBIcon.parent) {
      return;
    }
    this._WBIcon = ClassUtils.CreatInstance("assets.hallIcon.worldBossEntrance_" + WorldBossManager.Instance.BossResourceId);
    this._WBIcon.x = 20;
    this._WBIcon.y = 164;
    this._WBIcon.addEventListener(MouseEvent.CLICK, $m(this, "_WorldBossIconClickHandler"));
    //this._WBIcon.bu = true;
    LayerManager.Instance.addToLayer(this._WBIcon, LayerManager.GAME_DYNAMIC_LAYER, false, 0, false);
    this._WBIcon.parent.setChildIndex(this._WBIcon, 0);
  }

  _WorldBossIconClickHandler(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    StateManager.setState(StateType.WORLDBOSS_AWARD);
  }

  addLeagueIcon(param1: boolean = false, param2: string = null): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LEAGUE, true, param2);
  }

  deleLeagueBtn(): void {
    HallIconManager.instance.updateSwitchHandler(HallIconType.LEAGUE, false);
  }

  defaultRightWonderfulPlayIconShow(): void {
    LittleGameManager.Instance.addEventListener(LittleGameEvent.ActivedChanged, $m(this, "__littlegameActived"));
    this.__littlegameActived();
    LeagueManager.instance.addLeaIcon = $m(this, "addLeagueIcon");
    LeagueManager.instance.deleteLeaIcon = $m(this, "deleLeagueBtn");
    if (LeagueManager.instance.isOpen) {
      this.addLeagueIcon();
    }
  }

  __littlegameActived(evt: Event = null, isUse: boolean = false, timeStr: string = null): void {
    if (LittleGameManager.Instance.hasActive()) {
      HallIconManager.instance.updateSwitchHandler(HallIconType.LITTLEGAMENOTE, true, timeStr);
    }
    else {
      HallIconManager.instance.updateSwitchHandler(HallIconType.LITTLEGAMENOTE, false, timeStr);
    }
  }

  defaultRightActivityIconShow(): void {
    //this.addAccumulativeLoginAct();
    this.addNoviceActivityAct();
    this.addLeftGunRoulette();
    ChickActivationManager.instance.checkShowIcon();
  }

  addLeftGunRoulette(): void {
    if (LeftGunRouletteManager.instance.IsOpen) {
      LeftGunRouletteManager.instance.showLeftGunRoulette();
    }
    else {
      LeftGunRouletteManager.instance.hideLeftGunRoulette();
    }
  }

  addAccumulativeLoginAct(): void {
    if (PlayerManager.Instance.Self.accumulativeLoginDays >= 7 && PlayerManager.Instance.Self.accumulativeAwardDays >= 7) {
      AccumulativeManager.instance.removeAct();
    }
    else {
      AccumulativeManager.instance.addAct();
    }
  }

  addNoviceActivityAct(): void {
    if (NoviceActivityManager.instance.checkTime()) {
      NoviceActivityManager.instance.addIconNoviceActivity();
    }
    else {
      NoviceActivityManager.instance.removeIcon();
    }
  }

  checkShowLeftGun(): void {
    if (LeftGunRouletteManager.instance.IsOpen) {
      LeftGunRouletteManager.instance.showGunButton();
    }
  }

  __leftGunShow(param1: RouletteFrameEvent): void {
    this.checkShowLeftGun();
  }

  __onAudioLoadComplete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onAudioLoadComplete"));
    if (param1.loader.isSuccess) {
      SoundManager.instance.setupAudioResource();
      HallStateView.SoundLoaded = true;
    }
  }

  __OpenlittleGame(evnet: MouseEvent): void {
    SoundManager.instance.play("008");
    if (LittleGameManager.Instance.hasActive()) {
      StateManager.setState(StateType.LITTLEHALL);
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.labyrinth.LabyrinthBoxIconTips.labelII"));
    }
  }

  checkShowVIPAward(): void {
    if (!PlayerManager.Instance.Self.hasPopUPVipWeeklyAwards && PlayerManager.Instance.Self.canTakeVipReward) {
      this.popUpVipAwardFrame();
      PlayerManager.Instance.Self.hasPopUPVipWeeklyAwards = true;
    }
  }

  popUpVipAwardFrame(): void {
    this.awards = ComponentFactory.Instance.creat("vip.awardFrame1");
    this.awards.escEnable = true;
    this.awards.boxType = 2;
    this.awards.vipAwardGoodsList = this._getStrArr(BossBoxManager.instance.inventoryItemList);
    this.awards.addEventListener(AwardsView.HAVEBTNCLICK, $m(this, "__sendReward"));
    this.awards.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    LayerManager.Instance.addToLayer(this.awards, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  _getStrArr(param1: DictionaryData): any[] {
    return param1.get(this._vipChestsArr[PlayerManager.Instance.Self.VIPLevel - 1]);
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (this.awards.hasEventListener(FrameEvent.RESPONSE)) {
      this.awards.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    }
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.awards.dispose();
        this.awards = null;
    }
  }

  __sendReward(param1: Event): void {
    SoundManager.instance.play("008");
    SocketManager.Instance.out.sendDailyAward(3);
    this.awards.removeEventListener(AwardsView.HAVEBTNCLICK, $m(this, "__sendReward"));
    this.awards.dispose();
    PlayerManager.Instance.Self.canTakeVipReward = false;
  }

  setOptionalModule(param1: MovieClip, param2: number, param3: boolean): void {
    param2 |= 0;
    if (param1 == null) {
      return;
    }
    if (param3) {
      param1.visible = true;
      this._hallMainView[this.btnArray[param2]].buttonMode = this._hallMainView[this.btnArray[param2]].mouseEnable = this._hallMainView[this.btnArray[param2]].mouseChildren = false;
      this._hallMainView[this.btnArray[param2]].removeEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
      this._hallMainView[this.btnArray[param2]].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__btnOver"));
      this._hallMainView[this.btnArray[param2]].removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__btnOut"));
    }
    else {
      param1.visible = false;
      this._hallMainView[this.btnArray[param2]].buttonMode = this._hallMainView[this.btnArray[param2]].mouseEnable = this._hallMainView[this.btnArray[param2]].mouseChildren = true;
    }
  }

  initBuild(): void {
    var _loc1_: number = PlayerManager.Instance.Self.Grade;
    this.setBuildState(3, true);
    this.setBuildState(6, _loc1_ >= 3 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    this.setBuildState(5, _loc1_ >= 5 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    this.setBuildState(11, _loc1_ >= 6 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    this.setBuildState(2, _loc1_ >= 7 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    this.setBuildState(7, _loc1_ >= 2 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    this.setBuildState(1, _loc1_ >= 2 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    this.setBuildState(0, _loc1_ >= 8 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    //8
    this.setBuildState(9, _loc1_ >= 10 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    // 10
    this.setBuildState(10, _loc1_ >= 10 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    // 12
    this.setBuildState(4, _loc1_ >= 1 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    // 1
    this.setBuildState(8, _loc1_ >= 10 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
    // 14
  }

  setBuildState(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: MovieClip = null;
    var _loc4_: MovieClip = null;
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      param2 = true;
    }
    _loc3_ = this._hallMainView[this.txtArray[param1]];
    _loc4_ = this._hallMainView[this.btnArray[param1]];
    _loc3_.buttonMode = _loc3_.mouseChildren = _loc3_.mouseEnabled = false;
    _loc4_.buttonMode = _loc4_.mouseChildren = _loc4_.mouseEnabled = _loc3_.visible = param2;
    if (param2) {
      _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
      _loc4_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__btnOver"));
      _loc4_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__btnOut"));
    }
  }

  addFrame(): void {
    if (this._isAddFrameComplete) {
      return;
    }
    if (TimeManager.Instance.TotalDaysToNow($as(PlayerManager.Instance.Self.LastDate, Date)) >= 30 && PlayerManager.Instance.Self.isOldPlayerHasValidEquitAtLogin) {
      CacheSysManager.getInstance().cacheFunction(CacheConsts.ALERT_IN_HALL, new FunctionAction($m(new ShopRechargeEquipServer(), "show")));
    }
    else if (PlayerManager.Instance.Self.OvertimeListByBody.length > 0) {
      CacheSysManager.getInstance().cacheFunction(CacheConsts.ALERT_IN_HALL, new FunctionAction($m(new ShopRechargeEquipAlert(), "show")));
    }
    else {
      InventoryItemInfo.startTimer();
    }
    if (AcademyManager.Instance.isRecommend()) {
      CacheSysManager.getInstance().cacheFunction(CacheConsts.ALERT_IN_HALL, new FunctionAction($m(AcademyManager.Instance, "recommend")));
    }
    this._isAddFrameComplete = true;
  }

  loadWeakGuild(): void {
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      return;
    }
    WeakGuildManager.Instance.checkFunction();
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAME_ROOM_CLICKED) && TaskManager.isAchieved(TaskManager.getQuestByID(320)) && !TaskManager.isAchieved(TaskManager.getQuestByID(321))) {
      this.buildShine(Step.GAME_ROOM_CLICKED, "asset.trainer.RoomShineAsset", "trainer.posBuildGameRoom");
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAME_ROOM_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAME_ROOM_SHOW_OPEN)) {
        this.showBuildOpen(Step.GAME_ROOM_SHOW_OPEN, "asset.trainer.openGameRoom");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAME_ROOM_CLICKED)) {
        this.buildShine(Step.GAME_ROOM_CLICKED, "asset.trainer.RoomShineAsset", "trainer.posBuildGameRoom");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CIVIL_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CIVIL_SHOW)) {
        this.showBuildOpen(Step.CIVIL_SHOW, "asset.trainer.openCivil");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CIVIL_CLICKED)) {
        this.buildShine(Step.CIVIL_CLICKED, "asset.trainer.shineCivil", "trainer.posBuildCivil");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.MASTER_ROOM_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.MASTER_ROOM_SHOW)) {
        this.showBuildOpen(Step.MASTER_ROOM_SHOW, "asset.trainer.openMasterRoom");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.MASTER_ROOM_CLICKED)) {
        this.buildShine(Step.MASTER_ROOM_CLICKED, "asset.trainer.shineMasterRoom", "trainer.posBuildMasterRoom");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CONSORTIA_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CONSORTIA_SHOW)) {
        this.showBuildOpen(Step.CONSORTIA_SHOW, "asset.trainer.openConsortia");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CONSORTIA_CLICKED)) {
        this.buildShine(Step.CONSORTIA_CLICKED, "asset.trainer.shineConsortia", "trainer.posBuildConsortia");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.DUNGEON_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.DUNGEON_SHOW)) {
        this.showBuildOpen(Step.DUNGEON_SHOW, "asset.trainer.openDungeon");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.DUNGEON_CLICKED)) {
        this.buildShine(Step.DUNGEON_CLICKED, "asset.trainer.shineDungeon", "trainer.posBuildDungeon");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CHURCH_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CHURCH_SHOW)) {
        this.showBuildOpen(Step.CHURCH_SHOW, "asset.trainer.openChurch");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CHURCH_CLICKED)) {
        this.buildShine(Step.CHURCH_CLICKED, "asset.trainer.shineChurch", "trainer.posBuildChurch");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TOFF_LIST_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TOFF_LIST_SHOW)) {
        this.showBuildOpen(Step.TOFF_LIST_SHOW, "asset.trainer.openToffList");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TOFF_LIST_CLICKED)) {
        this.buildShine(Step.TOFF_LIST_CLICKED, "asset.trainer.shineToffList", "trainer.posBuildToffList");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HOT_WELL_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HOT_WELL_SHOW)) {
        this.showBuildOpen(Step.HOT_WELL_SHOW, "asset.trainer.openHotWell");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HOT_WELL_CLICKED)) {
        this.buildShine(Step.HOT_WELL_CLICKED, "asset.trainer.shineHotWell", "trainer.posBuildHotWell");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.AUCTION_OPEN)) {
      return;
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CAMPAIGN_LAB_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CAMPAIGN_LAB_SHOW)) {
        this.showBuildOpen(Step.CAMPAIGN_LAB_SHOW, "asset.trainer.openCampaignLab");
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CAMPAIGN_LAB_CLICKED)) {
        this.buildShine(Step.CAMPAIGN_LAB_CLICKED, "asset.trainer.shineCampaignLab", "trainer.posBuildCampaignLab");
      }
    }
  }

  __taskFrameHide(param1: Event): void {
    this.loadWeakGuild();
  }

  checkShowVote(): void {
    if (VoteManager.Instance.showVote) {
      VoteManager.Instance.addEventListener(VoteManager.LOAD_COMPLETED, $m(this, "__vote"));
      if (VoteManager.Instance.loadOver) {
        VoteManager.Instance.removeEventListener(VoteManager.LOAD_COMPLETED, $m(this, "__vote"));
        VoteManager.Instance.openVote();
      }
    }
  }

  checkShowVipAlert(): void {
    var _loc2_: string = null;
    var _loc1_: SelfInfo = PlayerManager.Instance.Self;
    if (!_loc1_.isSameDay && !VipController.instance.isRechargePoped) {
      VipController.instance.isRechargePoped = true;
      if (_loc1_.IsVIP) {
        if (_loc1_.VIPLeftDays <= HallStateView.VIP_LEFT_DAY_TO_COMFIRM && _loc1_.VIPLeftDays >= 0 || _loc1_.VIPLeftDays == HallStateView.VIP_LEFT_DAY_FIRST_PROMPT) {
          _loc2_ = "";
          if (_loc1_.VIPLeftDays == 0) {
            if (_loc1_.VipLeftHours > 0) {
              _loc2_ = LanguageMgr.GetTranslation("ddt.vip.vipView.expiredToday", _loc1_.VipLeftHours);
            }
            else if (_loc1_.VipLeftHours == 0) {
              _loc2_ = LanguageMgr.GetTranslation("ddt.vip.vipView.expiredHour");
            }
            else {
              _loc2_ = LanguageMgr.GetTranslation("ddt.vip.vipView.expiredTrue");
            }
          }
          else {
            _loc2_ = LanguageMgr.GetTranslation("ddt.vip.vipView.expired", _loc1_.VIPLeftDays);
          }
          this._renewal = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), _loc2_, LanguageMgr.GetTranslation("ddt.vip.vipView.RenewalNow"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
          this._renewal.moveEnable = false;
          this._renewal.addEventListener(FrameEvent.RESPONSE, $m(this, "__goRenewal"));
        }
      }
      else if (_loc1_.VIPExp > 0) {
        if (_loc1_.LastDate.valueOf() < _loc1_.VIPExpireDay.valueOf() && _loc1_.VIPExpireDay.valueOf() <= _loc1_.systemDate.valueOf()) {
          this._renewal = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.vip.vipView.expiredTrue"), LanguageMgr.GetTranslation("ddt.vip.vipView.RenewalNow"), "", false, false, false, LayerManager.ALPHA_BLOCKGOUND);
          this._renewal.moveEnable = false;
          this._renewal.addEventListener(FrameEvent.RESPONSE, $m(this, "__goRenewal"));
        }
      }
    }
  }

  checkShowVipAlert_New(): void {
    var _loc1_: SelfInfo = PlayerManager.Instance.Self;
    if (!_loc1_.isSameDay && !VipController.instance.isRechargePoped) {
      VipController.instance.isRechargePoped = true;
      if (_loc1_.IsVIP) {
        if (_loc1_.VIPLeftDays <= HallStateView.VIP_LEFT_DAY_TO_COMFIRM && _loc1_.VIPLeftDays >= 0 || _loc1_.VIPLeftDays == HallStateView.VIP_LEFT_DAY_FIRST_PROMPT) {
          VipController.instance.showRechargeAlert();
        }
      }
      else if (_loc1_.VIPExp > 0) {
        VipController.instance.showRechargeAlert();
      }
    }
  }

  __goRenewal(param1: FrameEvent): void {
    this._renewal.removeEventListener(FrameEvent.RESPONSE, $m(this, "__goRenewal"));
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        VipController.instance.show();
    }
    this._renewal.dispose();
    if (this._renewal.parent) {
      this._renewal.parent.removeChild(this._renewal);
    }
    this._renewal = null;
  }

  __vote(param1: Event): void {
    VoteManager.Instance.removeEventListener(VoteManager.LOAD_COMPLETED, $m(this, "__vote"));
    VoteManager.Instance.openVote();
  }

  checkShowBossBox(): void {
    if (BossBoxManager.instance.isShowBoxButton()) {
      if (!this._boxButton) {
        this._boxButton = new SmallBoxButton(SmallBoxButton.HALL_POINT);
      }
      this.addChild(this._boxButton);
    }
  }

  checkShowLimiAward(): void {
    if (CalendarManager.getInstance().checkEventInfo() && PlayerManager.Instance.Self.Grade >= 8) {
      if (!this._limitAwardButton) {
        this._limitAwardButton = new LimitAwardButton(LimitAwardButton.HALL_POINT);
      }
      this.addChild(this._limitAwardButton);
    }
  }

  checkShowStoreFromShop(): void {
    if (BagStore.instance.isFromShop) {
      BagStore.instance.isFromShop = false;
      BagStore.instance.show();
    }
  }

  toFightLib(): void {
    if (!WeakGuildManager.Instance.checkOpen(Step.CAMPAIGN_LAB_OPEN, 15)) {
      WeakGuildManager.Instance.showBuildPreview("campaignLab_mc", LanguageMgr.GetTranslation("tank.hall.ChooseHallView.campaignLabAlert"));
      return;
    }
    if (PlayerManager.Instance.Self.Grade < 15) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 15));
      return;
    }
    if (PathManager.getFightLibEanble()) {
      StateManager.setState(StateType.FIGHT_LIB);
      ComponentSetting.SEND_USELOG_ID(12);
      if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CAMPAIGN_LAB_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CAMPAIGN_LAB_CLICKED)) {
        SocketManager.Instance.out.syncWeakStep(Step.CAMPAIGN_LAB_CLICKED);
      }
    }
    else {
      this.createBattle();
    }
  }

  toDungeon(): void {
    if (!WeakGuildManager.Instance.checkOpen(Step.DUNGEON_OPEN, 8)) {
      WeakGuildManager.Instance.showBuildPreview("dungeon_mc", LanguageMgr.GetTranslation("tank.hall.ChooseHallView.dungeon"));
      return;
    }
    if (!PlayerManager.Instance.checkEnterDungeon) {
      return;
    }
    StateManager.setState(StateType.DUNGEON_LIST);
    ComponentSetting.SEND_USELOG_ID(4);
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.DUNGEON_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.DUNGEON_CLICKED)) {
      SocketManager.Instance.out.syncWeakStep(Step.DUNGEON_CLICKED);
    }
  }

  __btnClick(param1: MouseEvent): void {
    var _loc2_: boolean = false;
    SoundManager.instance.play("047");
    switch (param1.currentTarget.name) {
      case "auction_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.AUCTION_OPEN, 14)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.auction"));
          return;
        }
        StateManager.setState(StateType.AUCTION);
        ComponentSetting.SEND_USELOG_ID(7);
        if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.AUCTION_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.AUCTION_CLICKED)) {
          SocketManager.Instance.out.syncWeakStep(Step.AUCTION_CLICKED);
        }
        break;
      case "active_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.MASTER_ROOM_OPEN, 6)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.master"));
          return;
        }
        if (PlayerManager.Instance.Self.Grade >= AcademyManager.TARGET_PLAYER_MIN_LEVEL) {
          StateManager.setState(StateType.ACADEMY_REGISTRATION);
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("hall.HallStateView.academyInfo"));
        }
        ComponentSetting.SEND_USELOG_ID(11);
        if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.MASTER_ROOM_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.MASTER_ROOM_CLICKED)) {
          SocketManager.Instance.out.syncWeakStep(Step.MASTER_ROOM_CLICKED);
        }
        break;
      case "campaignLab_mc":
        this.toFightLib();
        break;
      case "church_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.CHURCH_OPEN, 10)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.church"));
          return;
        }
        StateManager.setState(StateType.CHURCH_ROOM_LIST);
        ComponentSetting.SEND_USELOG_ID(6);
        if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CHURCH_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CHURCH_CLICKED)) {
          SocketManager.Instance.out.syncWeakStep(Step.CHURCH_CLICKED);
        }
        break;
      case "civil_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.CIVIL_OPEN, 5)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.civil"));
          return;
        }
        _loc2_ = false;
        if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CIVIL_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CIVIL_CLICKED)) {
          SocketManager.Instance.out.syncWeakStep(Step.CIVIL_CLICKED);
          _loc2_ = true;
        }
        StateManager.setState(StateType.CIVIL, _loc2_);
        ComponentSetting.SEND_USELOG_ID(10);
        break;
      case "consortia_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.CONSORTIA_OPEN, 7)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.consortia"));
          return;
        }
        StateManager.setState(StateType.CONSORTIA);
        ComponentSetting.SEND_USELOG_ID(5);
        if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CONSORTIA_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.CONSORTIA_CLICKED)) {
          SocketManager.Instance.out.syncWeakStep(Step.CONSORTIA_CLICKED);
        }
        break;
      case "dungeon_mc":
        this.toDungeon();
        break;
      case "hotWell_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.HOT_WELL_OPEN, 13)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.hotWell"));
          return;
        }
        if (PathManager.solveSPAEnable()) {
          StateManager.setState(StateType.HOT_SPRING_ROOM_LIST);
        }
        else {
          this.showSPAAlert();
        }
        ComponentSetting.SEND_USELOG_ID(9);
        if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HOT_WELL_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HOT_WELL_CLICKED)) {
          SocketManager.Instance.out.syncWeakStep(Step.HOT_WELL_CLICKED);
        }
        break;
      case "roomList_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.GAME_ROOM_OPEN, 2)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.roomList"));
          return;
        }
        StateManager.setState(StateType.ROOM_LIST);
        ComponentSetting.SEND_USELOG_ID(3);
        if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAME_ROOM_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAME_ROOM_CLICKED)) {
          SocketManager.Instance.out.syncWeakStep(Step.GAME_ROOM_CLICKED);
        }
        break;
      case "shop_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.SHOP_OPEN, 3)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.shop"));
          return;
        }
        StateManager.setState(StateType.SHOP);
        ComponentSetting.SEND_USELOG_ID(1);
        break;
      case "store_mc":
        if (WeakGuildManager.Instance.switchUserGuide && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
          if (PlayerManager.Instance.Self.Grade < 3) {
            WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.view.store.title"));
            return;
          }
        }
        BagStore.instance.show(BagStore.BAG_STORE);
        ComponentSetting.SEND_USELOG_ID(2);
        break;
      case "tofflist_mc":
        if (!WeakGuildManager.Instance.checkOpen(Step.TOFF_LIST_OPEN, 12)) {
          WeakGuildManager.Instance.showBuildPreview(param1.currentTarget.name, LanguageMgr.GetTranslation("tank.hall.ChooseHallView.tofflist"));
          return;
        }
        StateManager.setState(StateType.TOFFLIST);
        ComponentSetting.SEND_USELOG_ID(8);
        if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TOFF_LIST_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TOFF_LIST_CLICKED)) {
          SocketManager.Instance.out.syncWeakStep(Step.TOFF_LIST_CLICKED);
        }
        break;
      case "lottery_mc":
        if (PlayerManager.Instance.Self.Grade < 3) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.lottery.levelNotEnough"));
          return;
        }
        StateManager.setState(StateType.LOTTERY_HALL);
        break;
    }
  }

  __btnOver(param1: MouseEvent): void {
    switch (param1.currentTarget.name) {
      case "auction_mc":
        this._hallMainView.gotoAndStop(5);
        break;
      case "active_mc":
        this._hallMainView.gotoAndStop(6);
        break;
      case "campaignLab_mc":
        this._hallMainView.gotoAndStop(9);
        break;
      case "church_mc":
        this._hallMainView.gotoAndStop(1);
        break;
      case "civil_mc":
        this._hallMainView.gotoAndStop(7);
        break;
      case "consortia_mc":
        this._hallMainView.gotoAndStop(12);
        break;
      case "dungeon_mc":
        this._hallMainView.gotoAndStop(3);
        break;
      case "hotWell_mc":
        this._hallMainView.gotoAndStop(11);
        break;
      case "tofflist_mc":
        this._hallMainView.gotoAndStop(10);
        break;
      case "roomList_mc":
        this._hallMainView.gotoAndStop(4);
        break;
      case "shop_mc":
        this._hallMainView.gotoAndStop(2);
        break;
      case "store_mc":
        this._hallMainView.gotoAndStop(8);
    }
  }

  __btnOut(param1: MouseEvent): void {
    if (this._hallMainView) {
      this._hallMainView.gotoAndStop(13);
    }
  }

  loadUserGuide(): void {
    if (NewHandGuideManager.Instance.progress < Step.POP_EXPLAIN_ONE && WeakGuildManager.Instance.switchUserGuide) {
      if (PathManager.TRAINER_STANDALONE && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAIN_ADDONE)) {
        SocketManager.Instance.out.syncStep(Step.POP_EXPLAIN_ONE, true);
        this.prePopWelcome();
      }
    }
    MainToolBar.Instance.tipTask();
  }

  prePopWelcome(): void {
    this._trainerWelcomeView = ComponentFactory.Instance.creat("trainer.welcome.mainFrame");
    this._trainerWelcomeView.addEventListener(FrameEvent.RESPONSE, $m(this, "__trainerResponse"));
    this._trainerWelcomeView.show();
  }

  __trainerResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__trainerResponse"));
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (!PathManager.TRAINER_STANDALONE && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAIN_ADDONE)) {
        NewHandGuideManager.Instance.mapID = 111;
        SocketManager.Instance.out.createUserGuide();
      }
      this.finPopWelcome();
    }
  }

  exePopWelcome(): boolean {
    return RoomManager.Instance.current != null;
  }

  finPopWelcome(): void {
    this._trainerWelcomeView.dispose();
    this._trainerWelcomeView = null;
  }

  createBattle(): void {
    this._battleFrame = ComponentFactory.Instance.creatComponentByStylename("hall.battleFrame");
    this._battleFrame.titleText = LanguageMgr.GetTranslation("tank.hall.ChooseHallView.campaignLabAlert");
    this._battleFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._battlePanel = ComponentFactory.Instance.creatComponentByStylename("hall.battleSrollPanel");
    this._battleFrame.addToContent(this._battlePanel);
    this._battleImg = ComponentFactory.Instance.creatBitmap("asset.hall.battleLABS");
    this._battlePanel.setView(this._battleImg);
    this._battleBtn = ComponentFactory.Instance.creatComponentByStylename("hall.battleBtn");
    this._battleBtn.text = LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm");
    this._battleFrame.addToContent(this._battleBtn);
    this._battleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__battleBtnClick"));
    LayerManager.Instance.addToLayer(this._battleFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  showSPAAlert(): void {
    var _loc1_: Frame = ComponentFactory.Instance.creatComponentByStylename("hall.hotSpringAlertFrame");
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onRespose"));
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __onRespose(param1: FrameEvent): void {
    var _loc2_: Frame = $as(param1.currentTarget, Frame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onRespose"));
    _loc2_.dispose();
  }

  __battleBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.battleFrameClose();
  }

  battleFrameClose(): void {
    this._battleFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._battleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__battleBtnClick"));
    this._battlePanel = null;
    this._battleImg = null;
    this._battleFrame.dispose();
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this.battleFrameClose();
    }
  }

  leaving(param1: BaseStateView): void {
    LeftGunRouletteManager.instance.removeEventListener(RouletteFrameEvent.LEFTGUN_ENABLE, $m(this, "__leftGunShow"));
    LeftGunRouletteManager.instance.hideGunButton();
    VoteManager.Instance.removeEventListener(VoteManager.LOAD_COMPLETED, $m(this, "__vote"));
    TaskManager.MainFrame.removeEventListener(TaskMainFrame.TASK_FRAME_HIDE, $m(this, "__taskFrameHide"));
    MainToolBar.Instance.hide();
    DailyButtunBar.Insance.hide();
    if (this._shine) {
      while (this._shine.length > 0) {
        this._shine.shift().dispose();
      }
      this._shine = null;
    }
    var _loc2_: number = 0;
    while (_loc2_ < 12) {
      this._hallMainView[this.btnArray[_loc2_]].removeEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
      this._hallMainView[this.btnArray[_loc2_]].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__btnOver"));
      this._hallMainView[this.btnArray[_loc2_]].removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__btnOut"));
      _loc2_++;
    }
    if (this._hallMainView.parent) {
      this.removeChild(this._hallMainView);
    }
    this._hallMainView = null;
    if (this._hallRightIconView) {
      ObjectUtils.disposeObject(this._hallRightIconView);
    }
    this._hallRightIconView = null;
    if (this._boxButton) {
      BossBoxManager.instance.deleteBoxButton();
      ObjectUtils.disposeObject(this._boxButton);
    }
    this.list.dispose();
    this.list = null;
    this._boxButton = null;
    if (this._limitAwardButton) {
      ObjectUtils.disposeObject(this._limitAwardButton);
    }
    this._limitAwardButton = null;
    if (PathManager.solveWeeklyEnable()) {
      TimesManager.Instance.hideButton();
    }
    if (param1.getType() != StateType.DUNGEON_LIST && param1.getType() != StateType.ROOM_LIST) {
      GameInSocketOut.sendExitScene();
    }
    super.leaving(param1);
  }

  prepare(): void {
    super.prepare();
    this._isFirst = true;
  }

  fadingComplete(): void {
    var _loc1_: SaveFileWidow = null;
    super.fadingComplete();
    if (this._isFirst) {
      this._isFirst = false;
      if (LoaderSavingManager.cacheAble == false && PlayerManager.Instance.Self.IsFirst > 1) {
        _loc1_ = ComponentFactory.Instance.creatComponentByStylename("hall.SaveFileWidow");
        _loc1_.show();
      }
      LeavePageManager.setFavorite(PlayerManager.Instance.Self.IsFirst <= 1);
    }
  }

  showBuildOpen(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: string = null;
    if (StateManager.currentStateType != StateType.MAIN) {
      return;
    }
    SoundManager.instance.play("159");
    var _loc4_: MovieClipWrapper = new MovieClipWrapper(ClassUtils.CreatInstance(param2), true, true);
    _loc4_.movie.mouseEnabled = _loc4_.movie.mouseChildren = false;
    this.addChild(_loc4_.movie);
    SocketManager.Instance.out.syncWeakStep(param1);
    switch (param1) {
      case Step.GAME_ROOM_SHOW_OPEN:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeGameRoom"));
        _loc3_ = "tank.hall.ChooseHallView.roomList";
        break;
      case Step.CIVIL_SHOW:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeCivil"));
        _loc3_ = "tank.hall.ChooseHallView.civil";
        break;
      case Step.MASTER_ROOM_SHOW:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeMasterRoom"));
        _loc3_ = "tank.hall.ChooseHallView.master";
        break;
      case Step.CONSORTIA_SHOW:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeConsortia"));
        _loc3_ = "tank.hall.ChooseHallView.consortia";
        break;
      case Step.DUNGEON_SHOW:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeDungeon"));
        _loc3_ = "tank.hall.ChooseHallView.dungeon";
        break;
      case Step.CHURCH_SHOW:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeChurch"));
        _loc3_ = "tank.hall.ChooseHallView.church";
        break;
      case Step.TOFF_LIST_SHOW:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeToffList"));
        _loc3_ = "tank.hall.ChooseHallView.tofflist";
        break;
      case Step.HOT_WELL_SHOW:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeHotWell"));
        _loc3_ = "tank.hall.ChooseHallView.hotWell";
        break;
      case Step.AUCTION_SHOW:
        return;
      case Step.CAMPAIGN_LAB_SHOW:
        _loc4_.addEventListener(Event.COMPLETE, $m(this, "__completeCampaignLab"));
        _loc3_ = "tank.hall.ChooseHallView.campaignLabAlert";
    }
    WeakGuildManager.Instance.openBuildTip(_loc3_);
  }

  __completeGameRoom(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeGameRoom"));
    this.buildShine(Step.GAME_ROOM_CLICKED, "asset.trainer.RoomShineAsset", "trainer.posBuildGameRoom");
  }

  __completeCivil(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeCivil"));
    this.buildShine(Step.CIVIL_CLICKED, "asset.trainer.shineCivil", "trainer.posBuildCivil");
  }

  __completeMasterRoom(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeMasterRoom"));
    this.buildShine(Step.MASTER_ROOM_CLICKED, "asset.trainer.shineMasterRoom", "trainer.posBuildMasterRoom");
  }

  __completeConsortia(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeConsortia"));
    this.buildShine(Step.CONSORTIA_CLICKED, "asset.trainer.shineConsortia", "trainer.posBuildConsortia");
  }

  __completeDungeon(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeDungeon"));
    this.buildShine(Step.DUNGEON_CLICKED, "asset.trainer.shineDungeon", "trainer.posBuildDungeon");
  }

  __completeChurch(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeChurch"));
    this.buildShine(Step.CHURCH_CLICKED, "asset.trainer.shineChurch", "trainer.posBuildChurch");
  }

  __completeToffList(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeToffList"));
    this.buildShine(Step.TOFF_LIST_CLICKED, "asset.trainer.shineToffList", "trainer.posBuildToffList");
  }

  __completeHotWell(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeHotWell"));
    this.buildShine(Step.HOT_WELL_CLICKED, "asset.trainer.shineHotWell", "trainer.posBuildHotWell");
  }

  __completeAuction(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeAuction"));
    this.buildShine(Step.AUCTION_CLICKED, "asset.trainer.shineAuction", "trainer.posBuildAuction");
  }

  __completeCampaignLab(param1: Event): void {
    (param1.currentTarget as MovieClipWrapper).removeEventListener(Event.COMPLETE, $m(this, "__completeCampaignLab"));
    this.buildShine(Step.CAMPAIGN_LAB_CLICKED, "asset.trainer.shineCampaignLab", "trainer.posBuildCampaignLab");
  }

  __onClickServerName(param1: MouseEvent): void {
  }

  buildShine(param1: number, param2: string, param3: string): void {
    param1 |= 0;
    if (StateManager.currentStateType != StateType.MAIN) {
      return;
    }
    var _loc4_: Point = ComponentFactory.Instance.creatCustomObject(param3);
    var _loc5_: MovieClipWrapper = new MovieClipWrapper(ClassUtils.CreatInstance(param2), true, false);
    _loc5_.movie.mouseEnabled = _loc5_.movie.mouseChildren = false;
    _loc5_.repeat = true;
    _loc5_.movie.x = _loc4_.x;
    _loc5_.movie.y = _loc4_.y;
    this.addChild(_loc5_.movie);
    if (!this._shine) {
      this._shine = [];
    }
    this._shine.push(_loc5_);
    NewHandContainer.Instance.clearArrowByID(-1);
    switch (param1) {
      case Step.GAME_ROOM_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, 145, "trainer.gameRoomArrowPos", "asset.trainer.txtClickHall", "trainer.gameRoomTipPos", this);
        break;
      case Step.CIVIL_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, -150, "trainer.civilArrowPos", "asset.trainer.txtClickCivil", "trainer.civilTipPos", this);
        break;
      case Step.MASTER_ROOM_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, -150, "trainer.masterRoomArrowPos", "asset.trainer.txtClickMasterRoom", "trainer.masterRoomTipPos", this);
        break;
      case Step.CONSORTIA_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, 45, "trainer.consortiaArrowPos", "asset.trainer.txtClickConsortia", "trainer.consortiaTipPos", this);
        break;
      case Step.DUNGEON_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, -45, "trainer.dungeonArrowPos", "asset.trainer.txtClickDungeon", "trainer.dungeonTipPos", this);
        break;
      case Step.CHURCH_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, 30, "trainer.churchArrowPos", "asset.trainer.txtClickChurch", "trainer.churchTipPos", this);
        break;
      case Step.TOFF_LIST_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, 150, "trainer.toffListArrowPos", "asset.trainer.txtClickToffList", "trainer.toffListTipPos", this);
        break;
      case Step.HOT_WELL_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, 150, "trainer.hotWellArrowPos", "asset.trainer.txtClickHotWell", "trainer.hotWellTipPos", this);
        break;
      case Step.AUCTION_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, -30, "trainer.auctionArrowPos", "asset.trainer.txtClickAuction", "trainer.auctionTipPos", this);
        break;
      case Step.CAMPAIGN_LAB_CLICKED:
        NewHandContainer.Instance.showArrow(ArrowType.HALL_BUILD, 150, "trainer.campaignLabArrowPos", "asset.trainer.txtClickCampaignLab", "trainer.campaignLabTipPos", this);
    }
  }

  refresh(): void {
    var _loc1_: StageCurtain = new StageCurtain();
    _loc1_.play(25);
    LayerManager.Instance.clearnGameDynamic();
    ShowTipManager.Instance.removeAllTip();
    this.enter(null);
  }

  setLotteryIcon(): void {
    var _loc1_: MovieClip = this._hallMainView["lottery_mc"];
    _loc1_.visible = PathManager.solveLotteryEnable();
    _loc1_.buttonMode = _loc1_.mouseChildren = _loc1_.mouseEnabled = true;
    _loc1_.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
  }

  removeFarmIcon(): void {
    if (this._farmIcon) {
      this._farmIcon.stop();
      this._farmIcon.removeEventListener(MouseEvent.CLICK, $m(this, "_farmIconClickHandler"));
      ObjectUtils.disposeObject(this._farmIcon);
      this._farmIcon = null;
    }
  }

  setFarmIcon(): void {
    if (this._farmIcon && this._farmIcon.parent) {
      return;
    }
    this._farmIcon = ClassUtils.CreatInstance("assets.hallIcon.farmIcon");
    this._farmIcon.x = 913;
    this._farmIcon.y = 164;
    this._farmIcon.addEventListener(MouseEvent.CLICK, $m(this, "_farmIconClickHandler"));
    this._farmIcon.buttonMode = true;
    LayerManager.Instance.addToLayer(this._farmIcon, LayerManager.GAME_DYNAMIC_LAYER, false, 0, false);
    this._farmIcon.parent.setChildIndex(this._farmIcon, 0);
  }

  _farmIconClickHandler(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    FarmModelController.instance.goFarm(PlayerManager.Instance.Self.ID, PlayerManager.Instance.Self.NickName);
  }

}
$class(HallStateView, "hall.HallStateView", {
  fields(this: HallStateView) {
    this._hallMainView ??= null;
    this._chatView ??= null;
    this._boxButton ??= null;
    this._limitAwardButton ??= null;
    this._eventActives ??= null;
    this._isIMController ??= false;
    this.isShow = false;
    this._renewal ??= null;
    this._isAddFrameComplete = false;
    this.list ??= null;
    this.btnArray ??= null;
    this.txtArray ??= null;
    this._shine ??= null;
    this.awards ??= null;
    this.VIP_LEVEL1 = "112112";
    this.VIP_LEVEL2 = "112113";
    this.VIP_LEVEL3 = "112114";
    this.VIP_LEVEL4 = "112115";
    this.VIP_LEVEL5 = "112116";
    this.VIP_LEVEL6 = "112117";
    this.VIP_LEVEL7 = "112118";
    this.VIP_LEVEL8 = "112119";
    this.VIP_LEVEL9 = "112120";
    this._vipChestsArr ??= null;
    this._trainerWelcomeView ??= null;
    this._battleFrame ??= null;
    this._battlePanel ??= null;
    this._battleImg ??= null;
    this._stockIcon ??= null;
    this._battleBtn ??= null;
    this._isFirst ??= false;
    this._farmIcon ??= null;
    this._WBIcon ??= null;
    this._hallRightIconView ??= null;
    this.btnArray = ["church_mc", "shop_mc", "dungeon_mc", "roomList_mc", "auction_mc", "active_mc", "civil_mc", "store_mc", "campaignLab_mc", "tofflist_mc", "hotWell_mc", "consortia_mc"];
    this.txtArray = ["txt_church_mc", "txt_shop_mc", "txt_dungeon_mc", "txt_roomList_mc", "txt_auction_mc", "txt_master_mc", "txt_civil_mc", "txt_store_mc", "txt_campaignLab_mc", "txt_tofflist_mc", "txt_spa_mc", "txt_consortia_mc"];
    this._vipChestsArr = [this.VIP_LEVEL1, this.VIP_LEVEL2, this.VIP_LEVEL3, this.VIP_LEVEL4, this.VIP_LEVEL5, this.VIP_LEVEL6, this.VIP_LEVEL7, this.VIP_LEVEL8, this.VIP_LEVEL9];
  },
});
