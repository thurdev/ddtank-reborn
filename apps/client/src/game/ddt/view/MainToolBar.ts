// Gerado de `ddt/view/MainToolBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../manager/LanguageMgr";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { MailManager } from "../../email/manager/MailManager";
import { KeyboardShortcutsManager } from "../manager/KeyboardShortcutsManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { EmailEvent } from "../../email/view/EmailEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { QuestBubbleManager } from "../../quest/QuestBubbleManager";
import { SoundManager } from "../manager/SoundManager";
import { StateManager } from "../manager/StateManager";
import { StateType } from "../states/StateType";
import { FarmModelController } from "../../farm/FarmModelController";
import { PlayerManager } from "../manager/PlayerManager";
import { IMController } from "../../im/IMController";
import { GotoPageController } from "../../gotopage/view/GotoPageController";
import { SettingController } from "../../setting/controll/SettingController";
import { TaskManager } from "../manager/TaskManager";
import { BagAndInfoManager } from "../../bagAndInfo/BagAndInfoManager";
import { LeavePageManager } from "../manager/LeavePageManager";
import { Step } from "../../trainer/data/Step";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { PathManager } from "../manager/PathManager";
import { NewHandContainer } from "../../trainer/view/NewHandContainer";
import { ArrowType } from "../../trainer/data/ArrowType";
import { BagStore } from "../bagStore/BagStore";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { Point } from "@ddt/flash/geom/Point";

export class MainToolBar extends Sprite {
  declare _goSupplyBtn: BaseButton;
  declare _goShopBtn: BaseButton;
  declare _goBagBtn: BaseButton;
  declare _goEmailBtn: BaseButton;
  declare _goTaskBtn: BaseButton;
  declare _goFriendListBtn: BaseButton;
  declare _goSettingBtn: BaseButton;
  declare _goChannelBtn: BaseButton;
  declare _goReturnBtn: BaseButton;
  declare _callBackFun: Function;
  declare _unReadEmail: boolean;
  declare _unReadTask: boolean;
  declare _enabled: boolean;
  declare _unReadMovement: boolean;
  declare _bagEffectEnable: boolean;
  declare _taskEffectEnable: boolean;
  declare _returnEffectEnable: boolean;
  declare _boxContainer: HBox;
  declare allBtns: any[];
  declare _emailShineEffect: IEffect;
  declare _taskShineEffect: IEffect;
  declare _bagShineEffect: IEffect;
  declare _returnShineEffect: IEffect;

  static _instance: MainToolBar = null;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  static get Instance(): MainToolBar {
    if (MainToolBar._instance == null) {
      MainToolBar._instance = new MainToolBar();
    }
    return MainToolBar._instance;
  }

