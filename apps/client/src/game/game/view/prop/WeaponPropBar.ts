// Gerado de `game/view/prop/WeaponPropBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m } from "@ddt/flash/as3";
import { FightPropBar } from "./FightPropBar";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PropCell } from "./PropCell";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { UsePropErrorCode } from "../../../ddt/data/UsePropErrorCode";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { EquipType } from "../../../ddt/data/EquipType";
import { RoomManager } from "../../../room/RoomManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { NewHandGuideManager } from "../../../trainer/controller/NewHandGuideManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { WeaponPropCell } from "./WeaponPropCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { PropInfo } from "../../../ddt/data/PropInfo";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import type { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";
import type { Point } from "@ddt/flash/geom/Point";

export class WeaponPropBar extends FightPropBar {
  declare _localFlyVisible: boolean;
  declare _localDeputyWeaponVisible: boolean;
  declare _localVisible: boolean;

  constructor(param1: LocalPlayer) {
    super(param1);
    this.updatePropByEnergy();
  }

  updatePropByEnergy(): void {
    this._cells[0].enabled = this._self.flyEnabled;
    this._cells[1].enabled = this._self.deputyWeaponEnabled;
    if (!this._self.flyEnabled) {
      this.hideGuidePlane();
    }
  }

