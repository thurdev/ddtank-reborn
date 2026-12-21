// Gerado de `trainer/view/TrainerGameView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { GameView } from "../../game/view/GameView";
import { GamePlayer } from "../../game/objects/GamePlayer";
import { TrainerWeapon } from "../../game/gametrainer/objects/TrainerWeapon";
import { TrainerEquip } from "../../game/gametrainer/objects/TrainerEquip";
import { Living } from "../../game/model/Living";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { StateType } from "../../ddt/states/StateType";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { HallStateView } from "../../hall/HallStateView";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { NewHandGuideManager } from "../controller/NewHandGuideManager";
import { NewHandQueue } from "../controller/NewHandQueue";
import { Step } from "../data/Step";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { GameInSocketOut } from "../../ddt/manager/GameInSocketOut";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { NewHandContainer } from "./NewHandContainer";
import { setTimeout } from "@ddt/flash/utils/functions";
import { GameManager } from "../../game/GameManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { AutoPropEffect } from "../../game/view/AutoPropEffect";
import { DictionaryEvent } from "../../road7th/data/DictionaryEvent";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ArrowType } from "../data/ArrowType";
import { Player } from "../../game/model/Player";
import { Point } from "@ddt/flash/geom/Point";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import type { BaseStateView } from "../../ddt/states/BaseStateView";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class TrainerGameView extends GameView {
  declare eatOffset: number;
  declare _player: GamePlayer;
  declare _shouldShowTurn: boolean;
  declare _locked: boolean;
  declare _picked: boolean;
  declare _count: number;
  declare _dieNum: number;
  declare _weapon: TrainerWeapon;
  declare _equip: TrainerEquip;
  declare bogu: Living;
  declare toolForPick: MovieClip;

  constructor() {
    super();
  }

  getType(): string {
    return StateType.TRAINER;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    var _loc3_: BaseLoader = null;
    super.enter(param1, param2);
    ChatManager.Instance.state = ChatManager.CHAT_TRAINER_STATE;
    ChatManager.Instance.view.visible = false;
    ChatManager.Instance.chatDisabled = true;
    this.setDefaultAngle();
    this.reset();
    this.checkUserGuid();
    if (!HallStateView.SoundLoaded) {
      _loc3_ = LoaderManager.Instance.creatLoader(PathManager.solveSoundSwf(), BaseLoader.MODULE_LOADER);
      _loc3_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onAudioLoadComplete"));
      LoaderManager.Instance.startLoad(_loc3_);
    }
  }

  __onAudioLoadComplete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onAudioLoadComplete"));
    if (param1.loader.isSuccess) {
      SoundManager.instance.setupAudioResource();
      HallStateView.SoundLoaded = true;
    }
  }

  reset(): void {
    this._shouldShowTurn = true;
    this._locked = false;
    this._picked = false;
    this._count = 0;
    this._dieNum = 0;
  }

  checkUserGuid(): void {
    if (NewHandGuideManager.Instance.mapID == 111) {
      NewHandQueue.Instance.push(new Step(Step.POP_MOVE, $m(this, "exeMoveUI"), $m(this, "preMoveUI")));
      NewHandQueue.Instance.push(new Step(Step.MOVE, $m(this, "exeMove"), $m(this, "preMove"), $m(this, "finMove")));
      NewHandQueue.Instance.push(new Step(Step.SPAWN, $m(this, "exeSpawn"), $m(this, "preSpawn"), null, 2000));
      NewHandQueue.Instance.push(new Step(Step.POP_TIP_ONE, $m(this, "exeTipOne"), $m(this, "preTipOne"), $m(this, "finTipOne")));
      NewHandQueue.Instance.push(new Step(Step.POP_ENERGY, $m(this, "exeEnergyUI"), $m(this, "preEnergyUI")));
      NewHandQueue.Instance.push(new Step(Step.BEAT_LIVING_RIGHT, $m(this, "exeBeatLivingRight"), $m(this, "preBeatLivingRight"), $m(this, "finBeatLivingRight")));
      NewHandQueue.Instance.push(new Step(Step.BEAT_LIVING_LEFT, $m(this, "exeBeatLivingLeft"), $m(this, "preBeatLivingLeft"), $m(this, "finBeatLivingLeft"), 4000));
      NewHandQueue.Instance.push(new Step(Step.PICK_ONE, $m(this, "exePickOne"), $m(this, "prePickOne"), $m(this, "finPickOne"), 1500));
    }
    else if (NewHandGuideManager.Instance.mapID == 112) {
      NewHandQueue.Instance.push(new Step(Step.PLAY_ONE_GLOW, $m(this, "exeOneGlow"), $m(this, "preOneGlow"), $m(this, "finOneGlow")));
      NewHandQueue.Instance.push(new Step(Step.POP_ANGLE, $m(this, "exeAngle"), $m(this, "preAngle"), $m(this, "finAngle")));
      NewHandQueue.Instance.push(new Step(Step.SPAWN_SMALL_BOGU, $m(this, "exeSmallBogu"), $m(this, "preSmallBogu"), $m(this, "finSmallBogu")));
      NewHandQueue.Instance.push(new Step(Step.SPAWN_BIG_BOGU, $m(this, "exeBigBogu"), $m(this, "preBigBogu"), $m(this, "finBigBogu"), 4000));
      NewHandQueue.Instance.push(new Step(Step.PICK_TEN, $m(this, "exePickTen"), $m(this, "prePickTen"), $m(this, "finPickTen"), 1500));
    }
    else if (NewHandGuideManager.Instance.mapID == 113) {
      NewHandQueue.Instance.push(new Step(Step.PICK_POWER_THREE, $m(this, "exePickPower"), $m(this, "prePickPower"), $m(this, "finPickPower"), 1500));
    }
    else if (NewHandGuideManager.Instance.mapID == 114) {
      NewHandQueue.Instance.push(new Step(Step.ARROW_THREE, $m(this, "exeArrowThree"), $m(this, "preArrowThree"), $m(this, "finArrowThree")));
      NewHandQueue.Instance.push(new Step(Step.ARROW_POWER, $m(this, "exeArrowPower"), $m(this, "preArrowPower"), $m(this, "finArrowPower"), 4000));
      NewHandQueue.Instance.push(new Step(Step.PICK_PLANE, $m(this, "exePickPlane"), $m(this, "prePickPlane"), $m(this, "finPickPlane"), 1500));
    }
    else if (NewHandGuideManager.Instance.mapID == 115) {
      NewHandQueue.Instance.push(new Step(Step.BEAT_JIANJIAO_BOGU, $m(this, "exeBeatJianjiaoBogu"), $m(this, "preBeatJianjiaoBogu"), $m(this, "finBeatJianjiaoBogu"), 4000));
      NewHandQueue.Instance.push(new Step(Step.PICK_TWO_TWENTY, $m(this, "exePickTwoTwenty"), $m(this, "prePickTwoTwenty"), $m(this, "finPickTwoTwenty"), 1500));
    }
    else if (NewHandGuideManager.Instance.mapID == 116) {
      NewHandQueue.Instance.push(new Step(Step.BEAT_ROBOT, $m(this, "exeBeatRobot"), $m(this, "preBeatRobot"), $m(this, "finBeatRobot"), 4000));
      NewHandQueue.Instance.push(new Step(Step.PICK_THREE_FOUR_FIVE, $m(this, "exePickThreeFourFive"), $m(this, "prePickThreeFourFive"), $m(this, "finPickThreeFourFive"), 1500));
    }
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__missionOver$TrainerGameView"));
  }

  leaving(param1: BaseStateView): void {
    super.leaving(param1);
    NewHandGuideManager.Instance.mapID = 0;
    this.disposeThis();
  }

  showAchieve(): void {
    var _loc1_: MovieClipWrapper = new MovieClipWrapper(ClassUtils.CreatInstance("game.trainer.achiveAsset"), true, true);
    PositionUtils.setPos(_loc1_.movie, "trainer.posAchieve");
    LayerManager.Instance.addToLayer(_loc1_.movie, LayerManager.GAME_TOP_LAYER, false);
  }

  __playerChange(param1: CrazyTankSocketEvent): void {
    if (this._locked) {
      this._map.lockFocusAt(PositionUtils.creatPoint("trainer.posLockFocus"));
    }
    if (this._shouldShowTurn) {
      super.__playerChange(param1);
      this._selfMarkBar.enabled = true;
    }
    else {
      this._selfMarkBar.enabled = false;
    }
    this.setPropBarClickEnable(true, true);
  }

  __shoot(param1: CrazyTankSocketEvent): void {
    super.__shoot(param1);
    if (this._locked) {
      this._map.releaseFocus();
    }
  }

  set shouldShowTurn(param1: boolean) {
    this._shouldShowTurn = param1;
  }

  skip(): void {
    GameInSocketOut.sendGameSkipNext(1);
  }

  enableSpace(param1: boolean): void {
    if (param1) {
      StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownSpace"), true);
      StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownSpace"), false);
    }
    else {
      StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownSpace"), true, 99);
      StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownSpace"), false, 99);
    }
  }

  enableLeftAndRight(param1: boolean): void {
    if (param1) {
      StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownLeftRight"), true);
      StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownLeftRight"), false);
    }
    else {
      StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownLeftRight"), true, 99);
      StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownLeftRight"), false, 99);
    }
  }

  enableUpAndDown(param1: boolean): void {
    if (param1) {
      StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownUpDown"), true);
      StageReferance.stage.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownUpDown"), false);
    }
    else {
      StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownUpDown"), true, 99);
      StageReferance.stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownUpDown"), false, 99);
    }
  }

  __keyDownSpace(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.SPACE) {
      param1.stopImmediatePropagation();
    }
  }

  __keyDownLeftRight(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.LEFT || param1.keyCode == Keyboard.RIGHT || param1.keyCode == 65 || param1.keyCode == 68) {
      param1.stopImmediatePropagation();
    }
  }

  __keyDownUpDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.UP || param1.keyCode == Keyboard.DOWN || param1.keyCode == 87 || param1.keyCode == 83) {
      param1.stopImmediatePropagation();
    }
  }

  preMoveUI(): void {
    this._selfMarkBar.enabled = false;
    this._map.smallMap.allowDrag = false;
    this.enableSpace(false);
    this.enableLeftAndRight(false);
    this.enableUpAndDown(false);
    this.setBarrierVisible(false);
    this.setPlayerThumbVisible(false);
    this.shouldShowTurn = false;
    this._player = $as(this._players.get(this._gameInfo.selfGamePlayer), GamePlayer);
    this._player.player.isAttacking = true;
    this._player.player.maxEnergy = 10000;
    this._gameInfo.selfGamePlayer.energy = 10000;
    NewHandContainer.Instance.showMovie("asset.trainer.mcMove");
    setTimeout($m(NewHandContainer.Instance, "showMovie"), 1000, "asset.trainer.leftKeyShineAsset", "trainer.posLeftKey");
  }

  exeMoveUI(): boolean {
    return true;
  }

  preMove(): void {
    this._weapon = new TrainerWeapon(100001);
    this._weapon.pos = PositionUtils.creatPoint("trainer1.posWeapon");
    this._player.map.addPhysical(this._weapon);
    this.enableLeftAndRight(true);
    GameManager.Instance.Current.selfGamePlayer.selfInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__playerPropChanged"), false, -1);
  }

  exeMove(): boolean {
    var _loc1_: MovieClipWrapper = null;
    var _loc2_: MovieClipWrapper = null;
    _loc1_ = null;
    _loc2_ = null;
    if (this._weapon) {
      if (this._player.pos.x - this._weapon.pos.x < 65) {
        GameInSocketOut.sendUpdatePlayStep("pickUpWeapon");
        _loc1_ = new MovieClipWrapper(ClassUtils.CreatInstance("asset.game.ghostPcikPropAsset"), true, true);
        _loc1_.addFrameScriptAt(12, $m(this, "headWeaponEffect"));
        SoundManager.instance.play("039");
        _loc1_.movie.y = this.eatOffset;
        this._player.addChild(_loc1_.movie);
        this._player.doAction(GameCharacter.HANDCLIP);
        this._weapon.dispose();
        this._weapon = null;
        NewHandContainer.Instance.hideMovie("asset.trainer.leftKeyShineAsset");
        NewHandContainer.Instance.showMovie("asset.trainer.rightKeyShineAsset", "trainer.posRightKey");
        this._equip = new TrainerEquip(100002);
        this._equip.pos = PositionUtils.creatPoint("trainer1.posEquip");
        this._player.map.addPhysical(this._equip);
      }
    }
    if (this._equip) {
      if (this._player.pos.x - this._equip.pos.x > -10) {
        GameInSocketOut.sendUpdatePlayStep("pickUpHat");
        _loc2_ = new MovieClipWrapper(ClassUtils.CreatInstance("asset.game.ghostPcikPropAsset"), true, true);
        _loc2_.addFrameScriptAt(12, $m(this, "headEquipEffect"));
        SoundManager.instance.play("039");
        _loc2_.movie.y = this.eatOffset;
        this._player.addChild(_loc2_.movie);
        this._player.doAction(GameCharacter.HANDCLIP);
        this._equip.dispose();
        this._equip = null;
        this.enableLeftAndRight(false);
      }
    }
    if (!this._weapon && !this._equip) {
      ++this._count;
    }
    return !this._weapon && !this._equip && this._count >= 55;
  }

  __playerPropChanged(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("WeaponID")) {
      this.setDefaultAngle();
    }
  }

  setDefaultAngle(): void {
    GameManager.Instance.Current.selfGamePlayer.manuallySetGunAngle(35);
  }

  headWeaponEffect(): void {
    this.headEffect(ComponentFactory.Instance.creatBitmap("asset.trainer.TrainerWeaponIcon"));
  }

  headEquipEffect(): void {
    var _loc1_: string = !!PlayerManager.Instance.Self.Sex ? "asset.trainer.TrainerManEquipIcon" : "asset.trainer.TrainerWomanEquipIcon";
    this.headEffect(ComponentFactory.Instance.creatBitmap(_loc1_));
  }

  headEffect(param1: DisplayObject): void {
    var _loc2_: AutoPropEffect = new AutoPropEffect(param1);
    PositionUtils.setPos(_loc2_, "trainer1.posHeadEffect");
    param1.width = 62;
    param1.height = 62;
    this._player.addChild(_loc2_);
  }

  finMove(): void {
    GameManager.Instance.Current.selfGamePlayer.selfInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__playerPropChanged"), false);
    NewHandContainer.Instance.hideMovie("asset.trainer.rightKeyShineAsset");
    NewHandContainer.Instance.hideMovie("asset.trainer.mcMove");
    this.showAchieve();
    this.setPlayerThumbVisible(true);
    SoundManager.instance.play("018");
  }

  preSpawn(): void {
    this._count = 0;
    this._gameInfo.livings.addEventListener(DictionaryEvent.ADD, $m(this, "__addBogu"));
    GameInSocketOut.sendUpdatePlayStep("createRightBogu");
  }

  exeSpawn(): boolean {
    if (this.bogu) {
      ++this._count;
    }
    return this.bogu && this._count >= 50;
  }

  preTipOne(): void {
    this._count = 0;
    NewHandContainer.Instance.showMovie("asset.trainer.mcBeatBoguAsset");
  }

  exeTipOne(): boolean {
    ++this._count;
    return this._count >= 106;
  }

  finTipOne(): void {
    NewHandContainer.Instance.hideMovie("asset.trainer.mcBeatBoguAsset");
  }

  preEnergyUI(): void {
    this._count = 0;
    NewHandContainer.Instance.showMovie("asset.trainer.mcEnergy");
    this.setEnergyVisible(true);
    this.shouldShowTurn = true;
    this.skip();
  }

  exeEnergyUI(): boolean {
    ++this._count;
    return this._count >= 25;
  }

  preBeatLivingRight(): void {
    this.enableSpace(true);
  }

  exeBeatLivingRight(): boolean {
    if (this.bogu && !this.bogu.isLiving) {
      this.enableLeftAndRight(true);
      return true;
    }
    return false;
  }

  finBeatLivingRight(): void {
    NewHandContainer.Instance.hideMovie("asset.trainer.mcEnergy");
    this.showAchieve();
    this.shouldShowTurn = false;
    this.skip();
    SoundManager.instance.play("018");
    this.disposeBogu();
  }

  preBeatLivingLeft(): void {
    this._count = 0;
    this.enableSpace(false);
    this.lockMap();
    this._gameInfo.livings.addEventListener(DictionaryEvent.ADD, $m(this, "__addBogu"));
    GameInSocketOut.sendUpdatePlayStep("createLeftBogu");
  }

  exeBeatLivingLeft(): boolean {
    if (this.bogu) {
      ++this._count;
    }
    if (this._count == 50) {
      NewHandContainer.Instance.showMovie("asset.trainer.mcBigEnergyAsset");
    }
    else if (this._count == 100) {
      this.shouldShowTurn = true;
      this.skip();
      this.enableSpace(true);
    }
    return this.bogu && !this.bogu.isLiving;
  }

  finBeatLivingLeft(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__missionOver$TrainerGameView"));
    NewHandContainer.Instance.hideMovie("asset.trainer.mcBigEnergyAsset");
    this._map.releaseFocus();
  }

  prePickOne(): void {
    this.showAchieve();
    this.creatToolForPick("asset.trainer.pickOneAsset");
  }

  exePickOne(): boolean {
    return this._picked;
  }

  finPickOne(): void {
    this.disposeToolForPick();
    SocketManager.Instance.out.syncWeakStep(Step.GAIN_ADDONE);
    this.disposeBogu();
  }

  __addBogu(param1: DictionaryEvent): void {
    this.bogu = $as(param1.data, Living);
  }

  disposeBogu(): void {
    this._gameInfo.livings.removeEventListener(DictionaryEvent.ADD, $m(this, "__addBogu"));
    this.bogu = null;
  }

  lockMap(): void {
    this._map.lockFocusAt(PositionUtils.creatPoint("trainer.posLockFocus"));
    this._locked = true;
  }

  preOneGlow(): void {
    this._count = 0;
    this.enableUpAndDown(true);
    NewHandContainer.Instance.showMovie("asset.trainer.getOne");
  }

  exeOneGlow(): boolean {
    ++this._count;
    return this._count >= 93;
  }

  finOneGlow(): void {
    NewHandContainer.Instance.hideMovie("asset.trainer.getOne");
  }

  preAngle(): void {
    NewHandContainer.Instance.showMovie("asset.trainer.mcAngle");
  }

  exeAngle(): boolean {
    return true;
  }

  finAngle(): void {
  }

  preSmallBogu(): void {
    this._gameInfo.livings.addEventListener(DictionaryEvent.ADD, $m(this, "__addBogu"));
    GameInSocketOut.sendUpdatePlayStep("createsmallbogu");
  }

  exeSmallBogu(): boolean {
    return this.bogu && !this.bogu.isLiving;
  }

  finSmallBogu(): void {
    this.disposeBogu();
    this.shouldShowTurn = false;
    this.skip();
  }

  preBigBogu(): void {
    this._gameInfo.livings.addEventListener(DictionaryEvent.ADD, $m(this, "__addBogu"));
    this._gameInfo.selfGamePlayer.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showArrow"));
    GameInSocketOut.sendUpdatePlayStep("createbigbogu");
    setTimeout($m(this, "showTurn"), 5000);
  }

  showTurn(): void {
    this.shouldShowTurn = true;
    this.skip();
  }

  exeBigBogu(): boolean {
    return this.bogu && !this.bogu.isLiving;
  }

  finBigBogu(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__missionOver$TrainerGameView"));
    this._gameInfo.selfGamePlayer.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showArrow"));
    NewHandContainer.Instance.hideMovie("asset.trainer.mcAngle");
  }

  prePickTen(): void {
    this.creatToolForPick("asset.trainer.pickTenAsset");
  }

  exePickTen(): boolean {
    return this._picked;
  }

  finPickTen(): void {
    this.disposeToolForPick();
    this.disposeBogu();
    SocketManager.Instance.out.syncWeakStep(Step.GAIN_TEN_PERSENT);
  }

  prePickPower(): void {
    this._gameInfo.livings.addEventListener(DictionaryEvent.ADD, $m(this, "__onAddLiving"));
  }

  __onAddLiving(param1: DictionaryEvent): void {
    this._gameInfo.livings.removeEventListener(DictionaryEvent.ADD, $m(this, "__onAddLiving"));
    this.bogu = $as(param1.data, Living);
    this.bogu.addEventListener(LivingEvent.DIE, $m(this, "__onLivingDie"));
  }

  __onLivingDie(param1: LivingEvent): void {
    //TrainStep.send(TrainStep.Step.GET_POW);
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__missionOver$TrainerGameView"));
    this.bogu.removeEventListener(LivingEvent.DIE, $m(this, "__onLivingDie"));
    setTimeout($m(this, "creatToolForPick"), 4000, "asset.trainer.getPowerThreeAsset");
  }

  exePickPower(): boolean {
    return this._picked;
  }

  finPickPower(): void {
    this.bogu = null;
    this.disposeToolForPick();
    SocketManager.Instance.out.syncWeakStep(Step.POWER_OPEN);
    SocketManager.Instance.out.syncWeakStep(Step.THREE_OPEN);
  }

  preArrowThree(): void {
    this._gameInfo.livings.addEventListener(DictionaryEvent.ADD, $m(this, "__add"));
    this._gameInfo.selfGamePlayer.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showThreeArrow"));
  }

  __add(param1: DictionaryEvent): void {
    var _loc2_: Living = $as(param1.data, Living);
    if (_loc2_.typeLiving == 5) {
      this.bogu = _loc2_;
    }
    else {
      _loc2_.addEventListener(LivingEvent.DIE, $m(this, "__die"));
    }
  }

  __die(param1: LivingEvent): void {
    ($as(param1.currentTarget, EventDispatcher)).removeEventListener(LivingEvent.DIE, $m(this, "__die"));
    ++this._dieNum;
  }

  exeArrowThree(): boolean {
    return this._dieNum >= 5;
  }

  finArrowThree(): void {
    this._gameInfo.selfGamePlayer.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showThreeArrow"));
  }

  preArrowPower(): void {
    this._gameInfo.selfGamePlayer.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showPowerArrow"));
    this._gameInfo.selfGamePlayer.addEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__showPowerArrow"));
  }

  exeArrowPower(): boolean {
    return this.bogu && !this.bogu.isLiving;
  }

  finArrowPower(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__missionOver$TrainerGameView"));
    this._gameInfo.livings.removeEventListener(DictionaryEvent.ADD, $m(this, "__add"));
    this._gameInfo.selfGamePlayer.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showPowerArrow"));
    this._gameInfo.selfGamePlayer.removeEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__showPowerArrow"));
  }

  prePickPlane(): void {
    this.creatToolForPick("asset.trainer.pickPlaneAsset");
  }

  exePickPlane(): boolean {
    return this._picked;
  }

  finPickPlane(): void {
    //TrainStep.send(TrainStep.Step.COLLECT_PLANE);
    this.bogu = null;
    this.disposeToolForPick();
    SocketManager.Instance.out.syncWeakStep(Step.PLANE_OPEN);
  }

  __showThreeArrow(param1: LivingEvent): void {
    if (this._gameInfo.selfGamePlayer.isAttacking) {
      NewHandContainer.Instance.showArrow(ArrowType.TIP_THREE, -90, "trainer.posTipThree");
    }
    else {
      NewHandContainer.Instance.clearArrowByID(-1);
    }
  }

  __showPowerArrow(param1: LivingEvent): void {
    if (this._gameInfo.selfGamePlayer.isAttacking) {
      if (this._gameInfo.selfGamePlayer.dander >= Player.TOTAL_DANDER) {
        NewHandContainer.Instance.showArrow(ArrowType.TIP_POWER, -30, "trainer.posTipPower");
      }
    }
    else {
      NewHandContainer.Instance.clearArrowByID(-1);
    }
  }

  __showArrow(param1: LivingEvent): void {
    if (this._gameInfo.selfGamePlayer.isAttacking) {
      NewHandContainer.Instance.showArrow(ArrowType.TIP_ONE, -90, "trainer.posTipOne");
    }
    else {
      NewHandContainer.Instance.clearArrowByID(-1);
    }
  }

  preBeatJianjiaoBogu(): void {
    this._gameInfo.livings.addEventListener(DictionaryEvent.ADD, $m(this, "__addJianjiaoBogu"));
    setTimeout($m(this, "__dungeonVisibleChanged"), 5500, null);
  }

  __addJianjiaoBogu(param1: DictionaryEvent): void {
    var _loc2_: Living = $as(param1.data, Living);
    if (_loc2_.typeLiving == 5) {
      this._gameInfo.livings.removeEventListener(DictionaryEvent.ADD, $m(this, "__addJianjiaoBogu"));
      this.bogu = _loc2_;
    }
  }

  exeBeatJianjiaoBogu(): boolean {
    return this.bogu && !this.bogu.isLiving;
  }

  finBeatJianjiaoBogu(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__missionOver$TrainerGameView"));
  }

  prePickTwoTwenty(): void {
    this.creatToolForPick("asset.trainer.pickTwoTwentyAsset");
  }

  exePickTwoTwenty(): boolean {
    return this._picked;
  }

  finPickTwoTwenty(): void {
    //TrainStep.send(TrainStep.Step.GET_ADD_HARMTWO);
    this.bogu = null;
    this.disposeToolForPick();
    SocketManager.Instance.out.syncWeakStep(Step.TWO_OPEN);
    SocketManager.Instance.out.syncWeakStep(Step.TWENTY_OPEN);
  }

  preBeatRobot(): void {
    this._gameInfo.livings.addEventListener(DictionaryEvent.ADD, $m(this, "__addRobot"));
  }

  __addRobot(param1: DictionaryEvent): void {
    var _loc2_: Living = $as(param1.data, Living);
    if (_loc2_.typeLiving == 5) {
      this._gameInfo.livings.removeEventListener(DictionaryEvent.ADD, $m(this, "__addRobot"));
      this.bogu = _loc2_;
    }
  }

  exeBeatRobot(): boolean {
    return this.bogu && !this.bogu.isLiving;
  }

  finBeatRobot(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__missionOver$TrainerGameView"));
  }

  prePickThreeFourFive(): void {
    this.creatToolForPick("asset.trainer.pickThreeFourFiveAsset");
  }

  exePickThreeFourFive(): boolean {
    return this._picked;
  }

  finPickThreeFourFive(): void {
    //TrainStep.send(TrainStep.Step.GET_ADD_HARMTHREE);
    this.bogu = null;
    this.disposeToolForPick();
    SocketManager.Instance.out.syncWeakStep(Step.THIRTY_OPEN);
    SocketManager.Instance.out.syncWeakStep(Step.FORTY_OPEN);
    SocketManager.Instance.out.syncWeakStep(Step.FIFTY_OPEN);
  }

  __missionOver$TrainerGameView(param1: CrazyTankSocketEvent): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.MISSION_OVE, $m(this, "__missionOver$TrainerGameView"));
    NewHandQueue.Instance.dispose();
    NewHandContainer.Instance.hideMovie("-1");
    NewHandContainer.Instance.clearArrowByID(-1);
  }

  exeBeatBogu(): boolean {
    return this.bogu && !this.bogu.isLiving;
  }

  creatToolForPick(param1: string): void {
    var _loc2_: Point = null;
    _loc2_ = null;
    _loc2_ = this._map.localToGlobal(new Point(this.bogu.pos.x, this.bogu.pos.y));
    this.toolForPick = $as(ClassUtils.CreatInstance(param1), MovieClip);
    this.toolForPick.buttonMode = true;
    this.toolForPick.addEventListener(MouseEvent.CLICK, $m(this, "__pickTool"));
    this.toolForPick.x = _loc2_.x;
    this.toolForPick.y = _loc2_.y;
    this.toolForPick.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.toolForPick.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    LayerManager.Instance.addToLayer(this.toolForPick, LayerManager.GAME_DYNAMIC_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
    SoundManager.instance.play("156");
  }

  disposeToolForPick(): void {
    ObjectUtils.disposeObject(this.toolForPick);
    this.toolForPick.removeEventListener(MouseEvent.CLICK, $m(this, "__pickTool"));
    this.toolForPick.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.toolForPick.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
    this.toolForPick = null;
    this._picked = false;
  }

  __outHandler(param1: MouseEvent): void {
    this.toolForPick.filters = null;
  }

  __overHandler(param1: MouseEvent): void {
    this.toolForPick.filters = [new GlowFilter(16737792, 1, 30, 30, 2)];
  }

  __pickTool(param1: MouseEvent): void {
    this._picked = true;
    SoundManager.instance.play("008");
    SoundManager.instance.play("157");
  }

  disposeThis(): void {
    this.enableLeftAndRight(true);
    this.enableUpAndDown(true);
    this.enableSpace(true);
    this._player = null;
    this.bogu = null;
    if (this._weapon) {
      this._weapon.dispose();
      this._weapon = null;
    }
    if (this._equip) {
      this._equip.dispose();
      this._equip = null;
    }
  }

}
$class(TrainerGameView, "trainer.view.TrainerGameView", {
  fields(this: TrainerGameView) {
    this.eatOffset = -10;
    this._player ??= null;
    this._shouldShowTurn ??= false;
    this._locked ??= false;
    this._picked ??= false;
    this._count ??= 0;
    this._dieNum ??= 0;
    this._weapon ??= null;
    this._equip ??= null;
    this.bogu ??= null;
    this.toolForPick ??= null;
  },
  describe: "a:shouldShowTurn:Boolean:writeonly",
});
