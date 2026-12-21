// Gerado de `quest/TaskMainFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { QuestInfoPanelView } from "./QuestInfoPanelView";
import { QuestRewardView } from "./QuestRewardView";
import { QuestCateView } from "./QuestCateView";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { TaskManager } from "../ddt/manager/TaskManager";
import { TaskEvent } from "../ddt/events/TaskEvent";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { NewHandContainer } from "../trainer/view/NewHandContainer";
import { ArrowType } from "../trainer/data/ArrowType";
import { WeakGuildManager } from "../trainer/controller/WeakGuildManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { Step } from "../trainer/data/Step";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { VipController } from "../vip/VipController";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { ItemManager } from "../ddt/manager/ItemManager";
import { TryonSystemController } from "../tryonSystem/TryonSystemController";
import { SocketManager } from "../ddt/manager/SocketManager";
import { NewHandGuideManager } from "../trainer/controller/NewHandGuideManager";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { setTimeout } from "@ddt/flash/utils/functions";
import { AcademyManager } from "../ddt/manager/AcademyManager";
import { navigateToURL } from "@ddt/flash/net/functions";
import { PathManager } from "../ddt/manager/PathManager";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { BaglockedManager } from "../baglocked/BaglockedManager";
import { ShopManager } from "../ddt/manager/ShopManager";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { QuickBuyFrame } from "../ddt/command/QuickBuyFrame";
import type { QuestInfo } from "../ddt/data/quest/QuestInfo";
import type { QuestItemReward } from "../ddt/data/quest/QuestItemReward";
import type { ItemTemplateInfo } from "../ddt/data/goods/ItemTemplateInfo";
import type { ShopItemInfo } from "../ddt/data/goods/ShopItemInfo";

export class TaskMainFrame extends Frame {
  declare CATEVIEW_X: number;
  declare CATEVIEW_Y: number;
  declare CATEVIEW_H: number;
  declare cateViewArr: any[];
  declare infoView: QuestInfoPanelView;
  declare rewardView: QuestRewardView;
  declare _questBtn: SimpleBitmapButton;
  declare _questBtnShine: MovieClip;
  declare _goDungeonBtnShine: MovieClip;
  declare _buySpinelBtn: SimpleBitmapButton;
  declare _opened: boolean;
  declare _currentCateView: QuestCateView;
  declare currentNewCateView: QuestCateView;
  declare _mainFrameBG: Scale9CornerImage;
  declare _leftBGStyleNormal: Bitmap;
  declare _leftBGStyleGuide: Scale9CornerImage;
  declare _rightBGStyleNormal: Scale9CornerImage;
  declare _rightBGStyleGuide: Scale9CornerImage;
  declare _leaf: Bitmap;
  declare _goDungeonBtn: SimpleBitmapButton;
  declare _downloadClientBtn: MovieClip;
  declare _gotoAcademy: SimpleBitmapButton;
  declare _mcTaskTarget: MovieClip;
  declare _timer: Timer;
  declare _style: number;
  declare _quick: QuickBuyFrame;

  static readonly NORMAL: number = 1;
  static readonly GUIDE: number = 2;
  static readonly REWARD_UDERLINE: number = 417;
  static readonly TASK_FRAME_HIDE: string = "taskFrameHide";
  static readonly SPINEL: number = 11555;

  constructor() {
    super();
    this.initView();
    this.addEvent();
  }

  get width(): number {
    return this._container.width;
  }

  get height(): number {
    return this._container.height;
  }

