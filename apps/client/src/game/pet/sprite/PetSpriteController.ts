// Gerado de `pet/sprite/PetSpriteController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PetSprite } from "./PetSprite";
import { PetSpriteModel } from "./PetSpriteModel";
import { Timer } from "@ddt/flash/utils/Timer";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { FarmModelController } from "../../farm/FarmModelController";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import { Helpers } from "../../ddt/utils/Helpers";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { PetInfo } from "../date/PetInfo";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import type { FieldVO } from "../../farm/modelx/FieldVO";

export class PetSpriteController extends EventDispatcher {
  declare _petSprite: PetSprite;
  declare _petModel: PetSpriteModel;
  declare _isShown: boolean;
  declare _loopTimer: Timer;
  declare _loopIntervalTime: number;
  declare _queue: PetMessage[];
  declare _checkTimer: Timer;
  declare _hasBeenSetup: boolean;

  static readonly DEFAULT_SHOW_TIME: number = 5000;
  static readonly CHECK_TIME: number = 30 * 1000;
  static _instance: PetSpriteController = null;
  static readonly ACTION: any[] = ["walkA", "walkB", "standA", "bsetC"];

  constructor(param1: SingletonEnforcer) {
    super();
    $init(this);
    this._petModel = new PetSpriteModel();
  }

  static get Instance(): PetSpriteController {
    if (!PetSpriteController._instance) {
      PetSpriteController._instance = new PetSpriteController(new SingletonEnforcer());
    }
    return PetSpriteController._instance;
  }

  setup(): void {
    if (this._hasBeenSetup) {
      return;
    }
    if (!this.canInitPetSprite()) {
      PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onGradeChanged"));
      return;
    }
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onGradeChanged"));
    this._hasBeenSetup = true;
    this.init();
    this.initEvent();
    this._checkTimer = new Timer(PetSpriteController.CHECK_TIME);
    this._checkTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onCheckTimer"));
    this._checkTimer.start();
    ChatManager.Instance.output.openPetSprite(PlayerManager.Instance.Self.pets.length > 0);
    this._petModel.petSwitcher = true;
    this.enableChatViewPetSwitcher(PlayerManager.Instance.Self.currentPet != null);
    this._loopTimer = new Timer(this._loopIntervalTime);
    this._loopTimer.addEventListener(TimerEvent.TIMER, $m(this, "__messageLoop"));
    if (PlayerManager.Instance.Self.pets.length > 0 && !PlayerManager.Instance.Self.currentPet) {
      SocketManager.Instance.out.sendPetFightUnFight(PlayerManager.Instance.Self.pets.get(0).Place);
    }
    else if (PlayerManager.Instance.Self.pets.length > 0 && PlayerManager.Instance.Self.currentPet) {
      SocketManager.Instance.out.sendPetFightUnFight(PlayerManager.Instance.Self.currentPet.Place);
    }
  }

