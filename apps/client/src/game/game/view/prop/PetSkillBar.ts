// Gerado de `game/view/prop/PetSkillBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { FightPropBar } from "./FightPropBar";
import { PetSkillCell } from "./PetSkillCell";
import { PetEnergyStrip } from "../tool/PetEnergyStrip";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { GameManager } from "../../GameManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { PetSkillTemplateInfo } from "../../../pet/date/PetSkillTemplateInfo";
import { PetBagController } from "../../../petsBag/controller/PetBagController";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { PetSkill } from "../../../pet/date/PetSkill";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FightPropMode } from "../../../ddt/data/FightPropMode";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { Event } from "@ddt/flash/events/Event";
import type { PackageIn } from "../../../road7th/comm/PackageIn";
import type { Point } from "@ddt/flash/geom/Point";

export class PetSkillBar extends FightPropBar {
  declare _skillCells: PetSkillCell[];
  declare _usedItem: boolean;
  declare _usedSpecialSkill: boolean;
  declare _usedPetSkill: boolean;
  declare _bg: Bitmap;
  declare _petEnergyStrip: PetEnergyStrip;
  declare letters: any[];

  constructor(param1: LocalPlayer) {
    super(param1);
    PositionUtils.setPos(this._bg, "game.petSikllBar.BGPos");
    this.addChild(this._bg);
    this.updateCellEnable();
    if (GameManager.Instance.Current.selfGamePlayer.currentPet) {
      this._petEnergyStrip = new PetEnergyStrip(GameManager.Instance.Current.selfGamePlayer.currentPet);
      PositionUtils.setPos(this._petEnergyStrip, "asset.game.mpStripPos");
      this.addChild(this._petEnergyStrip);
    }
    this.skillInfoInit(null);
  }

  enter(): void {
    this.addEvent();
  }