  initView(): void {
    this._goSupplyBtn = ComponentFactory.Instance.creat("toolbar.gochargebtn");
    this._goShopBtn = ComponentFactory.Instance.creat("toolbar.goshopbtn");
    this._goBagBtn = ComponentFactory.Instance.creat("toolbar.gobagbtn");
    this._goEmailBtn = ComponentFactory.Instance.creat("toolbar.goemailbtn");
    this._goTaskBtn = ComponentFactory.Instance.creat("toolbar.gotaskbtn");
    this._goFriendListBtn = ComponentFactory.Instance.creat("toolbar.goimbtn");
    this._goSettingBtn = ComponentFactory.Instance.creat("toolbar.gosettingbtn");
    this._goChannelBtn = ComponentFactory.Instance.creat("toolbar.turntobtn");
    this._goReturnBtn = ComponentFactory.Instance.creat("toolbar.gobackbtn");
    this._goShopBtn.tipData = LanguageMgr.GetTranslation("tank.view.common.BellowStripViewII.shop");
    this._goBagBtn.tipData = LanguageMgr.GetTranslation("tank.view.common.BellowStripViewII.bag");
    this._goEmailBtn.tipData = LanguageMgr.GetTranslation("tank.view.common.BellowStripViewII.email");
    this._goTaskBtn.tipData = LanguageMgr.GetTranslation("tank.game.ToolStripView.task");
    this._goFriendListBtn.tipData = LanguageMgr.GetTranslation("tank.game.ToolStripView.friend");
    this._goSettingBtn.tipData = LanguageMgr.GetTranslation("tank.game.ToolStripView.set");
    this._goChannelBtn.tipData = LanguageMgr.GetTranslation("tank.view.common.BellowStripViewII.channel");
    this._goReturnBtn.tipData = LanguageMgr.GetTranslation("tank.view.common.BellowStripViewII.back");
    this.allBtns = [];
    this.allBtns.push(this._goShopBtn);
    this.allBtns.push(this._goBagBtn);
    this.allBtns.push(this._goEmailBtn);
    this.allBtns.push(this._goTaskBtn);
    this.allBtns.push(this._goFriendListBtn);
    this.allBtns.push(this._goSettingBtn);
    this.allBtns.push(this._goChannelBtn);
    this.allBtns.push(this._goReturnBtn);
    this.allBtns.push(this._goSupplyBtn);
    var _loc1_: number = 0;
    while (_loc1_ < this.allBtns.length) {
      this.addChild(this.allBtns[_loc1_]);
      _loc1_++;
    }
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("toolbar.emailShineIconPos");
    var _loc3_: Point = ComponentFactory.Instance.creatCustomObject("toolbar.taskShineIconPos");
    var _loc4_: Point = ComponentFactory.Instance.creatCustomObject("toolbar.bagShineIconPos");
    var _loc5_: Point = ComponentFactory.Instance.creatCustomObject("toolbar.ShineAssetPos");
    this._emailShineEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._goEmailBtn, "asset.toolbar.emailBtnAsset2", "asset.toolbar.GlowAniAccect", _loc2_, _loc5_);
    if (MailManager.Instance.Model.hasUnReadEmail()) {
      this._emailShineEffect.play();
      this._unReadEmail = true;
    }
    else {
      this._emailShineEffect.stop();
      this._unReadEmail = false;
    }
    this._taskShineEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._goTaskBtn, "asset.toolbar.tasklBtnAsset2", "asset.toolbar.GlowAniAccect", _loc3_, _loc5_);
    this._bagShineEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._goBagBtn, "asset.toolbar.bagBtnAsset", "asset.toolbar.GlowAniAccect", _loc4_, _loc5_);
    this._returnShineEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._goReturnBtn, "asset.toolbar.returnBtnAsset", "asset.toolbar.GlowAniAccect", _loc4_, _loc5_);
  }

  enableAll(): void {
    KeyboardShortcutsManager.Instance.forbiddenSection(1, true);
    this.enabled = true;
    this.setShopBtnEnable(true);
    this.setBagEnable(true);
    this._goEmailBtn.enable = true;
    this._goTaskBtn.enable = true;
    this.setFriendBtnEnable(true);
    this._goSettingBtn.enable = true;
    this._goChannelBtn.enable = true;
    this._goReturnBtn.enable = true;
    this.setSupplyBtnEnable(true);
    this.updateEmail();
  }

  disableAll(): void {
    this.enabled = false;
    this.setShopBtnEnable(false);
    this.setBagEnable(false);
    this._goEmailBtn.enable = false;
    this._goTaskBtn.enable = false;
    this.setFriendBtnEnable(false);
    this._goSettingBtn.enable = false;
    this._goChannelBtn.enable = false;
    this._goReturnBtn.enable = false;
    this.setSupplyBtnEnable(false);
  }

  initEvent(): void {
    this._goSupplyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onSupplyClick"));
    this._goShopBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onShopClick"));
    this._goBagBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onBagClick"));
    this._goEmailBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onEmailClick"));
    this._goTaskBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onTaskClick"));
    this._goFriendListBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onImClick"));
    this._goSettingBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onSettingClick"));
    this._goChannelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onChannelClick"));
    this._goReturnBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onReturnClick"));
    MailManager.Instance.Model.addEventListener(EmailEvent.INIT_EMAIL, $m(this, "__updateEmail"));
  }

  set backFunction(param1: Function) {
    this._callBackFun = param1;
  }

  removeEvent(): void {
    this._goSupplyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onSupplyClick"));
    this._goShopBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onShopClick"));
    this._goBagBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onBagClick"));
    this._goEmailBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onEmailClick"));
    this._goTaskBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onTaskClick"));
    this._goFriendListBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onImClick"));
    this._goSettingBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onSettingClick"));
    this._goChannelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onChannelClick"));
    this._goReturnBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onReturnClick"));
    MailManager.Instance.Model.addEventListener(EmailEvent.INIT_EMAIL, $m(this, "__updateEmail"));
  }

  show(): void {
    this.initEvent();
    this.enableAll();
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_UI_LAYER, false, 0, false);
    this.refresh();
  }

  hide(): void {
    this.dispose();
  }

  setRoomStartState(): void {
    KeyboardShortcutsManager.Instance.forbiddenSection(1, false);
    this._goReturnBtn.enable = this._goChannelBtn.enable = this._goEmailBtn.enable = this._goSettingBtn.enable = false;
    this.setBagEnable(false);
    this.setShopBtnEnable(false);
    this.setSupplyBtnEnable(false);
    this._emailShineEffect.stop();
  }

  setSeverListStartState(): void {
    this._goReturnBtn.enable = this._goChannelBtn.enable = this._goTaskBtn.enable = this._goEmailBtn.enable = this._goSettingBtn.enable = false;
    this.setFriendBtnEnable(false);
    this.setBagEnable(false);
    this.setShopBtnEnable(false);
    this.setSupplyBtnEnable(false);
    if (this._emailShineEffect) {
      this._emailShineEffect.stop();
    }
    if (this._taskShineEffect) {
      this._taskShineEffect.stop();
    }
  }

  setReturnEnable(param1: boolean): void {
    this._goReturnBtn.enable = param1;
  }

  dispose(): void {
    this.removeEvent();
    QuestBubbleManager.Instance.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __onReturnClick(param1: MouseEvent): void {
    SoundManager.instance.play("015");
    if (this._returnShineEffect && this._returnEffectEnable) {
      this._returnEffectEnable = false;
      this._returnShineEffect.stop();
      this._returnShineEffect = null;
    }
    if (StateManager.currentStateType == StateType.MAIN) {
      KeyboardShortcutsManager.Instance.forbiddenFull();
    }
    else if (StateManager.currentStateType == StateType.FARM) {
      FarmModelController.instance.exitFarm(PlayerManager.Instance.Self.ID);
    }
    if (this._callBackFun != null) {
      this._callBackFun();
    }
    else {
      StateManager.back();
    }
  }

  __onImClick(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    IMController.Instance.switchVisible();
  }

  __onChannelClick(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    GotoPageController.Instance.switchVisible();
  }

  __onSettingClick(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    SettingController.Instance.switchVisible();
  }

  __onEmailClick(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    this._emailShineEffect.stop();
    this._unReadEmail = false;
    MailManager.Instance.switchVisible();
  }

  __onTaskClick(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    if (this._taskShineEffect && this._taskEffectEnable) {
      this._taskEffectEnable = false;
      this._taskShineEffect.stop();
    }
    //TaskManager.MainFrame.switchVisible();
    TaskManager.switchVisible();
  }

  __onBagClick(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    if (this._bagShineEffect && this._bagEffectEnable) {
      this._bagEffectEnable = false;
      this._bagShineEffect.stop();
      this._bagShineEffect = null;
    }
    BagAndInfoManager.Instance.showBagAndInfo();
  }

  __onShopClick(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    StateManager.setState(StateType.SHOP);
  }

  __onSupplyClick(param1: MouseEvent): void {
    LeavePageManager.leaveToFillPath();
  }

  set unReadEmail(param1: boolean) {
    if (param1 == this._unReadEmail) {
      return;
    }
    this._unReadEmail = param1;
    if (this._enabled) {
      this.updateEmail();
    }
  }

  set unReadTask(param1: boolean) {
    if (this._unReadTask == param1) {
      return;
    }
    this._unReadTask = param1;
    if (this._enabled) {
      this.updateTask();
    }
  }

  get unReadTask(): boolean {
    return this._unReadTask;
  }

  set unReadMovement(param1: boolean) {
  }

  get unReadMovement(): boolean {
    return this._unReadMovement;
  }

  __updateEmail(param1: EmailEvent): void {
    if (MailManager.Instance.Model.hasUnReadEmail()) {
      this.unReadEmail = true;
    }
    else {
      this.unReadEmail = false;
    }
  }

  set enabled(param1: boolean) {
    this._enabled = param1;
    this.update();
  }

  showTaskHightLight(): void {
    this.unReadTask = true;
  }

  hideTaskHightLight(): void {
    this.unReadTask = false;
  }

  showmovementHightLight(): void {
    this.unReadMovement = true;
  }

  update(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this.allBtns.length) {
      this.updateByIndex(_loc1_);
      _loc1_++;
    }
  }

  setRoomState(): void {
    this._goChannelBtn.enable = false;
  }

  setShopState(): void {
    this.setBagEnable(false);
  }

  setStoreEnableFalse(): void {
    this.setBagEnable(false);
  }

  setStoreEnableTrue(): void {
    this.setBagEnable(true);
  }

  setAuctionHouseState(): void {
    this.setBagEnable(false);
  }

  updateByIndex(param1: number): void {
    param1 >>>= 0;
    if (!this._enabled) {
      this.setEnableByIndex(param1, false);
    }
    else if (param1 == 3) {
      this.updateTask();
    }
    else if (param1 == 2) {
      this.updateEmail();
    }
    else {
      this.setEnableByIndex(param1, true);
    }
  }

  updateTask(): void {
    if (this._unReadTask) {
      this._taskShineEffect.play();
    }
    else {
      this._taskShineEffect.stop();
    }
    this._goTaskBtn.enable = true;
    this.tipTask();
  }

  updateMovement(): void {
    this._goChannelBtn.enable = true;
  }

  updateEmail(): void {
    if (!this._goEmailBtn.enable) {
      return;
    }
    if (this._unReadEmail) {
      this._emailShineEffect.play();
    }
    else {
      this._emailShineEffect.stop();
    }
    this._goEmailBtn.enable = true;
  }

  __player(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  refresh(): void {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.BAG_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.BAG_OPEN_SHOW) && this.parent && this._goBagBtn.enable) {
        WeakGuildManager.Instance.showMainToolBarBtnOpen(Step.BAG_OPEN_SHOW, "trainer.posBarBag");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.IM_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.IM_SHOW) && this.parent && this._goFriendListBtn.enable) {
        WeakGuildManager.Instance.showMainToolBarBtnOpen(Step.IM_SHOW, "trainer.posBarIM");
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.SHOP_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.SHOP_SHOW_BAR) && this.parent && this._goShopBtn.enable) {
        WeakGuildManager.Instance.showMainToolBarBtnOpen(Step.SHOP_SHOW_BAR, "trainer.posBarShop");
      }
    }
  }

  setBagEnable(param1: boolean): void {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.BAG_OPEN)) {
      this._goBagBtn.enable = param1;
      KeyboardShortcutsManager.Instance.prohibitNewHandBag(true);
    }
    else {
      this._goBagBtn.enable = false;
      KeyboardShortcutsManager.Instance.prohibitNewHandBag(false);
    }
  }

  setFriendBtnEnable(param1: boolean): void {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.IM_OPEN)) {
      this._goFriendListBtn.enable = param1;
      KeyboardShortcutsManager.Instance.prohibitNewHandFriend(true);
    }
    else {
      this._goFriendListBtn.enable = false;
      KeyboardShortcutsManager.Instance.prohibitNewHandFriend(false);
    }
  }

  setShopBtnEnable(param1: boolean): void {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.SHOP_OPEN)) {
      this._goShopBtn.enable = param1;
    }
    else {
      this._goShopBtn.enable = false;
    }
  }

  setSupplyBtnEnable(param1: boolean): void {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.SHOP_OPEN)) {
      this._goSupplyBtn.enable = param1;
    }
    else {
      this._goSupplyBtn.enable = false;
    }
  }

  setEnableByIndex(param1: number, param2: boolean): void {
    param1 |= 0;
    if (param1 == 0) {
      this.setShopBtnEnable(param2);
    }
    else if (param1 == 1) {
      this.setBagEnable(param2);
    }
    else if (param1 == 4) {
      this.setFriendBtnEnable(param2);
    }
    else if (param1 == 8) {
      this.setSupplyBtnEnable(param2);
    }
    else {
      this.allBtns[param1] = param2;
    }
  }

  tipTask(): void {
    if (!WeakGuildManager.Instance.switchUserGuide || !PathManager.solveUserGuildEnable()) {
      return;
    }
    if (StateManager.currentStateType != StateType.MAIN && StateManager.currentStateType != StateType.MATCH_ROOM) {
      return;
    }
    if (NewHandContainer.Instance.hasArrow(ArrowType.HALL_BUILD) || NewHandContainer.Instance.hasArrow(ArrowType.HALL_STORE) || NewHandContainer.Instance.hasArrow(ArrowType.START_GAME)) {
      return;
    }
    NewHandContainer.Instance.clearArrowByID(ArrowType.CLICK_TASK);
    if (this._unReadTask && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.ACHIVED_THREE_QUEST)) {
      NewHandContainer.Instance.showArrow(ArrowType.CLICK_TASK, 0, "trainer.posClickTask", "asset.trainer.txtGetReward", "trainer.posClickTaskTxt", this);
    }
    else if (PlayerManager.Instance.Self.Grade < 3) {
      NewHandContainer.Instance.showArrow(ArrowType.CLICK_TASK, 0, "trainer.posClickTask", "asset.trainer.txtClickTask", "trainer.posClickTaskTxt", this);
    }
  }

  beforeUserGuide11(): void {
    this._bagEffectEnable = true;
  }

  beforeUserGuide31(): void {
    this._taskEffectEnable = true;
  }

  beforeUserGuide39(): void {
    this._returnEffectEnable = true;
  }

  checkUserGuideTask32(): boolean {
    this.unReadTask = false;
    return true;
  }

  checkUserGuideTask33(): boolean {
    if (!TaskManager.MainFrame.parent) {
      return true;
    }
    return false;
  }

  beforeUserGuide40(): void {
    this.unReadTask = true;
  }

  checkUserGuideTask41(): boolean {
    if (TaskManager.isAchieved(TaskManager.getQuestByID(1))) {
      return true;
    }
    return false;
  }

  checkUserGuideTask42(): boolean {
    if (!TaskManager.MainFrame.parent) {
      return true;
    }
    return false;
  }

  checkUserGuideTask47(): boolean {
    if (BagStore.instance.storeOpenAble) {
      return false;
    }
    return true;
  }

  checkUserGuideTask50(): boolean {
    if (TaskManager.isAchieved(TaskManager.getQuestByID(2))) {
      return true;
    }
    return false;
  }

  checkUserGuideTask51(): boolean {
    if (!TaskManager.MainFrame.parent) {
      return true;
    }
    return false;
  }

  checkUserGuide61(): boolean {
    if (TaskManager.MainFrame.parent) {
      return true;
    }
    if (StateManager.currentStateType != StateType.MATCH_ROOM) {
      return true;
    }
    return false;
  }

}
$class(MainToolBar, "ddt.view.MainToolBar", {
  fields(this: MainToolBar) {
    this._goSupplyBtn ??= null;
    this._goShopBtn ??= null;
    this._goBagBtn ??= null;
    this._goEmailBtn ??= null;
    this._goTaskBtn ??= null;
    this._goFriendListBtn ??= null;
    this._goSettingBtn ??= null;
    this._goChannelBtn ??= null;
    this._goReturnBtn ??= null;
    this._callBackFun ??= null;
    this._unReadEmail ??= false;
    this._unReadTask ??= false;
    this._enabled ??= false;
    this._unReadMovement ??= false;
    this._bagEffectEnable ??= false;
    this._taskEffectEnable ??= false;
    this._returnEffectEnable ??= false;
    this._boxContainer ??= null;
    this.allBtns ??= null;
    this._emailShineEffect ??= null;
    this._taskShineEffect ??= null;
    this._bagShineEffect ??= null;
    this._returnShineEffect ??= null;
  },
  describe: "a:backFunction:Function:writeonly;a:unReadEmail:Boolean:writeonly;a:unReadTask:Boolean:readwrite;a:unReadMovement:Boolean:readwrite;a:enabled:Boolean:writeonly",
});