  __onGradeChanged(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("Grade")) {
      if (this.canInitPetSprite()) {
        this.setup();
      }
    }
  }

  __onCheckTimer(param1: TimerEvent): void {
    this.checkMessageQueue();
    this.checkHunger();
    this.checkFarmCrop();
  }

  checkFarmCropRipe(): boolean {
    return this.checkFarmCrop();
  }

  checkFarmCrop(): boolean {
    var _loc3_: FieldVO = null;
    var _loc1_: boolean = false;
    var _loc2_: FieldVO[] = FarmModelController.instance.model.selfFieldsInfo;
    for (_loc3_ of $each(_loc2_)) {
      if (_loc3_.plantGrownPhase == 2) {
        _loc1_ = true;
        break;
      }
    }
    if (_loc1_) {
      this.say(LanguageMgr.GetTranslation("ddt.pets.hasCropMature"), true, 1, "walkA");
    }
    return _loc1_;
  }

  checkMessageQueue(): void {
    var _loc1_: PetMessage = null;
    if (this._isShown || !this.canShowPetSprite()) {
      return;
    }
    while (this.hasMessageInQueue()) {
      _loc1_ = this._queue[0];
      if (!(!_loc1_.isAlwaysShow && !this._petModel.petSwitcher)) {
        this.showNextMessage();
      }
      this._queue.pop();
    }
  }

  get model(): PetSpriteModel {
    return this._petModel;
  }

  switchPetSprite(param1: boolean): void {
    if (param1 && this._petSprite.petSpriteLand && this.canShowPetSprite()) {
      this._petSprite.petSpriteLand.gotoAndPlay(1);
    }
    else if (this._petSprite && this._petSprite.petSpriteLand) {
      this._petSprite.petNotMove();
    }
    this._petModel.petSwitcher = param1;
    if (!this.canInitPetSprite()) {
      return;
    }
    if (param1) {
      this.say("");
    }
    else {
      this.hidePetSprite(false, false);
      this._queue.length = 0;
    }
  }

  canInitPetSprite(): boolean {
    return PlayerManager.Instance.Self.Grade >= ServerConfigManager.instance.minOpenPetSystemLevel;
  }

  get petSwitcher(): boolean {
    return this._petModel.petSwitcher;
  }

  generatePetMovie(): void {
    if (!this._petModel.petSwitcher) {
      return;
    }
    var _loc1_: string = Helpers.randomPick(PetSpriteController.ACTION);
    if (_loc1_ == "walkB") {
      this.say(LanguageMgr.GetTranslation("ddt.pets.pose1"), true, 1, _loc1_);
      this._petSprite.petMove();
    }
    else if (_loc1_ == "walkA") {
      this.say(LanguageMgr.GetTranslation("ddt.pets.pose2"), true, 1, _loc1_);
      this._petSprite.petMove();
    }
    else if (_loc1_ == "bsetC") {
      this._petSprite.petNotMove();
      this.say("", false, -1, _loc1_);
    }
    else {
      this._petSprite.petNotMove();
      this.say(LanguageMgr.GetTranslation("ddt.pets.pose3"), true, 1, _loc1_);
    }
  }

  init(): void {
    this._petSprite = ComponentFactory.Instance.creatCustomObject("petSprite.PetSprite", [this._petModel, this]);
  }

  initEvent(): void {
    this._petModel.addEventListener(PetSpriteModel.CURRENT_PET_CHANGED, $m(this, "__onCurrentPetChanged"));
  }

  __onCurrentPetChanged(param1: Event): void {
    this._petSprite.updatePet();
    if (this._petModel.currentPet) {
      this.generatePetMovie();
    }
    else {
      this._queue.length = 0;
      this.hidePetSprite(true, false);
      this.enableChatViewPetSwitcher(false);
    }
    this._petSprite.petNotMove();
    this.checkHunger();
  }

  checkHunger(): void {
    if (this._petModel.currentPet && Number(this._petModel.currentPet.Hunger) / PetInfo.FULL_MAX_VALUE < 0.8) {
      this.say(LanguageMgr.GetTranslation("ddt.pets.hungerMsg"), true, 1, PetSprite.HUNGER);
      this._petSprite.petNotMove();
    }
  }

  checkGP(): void {
  }

  showPetSprite(param1: boolean = false, param2: boolean = false): void {
    if (!this.canShowPetSprite() || !this._petModel.currentPet || !this._petSprite || !this._petModel.currentPet.assetReady || this._isShown) {
      if (!this._petModel.currentPet) {
        this.dispatchEvent(new Event(Event.CLOSE));
      }
      return;
    }
    if (!this._petModel.petSwitcher && !param2) {
      return;
    }
    if (this._petModel.currentPet && Number(this._petModel.currentPet.Hunger) / PetInfo.FULL_MAX_VALUE < 0.5) {
      SocketManager.Instance.out.sendPetFightUnFight(PlayerManager.Instance.Self.currentPet.Place, false);
      this.dispatchEvent(new Event(Event.CLOSE));
      return;
    }
    LayerManager.Instance.addToLayer(this._petSprite, LayerManager.GAME_UI_LAYER, false, 0, false);
    LayerManager.Instance.addToLayer(this._petSprite.petSpriteLand, LayerManager.GAME_UI_LAYER, false, 0, false);
    this._petSprite.petSpriteLand.gotoAndPlay(0);
    if (this._petModel.currentPet.Level < 50) {
      PositionUtils.setPos(this._petSprite, "petSprite.PetSprite.pet1Pos");
    }
    else {
      PositionUtils.setPos(this._petSprite, "petSprite.PetSprite.pet2Pos");
    }
    this._isShown = true;
    if (!param1) {
      this.enableChatViewPetSwitcher(false);
      this._petSprite.playAnimation(PetSprite.APPEAR, $m(this, "afterAppear"));
    }
    else {
      this._petSprite.playAnimation("walkA");
      this.enableChatViewPetSwitcher(true);
      this._loopTimer.start();
    }
  }

  afterAppear(): void {
    this._loopTimer.reset();
    this._loopTimer.start();
    this.enableChatViewPetSwitcher(true);
  }

  __messageLoop(param1: TimerEvent): void {
    if (!this._petModel.petSwitcher && this._isShown) {
      this.hidePetSprite(true, false);
      return;
    }
    if (!this.hasMessageInQueue()) {
      this.generatePetMovie();
    }
    this.showNextMessage();
  }

  hidePetSprite(param1: boolean = false, param2: boolean = true): void {
    if (!this._petSprite) {
      return;
    }
    if (param2 && this.showNextMessage()) {
      return;
    }
    this._loopTimer.stop();
    this._petSprite.hideMessageText();
    if (param1) {
      this._petSprite.playAnimation("walkA");
      this.removePetSprite();
    }
    else {
      this.enableChatViewPetSwitcher(false);
      this._petSprite.playAnimation(PetSprite.DISAPPEAR, $m(this, "removePetSprite"));
    }
  }

  removePetSprite(): void {
    if (this._petSprite.petSpriteLand && !this._petModel.petSwitcher) {
      this._petSprite.petSpriteLand.gotoAndPlay("out");
    }
    else if (this._petSprite.petSpriteLand) {
      DisplayUtils.removeDisplay(this._petSprite.petSpriteLand);
    }
    DisplayUtils.removeDisplay(this._petSprite);
    this._isShown = false;
    if (this._petModel.currentPet != null) {
      this.enableChatViewPetSwitcher(true);
    }
  }

  canShowPetSprite(): boolean {
    var _loc1_: string = StateManager.currentStateType;
    if (_loc1_ == StateType.MAIN || _loc1_ == StateType.ROOM_LIST || _loc1_ == StateType.DUNGEON_LIST || _loc1_ == StateType.MATCH_ROOM || _loc1_ == StateType.DUNGEON_ROOM) {
      this.enableChatViewPetSwitcher(this._petModel.currentPet != null);
      ChatManager.Instance.output.PetSpriteSwitchVisible(true);
      return true;
    }
    ChatManager.Instance.output.PetSpriteSwitchVisible(false);
    return false;
  }

  enableChatViewPetSwitcher(param1: boolean): void {
    ChatManager.Instance.output.enablePetSpriteSwitcher(param1);
  }

  showNextMessage(): boolean {
    if (!this._petModel.currentPet || !this.hasMessageInQueue() || !this.canShowPetSprite()) {
      return false;
    }
    var _loc1_: PetMessage = this._queue.pop();
    if (this._isShown) {
      this._petSprite.playAnimation(_loc1_.action);
    }
    else {
      this.showPetSprite(false, _loc1_.isAlwaysShow);
    }
    if (_loc1_.type == 1) {
      this._petSprite.say(_loc1_.msg);
    }
    else if (_loc1_.type == -1) {
      this._petSprite.hideMessageText();
    }
    return true;
  }

  say(param1: string, param2: boolean = false, param3: number = -1, param4: string = "born3"): void {
    param3 |= 0;
    if (this._isShown || !this.canShowPetSprite()) {
      if (this._petModel.petSwitcher || param2) {
        this._queue.push(new PetMessage(param3, param4, param1, param2));
      }
    }
    else {
      if (param4 == PetSprite.HUNGER) {
        this.showPetSprite(true, true);
        this._petSprite.playAnimation(PetSprite.HUNGER);
      }
      else {
        this.showPetSprite(param3 == 1, param2);
      }
      if (param3 == 1) {
        this._petSprite.say(param1);
      }
    }
  }

  hasMessageInQueue(): boolean {
    return this._queue.length > 0;
  }

  get petSprite(): PetSprite {
    return this._petSprite;
  }

  set petSprite(param1: PetSprite) {
    this._petSprite = param1;
  }

}
$class(PetSpriteController, "pet.sprite.PetSpriteController", {
  fields(this: PetSpriteController) {
    this._petSprite ??= null;
    this._petModel ??= null;
    this._isShown = false;
    this._loopTimer ??= null;
    this._loopIntervalTime = 5000;
    this._queue ??= null;
    this._checkTimer ??= null;
    this._hasBeenSetup = false;
    this._queue = [];
  },
  describe: "a:model:pet.sprite::PetSpriteModel:readonly;a:petSwitcher:Boolean:readonly;a:petSprite:pet.sprite::PetSprite:readwrite",
});

class SingletonEnforcer {
  constructor() {
    $init(this);
  }

}
$class(SingletonEnforcer, "pet.sprite.SingletonEnforcer");

class PetMessage {
  declare type: number;
  declare action: string;
  declare msg: string;
  declare isAlwaysShow: boolean;

  constructor(param1: number, param2: string, param3: string, param4: boolean) {
    param1 |= 0;
    $init(this);
    this.type = param1;
    this.action = param2;
    this.msg = param3;
    this.isAlwaysShow = param4;
  }

}
$class(PetMessage, "pet.sprite.PetMessage", {
  fields(this: PetMessage) {
    this.type ??= 0;
    this.action ??= null;
    this.msg ??= null;
    this.isAlwaysShow ??= false;
  },
  describe: "v:type:int;v:action:String;v:msg:String;v:isAlwaysShow:Boolean",
});