  initView(): void {
    this._mainFrameBG = ComponentFactory.Instance.creatComponentByStylename("asset.quest.TaskMainFrameBG");
    this.addToContent(this._mainFrameBG);
    this.initStyleNormalBG();
    this.initStyleGuideBG();
    this.addQuestList();
    this.infoView = new QuestInfoPanelView();
    PositionUtils.setPos(this.infoView, "quest.infoPanelPos");
    this.addToContent(this.infoView);
    this.rewardView = new QuestRewardView();
    PositionUtils.setPos(this.rewardView, "quest.rewardPanelPos");
    this.addToContent(this.rewardView);
    this._questBtn = ComponentFactory.Instance.creat("core.quest.BtnQuestOver");
    this.addToContent(this._questBtn);
    this._questBtn.enable = false;
    this._questBtnShine = ComponentFactory.Instance.creat("asset.core.quest.QuestOverBtnShine");
    this._questBtnShine.mouseEnabled = this._questBtnShine.mouseChildren = false;
    PositionUtils.setPos(this._questBtnShine, "QuestOverBtnShine.Pos");
    this._questBtnShine.visible = false;
    this.addToContent(this._questBtnShine);
    this._goDungeonBtn = ComponentFactory.Instance.creatComponentByStylename("core.quest.GoDungeonBtn");
    this.addToContent(this._goDungeonBtn);
    this._goDungeonBtnShine = ComponentFactory.Instance.creat("asset.core.quest.GoDungeonBtnShine");
    this._goDungeonBtnShine.mouseEnabled = this._questBtnShine.mouseChildren = false;
    this._goDungeonBtnShine.x = this._goDungeonBtn.x + 7;
    this._goDungeonBtnShine.y = this._goDungeonBtn.y - 2;
    this._goDungeonBtnShine.visible = false;
    this.addToContent(this._goDungeonBtnShine);
    this._goDungeonBtn.visible = this._goDungeonBtnShine.visible = false;
    this._gotoAcademy = ComponentFactory.Instance.creatComponentByStylename("core.quest.gotoAcademyBtn");
    this.addToContent(this._gotoAcademy);
    this._gotoAcademy.visible = false;
    this._downloadClientBtn = ComponentFactory.Instance.creat("core.quest.DownloadClientBtn");
    this.addToContent(this._downloadClientBtn);
    this._downloadClientBtn.visible = false;
    this._buySpinelBtn = ComponentFactory.Instance.creatComponentByStylename("core.quest.buySpinelBtn");
    this.addToContent(this._buySpinelBtn);
    this._buySpinelBtn.visible = false;
    this.addToContent(this._leaf);
    this.titleText = LanguageMgr.GetTranslation("tank.game.ToolStripView.task");
    this.showStyle(TaskMainFrame.NORMAL);
  }

  initStyleNormalBG(): void {
    this._leftBGStyleNormal = ComponentFactory.Instance.creatBitmap("asset.core.quest.leftBGStyle1");
    this._rightBGStyleNormal = ComponentFactory.Instance.creatComponentByStylename("asset.quest.rightBGStyle1");
    this.addToContent(this._leftBGStyleNormal);
    this.addToContent(this._rightBGStyleNormal);
  }

  initStyleGuideBG(): void {
    this._leftBGStyleGuide = ComponentFactory.Instance.creatComponentByStylename("asset.quest.leftBGStyle2");
    this._rightBGStyleGuide = ComponentFactory.Instance.creatComponentByStylename("asset.quest.rightBGStyle2");
    this._leaf = ComponentFactory.Instance.creatBitmap("asset.core.quest.styleGuideleaf");
    this.addToContent(this._leftBGStyleGuide);
    this.addToContent(this._rightBGStyleGuide);
  }

  switchBG(param1: number): void {
    param1 |= 0;
    this._leftBGStyleNormal.visible = this._rightBGStyleNormal.visible = param1 == TaskMainFrame.NORMAL ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this._leaf.visible = this._leftBGStyleGuide.visible = this._rightBGStyleGuide.visible = param1 == TaskMainFrame.GUIDE ? Boolean(Boolean(true)) : Boolean(Boolean(false));
  }