  __itemClicked(param1: MouseEvent): void {
    var _loc4_: string = null;
    if (!this._localVisible) {
      return;
    }
    var _loc2_: PropCell = $as(param1.currentTarget, PropCell);
    SoundManager.instance.play("008");
    var _loc3_: number = this._cells.indexOf(_loc2_);
    switch (_loc3_) {
      case 0:
        if (!this._localFlyVisible) {
          return;
        }
        _loc4_ = this._self.useFly();
        break;
      case 1:
        if (!this._localDeputyWeaponVisible) {
          return;
        }
        _loc4_ = this._self.useDeputyWeapon();
        break;
      default:
        _loc4_ = UsePropErrorCode.None;
    }
    if (_loc4_ == UsePropErrorCode.FlyNotCoolDown) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.prop.NotCoolDown", this._self.flyCoolDown));
    }
    else if (_loc4_ == UsePropErrorCode.DeputyWeaponNotCoolDown) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.prop.NotCoolDown", this._self.deputyWeaponCoolDown));
    }
    else if (_loc4_ == UsePropErrorCode.DeputyWeaponEmpty) {
      switch (this._self.selfInfo.DeputyWeapon.TemplateID) {
        case EquipType.Angle:
        case EquipType.TrueAngle:
        case EquipType.ExllenceAngle:
        case EquipType.FlyAngle:
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.deputyWeapon.canNotUse"));
          break;
        case EquipType.TrueShield:
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.deputyWeapon.canNotUse2"));
          break;
        case EquipType.ExcellentShield:
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.deputyWeapon.canNotUse3"));
      }
    }
    else if (_loc4_ != UsePropErrorCode.None) {
      if (_loc4_ != "LockState" || RoomManager.Instance.current.type != RoomInfo.ACTIVITY_DUNGEON_ROOM) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.prop." + _loc4_));
      }
    }
    else if (_loc3_ == 0) {
      this.hideGuidePlane();
      if (NewHandGuideManager.Instance.mapID == 115) {
        if (this._self.pos.x < 990) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("game.view.arrow.ArrowView.energy"));
        }
      }
      else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_PLANE) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_OPEN)) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("game.view.arrow.ArrowView.energy"));
      }
    }
    StageReferance.stage.focus = null;
  }

  __keyDown(param1: KeyboardEvent): void {
    switch (param1.keyCode) {
      case KeyStroke.VK_F.getCode():
        this._cells[0].useProp();
        break;
      case KeyStroke.VK_R.getCode():
        this._cells[1].useProp();
    }
    super.__keyDown(param1);
  }

  addEvent(): void {
    var _loc1_: PropCell = null;
    this._self.addEventListener(LivingEvent.FLY_CHANGED, $m(this, "__flyChanged"));
    this._self.addEventListener(LivingEvent.DEPUTYWEAPON_CHANGED, $m(this, "__deputyWeaponChanged"));
    this._self.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__changeAttack"));
    for (_loc1_ of $each(this._cells)) {
      _loc1_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClicked"));
    }
    super.addEvent();
  }

  __changeAttack(param1: LivingEvent): void {
    if (this._self.isAttacking) {
      this.showGuidePlane();
      this.updatePropByEnergy();
    }
    else {
      this.hideGuidePlane();
    }
  }

  showGuidePlane(): void {
    if (NewHandGuideManager.Instance.mapID == 115) {
      if (this._self.pos.x < 990) {
        if (this._self.flyEnabled) {
          NewHandContainer.Instance.showArrow(ArrowType.TIP_PLANE, 30, "trainer.posPlaneI");
        }
      }
    }
    else if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GUIDE_PLANE) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.PLANE_OPEN)) {
      if (this._self.flyEnabled) {
        NewHandContainer.Instance.showArrow(ArrowType.TIP_PLANE, 30, "trainer.posPlaneI");
      }
    }
  }

  hideGuidePlane(): void {
    if (NewHandContainer.Instance.hasArrow(ArrowType.TIP_PLANE)) {
      NewHandContainer.Instance.clearArrowByID(ArrowType.TIP_PLANE);
    }
  }

  __setDeputyWeaponNumber(param1: CrazyTankSocketEvent): void {
    var _loc2_: number = param1.pkg.readInt();
    this._cells[1].enabled = _loc2_ != 0;
    (this._cells[1] as WeaponPropCell).setCount(_loc2_);
  }

  __deputyWeaponChanged(param1: LivingEvent): void {
    this._cells[1].enabled = this._self.deputyWeaponEnabled;
    (this._cells[1] as WeaponPropCell).setCount(this._self.deputyWeaponCount);
  }

  __flyChanged(param1: LivingEvent): void {
    this._cells[0].enabled = this._self.flyEnabled;
  }

  configUI(): void {
    this._background = ComponentFactory.Instance.creatBitmap("asset.game.prop.WeaponBack");
    this.addChild(this._background);
    super.configUI();
  }

  dispose(): void {
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  drawCells(): void {
    var _loc1_: Point = null;
    var _loc2_: WeaponPropCell = null;
    _loc2_ = new WeaponPropCell("f", this._mode);
    _loc2_.info = new PropInfo(ItemManager.Instance.getTemplateById(10016));
    _loc1_ = ComponentFactory.Instance.creatCustomObject("WeaponPropCellPosf");
    _loc2_.setPossiton(_loc1_.x, _loc1_.y);
    this.addChild(_loc2_);
    var _loc3_: WeaponPropCell = new WeaponPropCell("r", this._mode);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("WeaponPropCellPosr");
    _loc3_.setPossiton(_loc1_.x, _loc1_.y);
    this.addChild(_loc3_);
    if (this._self.hasDeputyWeapon()) {
      _loc3_.info = new PropInfo(this._self.currentDeputyWeaponInfo.Template);
      _loc3_.setCount(this._self.deputyWeaponCount);
    }
    this._cells.push(_loc2_);
    this._cells.push(_loc3_);
    super.drawCells();
  }

  removeEvent(): void {
    var _loc1_: PropCell = null;
    this._self.removeEventListener(LivingEvent.FLY_CHANGED, $m(this, "__flyChanged"));
    this._self.removeEventListener(LivingEvent.DEPUTYWEAPON_CHANGED, $m(this, "__deputyWeaponChanged"));
    this._self.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__changeAttack"));
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClicked"));
    }
    super.removeEvent();
  }

  setFlyVisible(param1: boolean): void {
    if (this._localFlyVisible != param1) {
      this._localFlyVisible = param1;
      if (this._localFlyVisible) {
        if (!this._cells[0].parent) {
          this.addChild(this._cells[0]);
        }
      }
      else if (this._cells[0].parent) {
        this._cells[0].parent.removeChild(this._cells[0]);
      }
    }
  }

  setDeputyWeaponVisible(param1: boolean): void {
    if (this._localDeputyWeaponVisible != param1) {
      this._localDeputyWeaponVisible = param1;
      if (this._localDeputyWeaponVisible) {
        if (!this._cells[1].parent) {
          this.addChild(this._cells[1]);
        }
      }
      else if (this._cells[1].parent) {
        this._cells[1].parent.removeChild(this._cells[1]);
      }
    }
  }

  setVisible(param1: boolean): void {
    this._localVisible = param1;
  }

}
$class(WeaponPropBar, "game.view.prop.WeaponPropBar", {
  fields(this: WeaponPropBar) {
    this._localFlyVisible = true;
    this._localDeputyWeaponVisible = true;
    this._localVisible = true;
  },
});
