// Gerado de `game/view/control/LiveState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ControlState } from "./ControlState";
import { ArrowView } from "../arrow/ArrowView";
import { EnergyView } from "../EnergyView";
import { ToolStripView } from "../tool/ToolStripView";
import { PetSkillBar } from "../prop/PetSkillBar";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FightControlBar } from "./FightControlBar";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { RoomManager } from "../../../room/RoomManager";
import { FightPropEevnt } from "../../../ddt/events/FightPropEevnt";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { SharedEvent } from "../../../ddt/events/SharedEvent";
import { FightPropMode } from "../../../ddt/data/FightPropMode";
import { GameManager } from "../../GameManager";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { NewHandGuideManager } from "../../../trainer/controller/NewHandGuideManager";
import { setTimeout } from "@ddt/flash/utils/functions";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { Player } from "../../model/Player";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { MovieClipWrapper } from "../../../road7th/utils/MovieClipWrapper";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { CustomPropBar } from "../prop/CustomPropBar";
import type { RightPropBar } from "../prop/RightPropBar";
import type { WeaponPropBar } from "../prop/WeaponPropBar";
import type { GameInfo } from "../../model/GameInfo";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { Point } from "@ddt/flash/geom/Point";
import type { Event } from "@ddt/flash/events/Event";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class LiveState extends ControlState {
  declare _arrow: ArrowView;
  declare _energy: EnergyView;
  declare _customPropBar: CustomPropBar;
  declare _tool: ToolStripView;
  declare _rightPropBar: RightPropBar;
  declare _weaponPropBar: WeaponPropBar;
  declare _gameInfo: GameInfo;
  declare _petSkill: PetSkillBar;
  declare _petSkillIsShowBtn: BaseButton;
  declare _petSkillBtnCurrentFrame: number;
  declare _petSkillIsShowBtnTopY: number;

  constructor(param1: LocalPlayer) {
    super(param1);
  }

  configUI(): void {
    var _loc2_: Point = null;
    var _loc3_: Point = null;
    var _loc1_: Point = null;
    _loc2_ = null;
    _loc3_ = null;
    this._arrow = new ArrowView(this._self);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("asset.game.ArrowViewPos");
    this._arrow.x = _loc1_.x;
    this._arrow.y = _loc1_.y;
    this.addChild(this._arrow);
    this._energy = new EnergyView(this._self);
    _loc2_ = ComponentFactory.Instance.creatCustomObject("asset.game.energyPos");
    this._energy.x = _loc2_.x;
    this._energy.y = _loc2_.y;
    this.addChild(this._energy);
    this._customPropBar = ComponentFactory.Instance.creatCustomObject("LiveCustomPropBar", [this._self, FightControlBar.LIVE]);
    this.addChild(this._customPropBar);
    if (this._self.currentPet) {
      this._petSkill = new PetSkillBar(this._self);
      PositionUtils.setPos(this._petSkill, "asset.game.petskillBarPos");
      if (this._gameInfo.mapIndex != 1405) {
        this.addChild(this._petSkill);
      }
      this._petSkillIsShowBtn = ComponentFactory.Instance.creatComponentByStylename("game.petSkillBarIsShowBtn");
      (this._petSkillIsShowBtn.backgound as MovieClip).gotoAndStop(1);
      this._petSkillBtnCurrentFrame = 1;
      this._petSkillIsShowBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onPetSillIsShowBtnClick"));
      this._petSkillIsShowBtn.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onPetSillIsShowBtnOver"));
      this._petSkillIsShowBtn.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onPetSillIsShowBtnOut"));
      this._petSkillIsShowBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onPetSillIsShowBtnMousedown"));
      if (this._gameInfo.mapIndex != 1405) {
        this.addChild(this._petSkillIsShowBtn);
      }
      this._petSkillIsShowBtnTopY = this._petSkillIsShowBtn.y;
    }
    this._weaponPropBar = ComponentFactory.Instance.creatCustomObject("WeaponPropBar", [this._self]);
    this.addChild(this._weaponPropBar);
    this._tool = new ToolStripView();
    _loc3_ = ComponentFactory.Instance.creatCustomObject("asset.game.toolPos");
    this._tool.x = _loc3_.x;
    this._tool.y = _loc3_.y;
    this.addChild(this._tool);
    this._rightPropBar = ComponentFactory.Instance.creatCustomObject("RightPropBar", [this._self, this]);
    this.setPropBarVisible();
    super.configUI();
  }

  __onPetSillIsShowBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._petSkill.visible) {
      this._petSkillBtnCurrentFrame = 2;
      this._petSkill.visible = false;
      if (this._customPropBar) {
        this._petSkillIsShowBtn.y = this._customPropBar.y - this._petSkillIsShowBtn.height - 27;
      }
    }
    else {
      this._petSkillBtnCurrentFrame = 1;
      this._petSkill.visible = true;
      this._petSkillIsShowBtn.y = this._petSkillIsShowBtnTopY;
    }
    (this._petSkillIsShowBtn.backgound as MovieClip).gotoAndStop(this._petSkillBtnCurrentFrame);
  }

  __onPetSillIsShowBtnOver(param1: MouseEvent): void {
    (this._petSkillIsShowBtn.backgound as MovieClip).gotoAndStop(this._petSkillBtnCurrentFrame);
  }

  __onPetSillIsShowBtnOut(param1: MouseEvent): void {
    (this._petSkillIsShowBtn.backgound as MovieClip).gotoAndStop(this._petSkillBtnCurrentFrame);
  }

  __onPetSillIsShowBtnMousedown(param1: MouseEvent): void {
  }

  setPropBarVisible(): void {
    if (this._rightPropBar) {
      if (RoomManager.Instance.current.gameMode == 8) {
        this._rightPropBar.hidePropBar();
      }
    }
  }

  addEvent(): void {
    this._tool.addEventListener(FightPropEevnt.MODECHANGED, $m(this, "__propBarModeChanged"));
    SharedManager.Instance.addEventListener(SharedEvent.TRANSPARENTCHANGED, $m(this, "__transparentChanged"));
    super.addEvent();
  }

  __transparentChanged(param1: Event): void {
    if (SharedManager.Instance.propTransparent) {
      this._arrow.alpha = 0.5;
      this._energy.alpha = 0.5;
      if (this._customPropBar) {
        this._customPropBar.alpha = 0.5;
      }
      this._weaponPropBar.alpha = 0.5;
      if (this._petSkill) {
        this._petSkill.alpha = 0.5;
      }
      this._tool.alpha = 0.5;
      if (this._petSkillIsShowBtn) {
        this._petSkillIsShowBtn.alpha = 0.5;
      }
    }
    else {
      this._arrow.alpha = 1;
      if (this._petSkill) {
        this._petSkill.alpha = 1;
      }
      this._energy.alpha = 1;
      if (this._customPropBar) {
        this._customPropBar.alpha = 1;
      }
      this._weaponPropBar.alpha = 1;
      this._tool.alpha = 1;
      if (this._petSkillIsShowBtn) {
        this._petSkillIsShowBtn.alpha = 1;
      }
    }
  }

  removeEvent(): void {
    if (this._tool) {
      this._tool.removeEventListener(FightPropEevnt.MODECHANGED, $m(this, "__propBarModeChanged"));
    }
    SharedManager.Instance.removeEventListener(SharedEvent.TRANSPARENTCHANGED, $m(this, "__transparentChanged"));
    super.removeEvent();
  }

  __propBarModeChanged(param1: FightPropEevnt): void {
    if (!this._rightPropBar.parent) {
      return;
    }
    if (SharedManager.Instance.propLayerMode == FightPropMode.HORIZONTAL) {
      this._rightPropBar.setMode(FightPropMode.VERTICAL);
      this._tool.setMode(FightPropMode.VERTICAL);
      SharedManager.Instance.propLayerMode = FightPropMode.VERTICAL;
    }
    else {
      this._rightPropBar.setMode(FightPropMode.HORIZONTAL);
      this._tool.setMode(FightPropMode.HORIZONTAL);
      SharedManager.Instance.propLayerMode = FightPropMode.HORIZONTAL;
    }
    SoundManager.instance.play("008");
  }

  enter(param1: DisplayObjectContainer): void {
    if (this._customPropBar) {
      this._customPropBar.enter();
      if (!this.contains(this._customPropBar)) {
        this.addChild(this._customPropBar);
      }
    }
    this._weaponPropBar.enter();
    if (!this.contains(this._weaponPropBar) && GameManager.Instance.Current.mapIndex != 1405) {
      this.addChild(this._weaponPropBar);
    }
    this._energy.enter();
    this._arrow.enter();
    this._rightPropBar.setup(param1);
    this._rightPropBar.enter();
    this._gameInfo = GameManager.Instance.Current;
    if (WeakGuildManager.Instance.switchUserGuide) {
      this.loadWeakGuild();
    }
    this.__transparentChanged(null);
    super.enter(param1);
  }

  leaving(param1: Function = null): void {
    if (this._customPropBar) {
      this._customPropBar.leaving();
    }
    if (this._rightPropBar) {
      this._rightPropBar.leaving();
    }
    if (this._weaponPropBar) {
      this._weaponPropBar.leaving();
    }
    if (this._energy) {
      this._energy.leaving();
    }
    if (this._arrow) {
      this._arrow.leaving();
    }
    super.leaving(param1);
  }

  tweenIn(): void {
    this.y = 600;
    TweenLite.to(this, 0.3, { "y": 498 });
  }

  loadWeakGuild(): void {
    this.setWeaponPropVisible(PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_OPEN));
    this._tool.setDanderEnable(PlayerManager.Instance.Self.IsWeakGuildFinish(Step.POWER_OPEN));
    if (NewHandGuideManager.Instance.mapID == 111) {
      this.setArrowVisible(false);
      this.setEnergyVisible(false);
      this.setSelfPropBarVisible(false);
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAIN_TEN_PERSENT)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.USE_TEN_PERSENT_TIP)) {
        setTimeout($m(this, "propOpenShow"), 2000, "asset.trainer.getAddTenPercent");
        this._gameInfo.selfGamePlayer.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showTenPersentArrow"));
        SocketManager.Instance.out.syncWeakStep(Step.USE_TEN_PERSENT_TIP);
      }
    }
    else {
      this.setRightPropVisible(false, 7);
    }
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAIN_ADDONE)) {
      this.setRightPropVisible(false, 2);
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.THREE_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.THREE_SHOW)) {
        setTimeout($m(this, "propOpenShow"), 2000, "asset.trainer.getPowerThree");
        if (NewHandGuideManager.Instance.mapID != 114) {
          this._gameInfo.selfGamePlayer.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showThreeArrow"));
        }
        SocketManager.Instance.out.syncWeakStep(Step.THREE_SHOW);
        SocketManager.Instance.out.syncWeakStep(Step.POWER_SHOW);
      }
    }
    else {
      this.setRightPropVisible(false, 1);
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.POWER_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.POWER_TIP)) {
        if (NewHandGuideManager.Instance.mapID != 114) {
          this._gameInfo.selfGamePlayer.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__onDander"));
          this._gameInfo.selfGamePlayer.addEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__onDander"));
        }
        SocketManager.Instance.out.syncWeakStep(Step.POWER_TIP);
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_SHOW)) {
      setTimeout($m(this, "propOpenShow"), 2000, "asset.trainer.getPlane");
      SocketManager.Instance.out.syncWeakStep(Step.PLANE_SHOW);
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.HP_PROP_OPEN) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.ZXC_TIP)) {
      if (PlayerManager.Instance.Self.FightBag.itemNumber != 0) {
        setTimeout($m(this, "propOpenShow"), 2000, "asset.trainer.zxcTip");
        SocketManager.Instance.out.syncWeakStep(Step.ZXC_TIP);
      }
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TWO_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TWO_SHOW)) {
        setTimeout($m(this, "propOpenShow"), 2000, "asset.trainer.getTwoTwenty");
        SocketManager.Instance.out.syncWeakStep(Step.TWO_SHOW);
      }
    }
    else {
      this.setRightPropVisible(false, 0, 6);
    }
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.THIRTY_OPEN)) {
      if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.THIRTY_SHOW)) {
        setTimeout($m(this, "propOpenShow"), 2000, "asset.trainer.getThreeFourFive");
        SocketManager.Instance.out.syncWeakStep(Step.THIRTY_SHOW);
      }
    }
    else {
      this.setRightPropVisible(false, 3, 4, 5);
    }
  }

  __onDander(param1: LivingEvent): void {
    if (this._gameInfo.selfGamePlayer.isAttacking) {
      if (GameManager.Instance.Current.selfGamePlayer.dander >= Player.TOTAL_DANDER) {
        NewHandContainer.Instance.showArrow(ArrowType.TIP_POWER, -30, "trainer.posTipPower");
      }
    }
    else {
      NewHandContainer.Instance.clearArrowByID(-1);
    }
  }

  __showTenPersentArrow(param1: LivingEvent): void {
    if (this._gameInfo.selfGamePlayer.isAttacking) {
      NewHandContainer.Instance.showArrow(ArrowType.TIP_TEN_PERCENT, -90, "trainer.posTipTenPercent");
      NewHandContainer.Instance.showArrow(ArrowType.TIP_ONE, -90, "trainer.posTipOne");
    }
    else {
      NewHandContainer.Instance.clearArrowByID(-1);
    }
  }

  __showThreeArrow(param1: LivingEvent): void {
    if (this._gameInfo.selfGamePlayer.isAttacking) {
      NewHandContainer.Instance.showArrow(ArrowType.TIP_THREE, -90, "trainer.posTipThree");
    }
    else {
      NewHandContainer.Instance.clearArrowByID(-1);
    }
  }

  propOpenShow(param1: string): void {
    var _loc2_: MovieClipWrapper = new MovieClipWrapper(ClassUtils.CreatInstance(param1), true, true);
    LayerManager.Instance.addToLayer(_loc2_.movie, LayerManager.GAME_UI_LAYER, false);
  }

  setWeaponPropVisible(param1: boolean): void {
    this._weaponPropBar.setVisible(param1);
    if (param1) {
      if (!this._weaponPropBar.parent) {
        this.addChild(this._weaponPropBar);
      }
    }
    else if (this._weaponPropBar.parent) {
      this._weaponPropBar.parent.removeChild(this._weaponPropBar);
    }
  }

  setRightPropVisible(param1: boolean, ...rest: any[]): void {
    var _loc3_: number = 0;
    while (_loc3_ < rest.length) {
      this._rightPropBar.setPropVisible(rest[_loc3_], param1);
      _loc3_++;
    }
  }

  setSelfPropBarVisible(param1: boolean): void {
    this._customPropBar.setVisible(param1);
    if (param1) {
      if (!this._customPropBar.parent) {
        this.addChild(this._customPropBar);
      }
    }
    else if (this._customPropBar.parent) {
      this._customPropBar.parent.removeChild(this._customPropBar);
    }
  }

  setArrowVisible(param1: boolean): void {
    this._arrow.visible = param1;
  }

  setEnergyVisible(param1: boolean): void {
    this._energy.visible = param1;
  }

  dispose(): void {
    super.dispose();
    if (this._gameInfo) {
      this._gameInfo.selfGamePlayer.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__onDander"));
      this._gameInfo.selfGamePlayer.removeEventListener(LivingEvent.DANDER_CHANGED, $m(this, "__onDander"));
      this._gameInfo.selfGamePlayer.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__showThreeArrow"));
      this._gameInfo = null;
    }
    ObjectUtils.disposeObject(this._arrow);
    this._arrow = null;
    ObjectUtils.disposeObject(this._energy);
    this._energy = null;
    ObjectUtils.disposeObject(this._customPropBar);
    this._customPropBar = null;
    ObjectUtils.disposeObject(this._weaponPropBar);
    this._weaponPropBar = null;
    ObjectUtils.disposeObject(this._tool);
    this._tool = null;
    ObjectUtils.disposeObject(this._rightPropBar);
    this._rightPropBar = null;
  }

}
$class(LiveState, "game.view.control.LiveState", {
  fields(this: LiveState) {
    this._arrow ??= null;
    this._energy ??= null;
    this._customPropBar ??= null;
    this._tool ??= null;
    this._rightPropBar ??= null;
    this._weaponPropBar ??= null;
    this._gameInfo ??= null;
    this._petSkill ??= null;
    this._petSkillIsShowBtn ??= null;
    this._petSkillBtnCurrentFrame ??= 0;
    this._petSkillIsShowBtnTopY ??= NaN;
    this._gameInfo = GameManager.Instance.Current;
  },
});