  addQuestList(): void {
    var _loc1_: number = 0;
    var _loc2_: QuestCateView = null;
    if (this.cateViewArr) {
      return;
    }
    this.cateViewArr = new Array();
    _loc1_ = 0;
    while (_loc1_ < 7) {
      _loc2_ = new QuestCateView(_loc1_);
      _loc2_.collapse();
      _loc2_.x = this.CATEVIEW_X;
      _loc2_.y = this.CATEVIEW_Y + this.CATEVIEW_H * _loc1_;
      _loc2_.addEventListener(QuestCateView.TITLECLICKED, $m(this, "__onTitleClicked"));
      _loc2_.addEventListener(Event.CHANGE, $m(this, "__onCateViewChange"));
      _loc2_.addEventListener(QuestCateView.ENABLE_CHANGE, $m(this, "__onEnbleChange"));
      this.cateViewArr.push(_loc2_);
      this.addToContent(_loc2_);
      _loc1_++;
    }
    this.__onEnbleChange(null);
  }

  __onEnbleChange(param1: Event): void {
    var _loc4_: QuestCateView = null;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    while (_loc3_ < 6) {
      _loc4_ = this.cateViewArr[_loc3_];
      if (_loc4_.visible) {
        _loc4_.y = this.CATEVIEW_Y + this.CATEVIEW_H * _loc2_;
        _loc2_++;
      }
      _loc3_++;
    }
  }

  addEvent(): void {
    TaskManager.addEventListener(TaskEvent.CHANGED, $m(this, "__onDataChanged"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._questBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onQuestBtnClicked"));
    this._goDungeonBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onGoDungeonClicked"));
    this._gotoAcademy.addEventListener(MouseEvent.CLICK, $m(this, "__gotoAcademy"));
    this._downloadClientBtn.addEventListener(MouseEvent.CLICK, $m(this, "__downloadClient"));
    this._buySpinelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__buySpinelClick"));
  }

  removeEvent(): void {
    TaskManager.removeEventListener(TaskEvent.CHANGED, $m(this, "__onDataChanged"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._questBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onQuestBtnClicked"));
    this._goDungeonBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onGoDungeonClicked"));
    this._gotoAcademy.removeEventListener(MouseEvent.CLICK, $m(this, "__gotoAcademy"));
    this._downloadClientBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__downloadClient"));
    this._buySpinelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__buySpinelClick"));
  }

  __onDataChanged(param1: TaskEvent): void {
    var _loc2_: number = 0;
    if (!this._currentCateView || this.currentNewCateView != null) {
      return;
    }
    if (this._currentCateView.active()) {
      return;
    }
    _loc2_ = 0;
    while (!($as(this.cateViewArr[_loc2_], QuestCateView)).active()) {
      _loc2_++;
      if (_loc2_ == 4) {
        return;
      }
    }
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        TaskManager.switchVisible();
        break;
    }
  }

  jumpToQuest(param1: QuestInfo): void {
    if (param1.MapID > 0) {
      this.showOtherBtn(param1);
    }
    else if (param1.id == 319 || param1.id == 537) {
      this.showArrowView(param1);
    }
    else {
      this._goDungeonBtnShine.visible = false;
      this._goDungeonBtn.visible = false;
      this._gotoAcademy.visible = false;
      this._downloadClientBtn.visible = false;
      this._questBtn.visible = true;
      this._buySpinelBtn.visible = this.existRewardId(param1, TaskMainFrame.SPINEL);
      this.showStyle(TaskMainFrame.NORMAL);
      this.hideGuide();
    }
    this.infoView.info = param1;
    this.rewardView.info = param1;
    this.rewardView.y = TaskMainFrame.REWARD_UDERLINE - this.rewardView.height + 40;
    this.infoView.height = TaskMainFrame.REWARD_UDERLINE - this.rewardView.height - 15;
    this.showQuestOverBtn(param1.isCompleted);
  }

  showQuestOverBtn(param1: boolean): void {
    NewHandContainer.Instance.clearArrowByID(ArrowType.GET_REWARD);
    if (param1) {
      this._questBtn.enable = true;
      this._questBtnShine.gotoAndPlay(1);
      this._questBtn.visible = this._questBtnShine.visible = true;
      this._goDungeonBtn.visible = this._goDungeonBtnShine.visible = false;
      this._gotoAcademy.visible = false;
      if (WeakGuildManager.Instance.switchUserGuide && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER) && !TaskManager.getQuestByID(318).isCompleted) {
        NewHandContainer.Instance.showArrow(ArrowType.GET_REWARD, 45, "trainer.getTaskRewardArrowPos", "asset.trainer.txtGetReward", "trainer.getTaskRewardTipPos", this);
      }
    }
    else {
      this._questBtn.enable = false;
      this._questBtnShine.visible = false;
      this._questBtnShine.stop();
    }
  }

  showOtherBtn(param1: QuestInfo): void {
    if (param1.MapID > 0) {
      if (param1.MapID == 2) {
        this._gotoAcademy.visible = true;
        this._goDungeonBtn.visible = this._goDungeonBtnShine.visible = false;
        this._downloadClientBtn.visible = false;
        this._questBtn.visible = false;
        this._buySpinelBtn.visible = false;
      }
      else if (param1.MapID == 3) {
        this._downloadClientBtn.visible = true;
        this._gotoAcademy.visible = false;
        this._goDungeonBtn.visible = this._goDungeonBtnShine.visible = false;
        this._buySpinelBtn.visible = false;
      }
      else {
        this.showStyle(TaskMainFrame.GUIDE);
        this._goDungeonBtn.visible = this._goDungeonBtnShine.visible = true;
        this._goDungeonBtn.enable = !param1.isCompleted;
        this._goDungeonBtnShine.visible = this._goDungeonBtn.enable;
        this._gotoAcademy.visible = false;
        this._downloadClientBtn.visible = false;
        this._questBtn.visible = false;
        this._buySpinelBtn.visible = false;
      }
    }
    else {
      this._gotoAcademy.visible = false;
      this._downloadClientBtn.visible = false;
      this._goDungeonBtn.visible = this._goDungeonBtnShine.visible = false;
      this._buySpinelBtn.visible = this.existRewardId(param1, TaskMainFrame.SPINEL);
    }
    if (WeakGuildManager.Instance.switchUserGuide && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER) && PlayerManager.Instance.Self.Grade < 2 && this._goDungeonBtn.visible && this._goDungeonBtn.enable) {
      this.showGuide();
    }
  }

  showArrowView(param1: QuestInfo): void {
    if (this._questBtn.enable == false && TaskManager.isAchieved(TaskManager.getQuestByID(318)) && !TaskManager.isAchieved(TaskManager.getQuestByID(319)) && !param1.isCompleted) {
      NewHandContainer.Instance.showArrow(ArrowType.BACK_TASKMAINFRAME, -90, "trainer.clickTaskBackArrowPos", "", "", this);
    }
    else if (this._questBtn.enable == false && !TaskManager.getQuestByID(537).isCompleted && TaskManager.isAchieved(TaskManager.getQuestByID(319)) && !TaskManager.isAchieved(TaskManager.getQuestByID(537)) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER) && !param1.isCompleted) {
      NewHandContainer.Instance.showArrow(ArrowType.BACK_TASKMAINFRAME, -90, "trainer.clickTaskBackArrowPos", "", "", this);
    }
  }