  addEvent(): void {
    var _loc1_: PetSkillCell = null;
    for (_loc1_ of $each(this._skillCells)) {
      if (_loc1_.isEnabled) {
        _loc1_.addEventListener(MouseEvent.CLICK, $m(this, "onCellClick"));
      }
    }
    this._self.currentPet.addEventListener(LivingEvent.PET_MP_CHANGE, $m(this, "__onChange"));
    this._self.currentPet.addEventListener(LivingEvent.USE_PET_SKILL, $m(this, "__onUsePetSkill"));
    this._self.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__onAttackingChange"));
    this._self.addEventListener(LivingEvent.USING_SPECIAL_SKILL, $m(this, "__usingSpecialKill"));
    this._self.addEventListener(LivingEvent.USING_ITEM, $m(this, "__onUseItem"));
    this._self.addEventListener(LivingEvent.IS_CALCFORCE_CHANGE, $m(this, "__onChange"));
    this._self.addEventListener(LivingEvent.PETSKILL_ENABLED_CHANGED, $m(this, "__onChange"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PET_SKILL_CD, $m(this, "__petSkillCD"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
    GameManager.Instance.addEventListener(LivingEvent.PETSKILL_USED_FAIL, $m(this, "__onPetSkillUsedFail"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ROUND_ONE_END, $m(this, "__onRoundOneEnd"));
    GameManager.Instance.addEventListener(GameManager.SKILL_INFO_INIT_GAME, $m(this, "skillInfoInit"));
  }

  removeEvent(): void {
    var _loc1_: PetSkillCell = null;
    for (_loc1_ of $each(this._skillCells)) {
      if (_loc1_.isEnabled) {
        _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "onCellClick"));
      }
    }
    this._self.currentPet.removeEventListener(LivingEvent.PET_MP_CHANGE, $m(this, "__onChange"));
    this._self.currentPet.removeEventListener(LivingEvent.USE_PET_SKILL, $m(this, "__onUsePetSkill"));
    this._self.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__onAttackingChange"));
    this._self.removeEventListener(LivingEvent.USING_SPECIAL_SKILL, $m(this, "__usingSpecialKill"));
    this._self.removeEventListener(LivingEvent.USING_ITEM, $m(this, "__onUseItem"));
    this._self.removeEventListener(LivingEvent.IS_CALCFORCE_CHANGE, $m(this, "__onChange"));
    this._self.removeEventListener(LivingEvent.PETSKILL_ENABLED_CHANGED, $m(this, "__onChange"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.PET_SKILL_CD, $m(this, "__petSkillCD"));
    GameManager.Instance.removeEventListener(LivingEvent.PETSKILL_USED_FAIL, $m(this, "__onPetSkillUsedFail"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.ROUND_ONE_END, $m(this, "__onRoundOneEnd"));
    GameManager.Instance.removeEventListener(GameManager.SKILL_INFO_INIT_GAME, $m(this, "skillInfoInit"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __keyDown(param1: KeyboardEvent): void {
    var _loc4_: PetSkillCell = null;
    if (this._self && this._self.isLocked) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.campBattle.onlyFly"));
      return;
    }
    var _loc2_: number = -1;
    switch (param1.keyCode) {
      case KeyStroke.VK_Q.getCode():
        _loc2_ = 0;
        break;
      case KeyStroke.VK_E.getCode():
        _loc2_ = 1;
        break;
      case KeyStroke.VK_T.getCode():
        _loc2_ = 2;
        break;
      case KeyStroke.VK_Y.getCode():
        _loc2_ = 3;
        break;
      case KeyStroke.VK_U.getCode():
        _loc2_ = 4;
    }
    var _loc3_: string = this.letters[_loc2_];
    for (_loc4_ of $each(this._skillCells)) {
      if (_loc4_.shortcutKey == _loc3_ && _loc4_.skillInfo && _loc4_.skillInfo.isActiveSkill && _loc4_.isEnabled && _loc4_.enabled) {
        _loc4_.useProp();
        break;
      }
    }
  }

  __onPetSkillUsedFail(param1: LivingEvent): void {
    this._usedPetSkill = false;
    this._self.deputyWeaponEnabled = true;
    this._self.isUsedPetSkillWithNoItem = false;
  }

  __onChange(param1: LivingEvent): void {
    this.updateCellEnable();
  }

  skillInfoInit(param1: Event): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: PetSkillCell = null;
    var _loc2_: any[] = GameManager.Instance.petSkillList;
    if (_loc2_) {
      _loc3_ = _loc2_.length;
      while (_loc4_ < _loc3_) {
        for (_loc5_ of $each(this._skillCells)) {
          if (_loc5_.skillInfo && _loc5_.skillInfo.ID == _loc2_[_loc4_].id) {
            _loc5_.turnNum = int(_loc5_.skillInfo.ColdDown + 1 - _loc2_[_loc4_].cd);
            break;
          }
        }
        _loc4_++;
      }
      GameManager.Instance.petSkillList = null;
    }
  }

  __petSkillCD(param1: CrazyTankSocketEvent): void {
    var _loc5_: PetSkillCell = null;
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: number = _loc2_.readInt();
    for (_loc5_ of $each(this._skillCells)) {
      if (_loc5_.skillInfo.ID == _loc3_) {
        _loc5_.turnNum = _loc5_.skillInfo.ColdDown + 1 - _loc4_;
      }
    }
    this.updateCellEnable();
  }

  __usingSpecialKill(param1: LivingEvent): void {
    var _loc2_: PetSkillCell = null;
    for (_loc2_ of $each(this._skillCells)) {
      _loc2_.enabled = false;
    }
    this._usedSpecialSkill = true;
  }

  __onUseItem(param1: LivingEvent): void {
    var _loc2_: PetSkillCell = null;
    for (_loc2_ of $each(this._skillCells)) {
      if (_loc2_.skillInfo) {
        if (_loc2_.skillInfo.BallType == PetSkillTemplateInfo.BALL_TYPE_1 || _loc2_.skillInfo.BallType == PetSkillTemplateInfo.BALL_TYPE_2) {
          _loc2_.enabled = false;
        }
      }
    }
    this._usedItem = true;
  }

  __onUsePetSkill(param1: LivingEvent): void {
    var _loc2_: PetSkillCell = null;
    for (_loc2_ of $each(this._skillCells)) {
      if (_loc2_.skillInfo) {
        if (_loc2_.skillInfo.ID == param1.value) {
          _loc2_.turnNum = 0;
          break;
        }
      }
    }
    this.updateCellEnable();
  }

  __onRoundOneEnd(param1: CrazyTankSocketEvent): void {
    var _loc2_: PetSkillCell = null;
    for (_loc2_ of $each(this._skillCells)) {
      ++_loc2_.turnNum;
    }
    this._usedItem = false;
    this._usedSpecialSkill = false;
    this._usedPetSkill = false;
    this._self.isUsedPetSkillWithNoItem = false;
    this.updateCellEnable();
  }

  __onAttackingChange(param1: LivingEvent): void {
    this.updateCellEnable();
  }

  updateCellEnable(): void {
    var _loc2_: PetSkillCell = null;
    var _loc1_: boolean = this._self.petSkillEnabled;
    for (_loc2_ of $each(this._skillCells)) {
      if (_loc2_.skillInfo) {
        switch (_loc2_.skillInfo.BallType) {
          case PetSkillTemplateInfo.BALL_TYPE_0:
            _loc2_.enabled = _loc1_ && this._self.isAttacking && !this._usedPetSkill && !this._usedSpecialSkill && _loc2_.skillInfo.CostMP <= this._self.currentPet.MP && _loc2_.turnNum > _loc2_.skillInfo.ColdDown;
            break;
          case PetSkillTemplateInfo.BALL_TYPE_1:
            _loc2_.enabled = _loc1_ && this._self.isAttacking && !this._usedPetSkill && !this._usedItem && !this._usedSpecialSkill && _loc2_.skillInfo.CostMP <= this._self.currentPet.MP && _loc2_.turnNum > _loc2_.skillInfo.ColdDown;
            break;
          case PetSkillTemplateInfo.BALL_TYPE_2:
            _loc2_.enabled = _loc1_ && this._self.isAttacking && !this._usedPetSkill && !this._usedItem && !this._usedSpecialSkill && !this._self.iscalcForce && _loc2_.skillInfo.CostMP <= this._self.currentPet.MP && _loc2_.turnNum > _loc2_.skillInfo.ColdDown;
            break;
          case PetSkillTemplateInfo.BALL_TYPE_3:
            _loc2_.enabled = _loc1_ && this._self.isAttacking && !this._usedPetSkill && !this._usedSpecialSkill && _loc2_.skillInfo.CostMP <= this._self.currentPet.MP && _loc2_.turnNum > _loc2_.skillInfo.ColdDown;
        }
      }
      if (PetBagController.instance().petModel.petGuildeOptionOnOff.get(ArrowType.USE_PET_SKILL) > 0 && _loc2_.enabled) {
        PetBagController.instance().showPetFarmGuildArrow(ArrowType.USE_PET_SKILL, 0, "farmTrainer.petSkillUseArrowPos", "asset.farmTrainer.clickHere", "farmTrainer.petSkillUseTipPos", this);
      }
    }
  }

  onCellClick(param1: MouseEvent): void {
    if (this._self.isLocked) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.campBattle.onlyFly"));
      return;
    }
    var _loc2_: PetSkillCell = $as(param1.currentTarget, PetSkillCell);
    if (_loc2_.enabled && this._self.isAttacking) {
      SoundManager.instance.play("008");
      if (_loc2_.skillInfo.BallType == PetSkillTemplateInfo.BALL_TYPE_1 || _loc2_.skillInfo.BallType == PetSkillTemplateInfo.BALL_TYPE_2) {
        if (this._self.isUsedItem) {
          return;
        }
        this._self.customPropEnabled = false;
        this._self.deputyWeaponEnabled = false;
        this._self.isUsedPetSkillWithNoItem = true;
      }
      SocketManager.Instance.out.sendPetSkill(_loc2_.skillInfo.ID);
      this._usedPetSkill = true;
      if (PetBagController.instance().petModel.petGuildeOptionOnOff.get(ArrowType.USE_PET_SKILL) > 0) {
        PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.USE_PET_SKILL);
        PetBagController.instance().petModel.petGuildeOptionOnOff.set(ArrowType.USE_PET_SKILL, 0);
      }
    }
  }

  dispose(): void {
    var _loc1_: PetSkillCell = null;
    this.removeEvent();
    for (_loc1_ of $each(this._skillCells)) {
      _loc1_.dispose();
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    this._skillCells = null;
    if (this._petEnergyStrip) {
      ObjectUtils.disposeObject(this._petEnergyStrip);
    }
    this._petEnergyStrip = null;
    super.dispose();
  }

  drawCells(): void {
    var _loc1_: Point = null;
    var _loc3_: number = 0;
    var _loc4_: PetSkillCell = null;
    var _loc5_: number = 0;
    var _loc6_: PetSkill = null;
    if (this._self.currentPet) {
      _loc1_ = ComponentFactory.Instance.creatCustomObject("CustomPetPropCellPos");
      _loc3_ = 0;
      while (_loc3_ < this.letters.length) {
        _loc4_ = new PetSkillCell(this.letters[_loc3_], FightPropMode.HORIZONTAL, false, 33, 33);
        _loc5_ = int(this._self.currentPet.equipedSkillIDs[_loc3_]);
        if (_loc5_ > 0) {
          _loc6_ = new PetSkill(_loc5_);
          _loc4_.creteSkillCell(_loc6_, true);
          this._skillCells.push(_loc4_);
        }
        else if (_loc5_ == 0) {
          _loc4_.creteSkillCell(null);
        }
        else {
          _loc4_.creteSkillCell(null, true);
        }
        _loc4_.setPossiton(_loc1_.x + _loc3_ * 35, _loc1_.y);
        this.addChild(_loc4_);
        _loc3_++;
      }
      this.drawLayer();
    }
  }

}
$class(PetSkillBar, "game.view.prop.PetSkillBar", {
  fields(this: PetSkillBar) {
    this._skillCells ??= null;
    this._usedItem = false;
    this._usedSpecialSkill = false;
    this._usedPetSkill = false;
    this._bg ??= null;
    this._petEnergyStrip ??= null;
    this.letters ??= null;
    this.letters = ["Q", "E", "T", "Y", "U"];
    this._bg = ComponentFactory.Instance.creatBitmap("asset.game.petSkillBar.back");
    this._skillCells = [];
  },
});