  existRewardId(param1: QuestInfo, param2: number): boolean {
    param2 |= 0;
    var _loc3_: QuestItemReward = null;
    for (_loc3_ of $each(param1.itemRewards)) {
      if (_loc3_.itemID == param2) {
        return true;
      }
    }
    return false;
  }

  showGuide(): void {
    this.hideGuide();
    if (!this._mcTaskTarget) {
      this._mcTaskTarget = ComponentFactory.Instance.creatCustomObject("trainer.mcTaskTarget");
    }
    if (!this._timer) {
      this._timer = new Timer(4000, 1);
    }
    this.addChild(this._mcTaskTarget);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timer"));
    this._timer.start();
  }

  __timer(param1: TimerEvent): void {
    this.resetTimer();
    this.removeChild(this._mcTaskTarget);
    NewHandContainer.Instance.showArrow(ArrowType.CLICK_BEAT, 0, "trainer.clickBeatArrowPos", "asset.trainer.txtClickBeat", "trainer.clickBeatTipPos", this);
  }

  resetTimer(): void {
    if (this._timer) {
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timer"));
      this._timer.stop();
      this._timer.reset();
    }
  }

  hideGuide(): void {
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      return;
    }
    NewHandContainer.Instance.clearArrowByID(ArrowType.CLICK_BEAT);
    this.resetTimer();
    if (this._mcTaskTarget && this._mcTaskTarget.parent) {
      this.removeChild(this._mcTaskTarget);
    }
  }

  showStyle(param1: number): void {
    param1 |= 0;
    if (this._style == param1) {
      return;
    }
    this._style = param1;
    var _loc2_: number = 0;
    while (_loc2_ < this.cateViewArr.length) {
      ($as(this.cateViewArr[_loc2_], QuestCateView)).taskStyle = param1;
      _loc2_++;
    }
    this.switchBG(param1);
    this.rewardView.taskStyle = param1;
    this.infoView.taskStyle = param1;
  }

  __onCateViewChange(param1: Event): void {
    var _loc4_: QuestCateView = null;
    var _loc2_: number = 42;
    var _loc3_: number = 0;
    while (_loc3_ < this.cateViewArr.length) {
      _loc4_ = $as(this.cateViewArr[_loc3_], QuestCateView);
      if (_loc4_.visible) {
        _loc4_.y = _loc2_;
        _loc2_ += _loc4_.contentHeight;
      }
      _loc3_++;
    }
  }

  __onTitleClicked(param1: Event): void {
    var _loc4_: QuestCateView = null;
    if (!this.parent || this.currentNewCateView != null) {
      return;
    }
    if (this._currentCateView != $as(param1.target, QuestCateView)) {}
    this._currentCateView = $as(param1.target, QuestCateView);
    var _loc2_: number = this.CATEVIEW_Y;
    var _loc3_: number = 0;
    while (_loc3_ < this.cateViewArr.length) {
      _loc4_ = $as(this.cateViewArr[_loc3_], QuestCateView);
      if (_loc4_ != this._currentCateView) {
        _loc4_.collapse();
      }
      if (_loc4_.visible) {
        _loc4_.y = _loc2_;
        _loc2_ += _loc4_.contentHeight;
      }
      _loc3_++;
    }
    if (this._currentCateView.questType == 4) {
      if (!PlayerManager.Instance.Self.IsVIP) {
        VipController.instance.show();
      }
    }
  }

  switchVisible(): void {
    if (this.parent) {
      this.dispose();
    }
    else {
      this._show();
    }
  }

  _show(): void {
    if (this._opened == true) {
      this.dispose();
    }
    this._opened = true;
    MainToolBar.Instance.unReadTask = false;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
  }

  open(): void {
    if (!this._opened) {
      this._show();
    }
  }

  __onQuestBtnClicked(param1: MouseEvent): void {
    var _loc3_: any[] = null;
    var _loc4_: QuestItemReward = null;
    var _loc5_: InventoryItemInfo = null;
    if (!this.infoView.info) {
      return;
    }
    SoundManager.instance.play("008");
    var _loc2_: QuestInfo = this.infoView.info;
    if (_loc2_ && !_loc2_.isCompleted) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.task.TaskCatalogContentView.dropTaskIII"));
      this._currentCateView.active();
      return;
    }
    if (TaskManager.itemAwardSelected == -1) {
      _loc3_ = [];
      for (_loc4_ of $each(_loc2_.itemRewards)) {
        _loc5_ = new InventoryItemInfo();
        _loc5_.TemplateID = _loc4_.itemID;
        ItemManager.fill(_loc5_);
        _loc5_.ValidDate = _loc4_.ValidateTime;
        _loc5_.TemplateID = _loc4_.itemID;
        _loc5_.IsJudge = true;
        _loc5_.IsBinds = _loc4_.isBind;
        _loc5_.AttackCompose = _loc4_.AttackCompose;
        _loc5_.DefendCompose = _loc4_.DefendCompose;
        _loc5_.AgilityCompose = _loc4_.AgilityCompose;
        _loc5_.LuckCompose = _loc4_.LuckCompose;
        _loc5_.StrengthenLevel = _loc4_.StrengthenLevel;
        _loc5_.Count = _loc4_.count;
        if (!(0 != _loc5_.NeedSex && this.getSexByInt(PlayerManager.Instance.Self.Sex) != _loc5_.NeedSex)) {
          if (_loc4_.isOptional == 1) {
            _loc3_.push(_loc5_);
          }
        }
      }
      TryonSystemController.Instance.show(_loc3_, $m(this, "chooseReward"), $m(this, "cancelChoose"));
      return;
    }
    if (this.infoView.info) {
      TaskManager.sendQuestFinish(this.infoView.info.QuestID);
      if (TaskManager.isAchieved(TaskManager.getQuestByID(318)) && TaskManager.isAchieved(TaskManager.getQuestByID(319))) {
        SocketManager.Instance.out.syncWeakStep(Step.ACHIVED_THREE_QUEST);
      }
    }
  }

  getSexByInt(param1: boolean): number {
    if (param1) {
      return 1;
    }
    return 2;
  }

  chooseReward(param1: ItemTemplateInfo): void {
    SocketManager.Instance.out.sendQuestFinish(this.infoView.info.QuestID, param1.TemplateID);
    TaskManager.itemAwardSelected = -1;
  }

  cancelChoose(): void {
    TaskManager.itemAwardSelected = -1;
  }

  __onGoDungeonClicked(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.Bag.getItemAt(6) == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.room.RoomIIController.weapon"));
      return;
    }
    if (this.infoView.info.MapID > 0) {
      NewHandGuideManager.Instance.mapID = this.infoView.info.MapID;
      if (StateManager.currentStateType == StateType.MATCH_ROOM || StateManager.currentStateType == StateType.CHALLENGE_ROOM) {
        StateManager.setState(StateType.ROOM_LIST);
      }
      setTimeout($m(SocketManager.Instance.out, "createUserGuide"), 500);
    }
  }

  __gotoAcademy(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    AcademyManager.Instance.gotoAcademyState();
  }

  __downloadClient(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    navigateToURL(new URLRequest(PathManager.solveClientDownloadPath()));
  }

  __buySpinelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: ShopItemInfo = ShopManager.Instance.getMoneyShopItemByTemplateID(TaskMainFrame.SPINEL);
    if (PlayerManager.Instance.Self.Money < _loc2_.getItemPrice(1).moneyValue) {
      LeavePageManager.showFillFrame();
    }
    else {
      this._quick = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      this._quick.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      this._quick.itemID = TaskMainFrame.SPINEL;
      this._quick.buyFrom = 7;
      this._quick.maxLimit = 3;
      LayerManager.Instance.addToLayer(this._quick, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  __onAddToStage(param1: Event): void {
    var _loc5_: QuestCateView = null;
    var _loc6_: QuestCateView = null;
    super.__onAddToStage(param1);
    var _loc2_: number = -1;
    var _loc3_: number = 0;
    while (_loc3_ < this.cateViewArr.length) {
      _loc5_ = $as(this.cateViewArr[_loc3_], QuestCateView);
      _loc5_.initData();
      _loc3_++;
    }
    var _loc4_: number = 0;
    while (_loc4_ < this.cateViewArr.length) {
      _loc6_ = $as(this.cateViewArr[_loc4_], QuestCateView);
      _loc6_.initData();
      if (_loc6_.data.haveCompleted) {
        _loc6_.active();
        return;
      }
      if (_loc6_.length > 0 && _loc2_ < 0) {
        _loc2_ = _loc4_;
        _loc6_.active();
      }
      _loc4_++;
    }
  }

  dispose(): void {
    var _loc1_: QuestCateView = null;
    this.hideGuide();
    this.removeEvent();
    this._currentCateView = null;
    this.currentNewCateView = null;
    while (_loc1_ = this.cateViewArr.pop()) {
      _loc1_.removeEventListener(QuestCateView.TITLECLICKED, $m(this, "__onTitleClicked"));
      _loc1_.removeEventListener(QuestCateView.ENABLE_CHANGE, $m(this, "__onEnbleChange"));
      _loc1_.removeEventListener(Event.CHANGE, $m(this, "__onCateViewChange"));
      _loc1_.dispose();
      _loc1_ = null;
    }
    if (this._quick && this._quick.canDispose) {
      this._quick.dispose();
    }
    this._quick = null;
    if (this.rewardView) {
      this.rewardView.dispose();
    }
    this.rewardView = null;
    if (this.infoView) {
      this.infoView.dispose();
    }
    this.infoView = null;
    if (this._questBtn) {
      ObjectUtils.disposeObject(this._questBtn);
    }
    this._questBtn = null;
    if (this._questBtnShine) {
      ObjectUtils.disposeObject(this._questBtnShine);
    }
    this._questBtnShine = null;
    if (this._goDungeonBtnShine) {
      ObjectUtils.disposeObject(this._goDungeonBtnShine);
    }
    this._goDungeonBtnShine = null;
    if (this._mcTaskTarget) {
      ObjectUtils.disposeObject(this._mcTaskTarget);
    }
    this._mcTaskTarget = null;
    if (this._leftBGStyleNormal) {
      ObjectUtils.disposeObject(this._leftBGStyleNormal);
    }
    this._leftBGStyleNormal = null;
    if (this._leftBGStyleGuide) {
      ObjectUtils.disposeObject(this._leftBGStyleGuide);
    }
    this._leftBGStyleGuide = null;
    if (this._rightBGStyleNormal) {
      ObjectUtils.disposeObject(this._rightBGStyleNormal);
    }
    this._rightBGStyleNormal = null;
    if (this._rightBGStyleGuide) {
      ObjectUtils.disposeObject(this._rightBGStyleGuide);
    }
    this._rightBGStyleGuide = null;
    if (this._leaf) {
      ObjectUtils.disposeObject(this._leaf);
    }
    this._leaf = null;
    if (this._goDungeonBtn) {
      ObjectUtils.disposeObject(this._goDungeonBtn);
    }
    this._goDungeonBtn = null;
    if (this._downloadClientBtn) {
      ObjectUtils.disposeObject(this._downloadClientBtn);
    }
    this._downloadClientBtn = null;
    if (this._gotoAcademy) {
      ObjectUtils.disposeObject(this._gotoAcademy);
    }
    this._gotoAcademy = null;
    if (this._mainFrameBG) {
      ObjectUtils.disposeObject(this._mainFrameBG);
    }
    this._mainFrameBG = null;
    this._opened = false;
    this._timer = null;
    TaskManager.selectedQuest = null;
    TaskManager.isShow = false;
    TaskManager.clearNewQuest();
    NewHandContainer.Instance.clearArrowByID(ArrowType.GET_REWARD);
    NewHandContainer.Instance.clearArrowByID(ArrowType.BACK_TASKMAINFRAME);
    MainToolBar.Instance.tipTask();
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(TaskMainFrame.TASK_FRAME_HIDE));
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
}
$class(TaskMainFrame, "quest.TaskMainFrame", {
  fields(this: TaskMainFrame) {
    this.CATEVIEW_X = 30;
    this.CATEVIEW_Y = 45;
    this.CATEVIEW_H = 40;
    this.cateViewArr ??= null;
    this.infoView ??= null;
    this.rewardView ??= null;
    this._questBtn ??= null;
    this._questBtnShine ??= null;
    this._goDungeonBtnShine ??= null;
    this._buySpinelBtn ??= null;
    this._opened = false;
    this._currentCateView ??= null;
    this.currentNewCateView ??= null;
    this._mainFrameBG ??= null;
    this._leftBGStyleNormal ??= null;
    this._leftBGStyleGuide ??= null;
    this._rightBGStyleNormal ??= null;
    this._rightBGStyleGuide ??= null;
    this._leaf ??= null;
    this._goDungeonBtn ??= null;
    this._downloadClientBtn ??= null;
    this._gotoAcademy ??= null;
    this._mcTaskTarget ??= null;
    this._timer ??= null;
    this._style ??= 0;
    this._quick ??= null;
  },
  describe: "v:currentNewCateView:quest::QuestCateView;a:width:Number:readonly;a:height:Number:readonly",
});
