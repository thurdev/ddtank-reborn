// Gerado de `game/view/prop/RightPropBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m, $pre, int } from "@ddt/flash/as3";
import { FightPropBar } from "./FightPropBar";
import { PropCell } from "./PropCell";
import { LocalPlayer } from "../../model/LocalPlayer";
import { FightPropMode } from "../../../ddt/data/FightPropMode";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { PropInfo } from "../../../ddt/data/PropInfo";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { BuffInfo } from "../../../ddt/data/BuffInfo";
import { WeakGuildManager } from "../../../trainer/controller/WeakGuildManager";
import { Step } from "../../../trainer/data/Step";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { NewHandContainer } from "../../../trainer/view/NewHandContainer";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { UsePropErrorCode } from "../../../ddt/data/UsePropErrorCode";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { SharedEvent } from "../../../ddt/events/SharedEvent";
import { DragManager } from "../../../ddt/manager/DragManager";
import { InGameCursor } from "../../../ddt/manager/InGameCursor";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import type { Point } from "@ddt/flash/geom/Point";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import type { Event } from "@ddt/flash/events/Event";
import type { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";

export class RightPropBar extends FightPropBar {
  declare _startPos: Point;
  declare _mouseHolded: boolean;
  declare _elasped: number;
  declare _last: number;
  declare _container: DisplayObjectContainer;
  declare _localVisible: boolean;
  declare _tweenComplete: boolean;
  declare cell: PropCell;
  declare _tempPlace: number;

  constructor(param1: LocalPlayer, param2: DisplayObjectContainer) {
    var $pre__container: DisplayObjectContainer = null;
    $pre__container = param2;
    super(...$pre(new.target, { "_container": $pre__container }, [param1]) as [any]);
    this.setItems();
  }

  setup(param1: DisplayObjectContainer): void {
    this._container = param1;
    this._container.addChild(this);
    if (this._mode == FightPropMode.VERTICAL) {
      this.x = this._background.width;
      if (SharedManager.Instance.propTransparent) {
        TweenLite.to(this, 0.3, { "x": 0, "alpha": 0.5 });
      }
      else {
        TweenLite.to(this, 0.3, { "x": 0, "alpha": 1 });
      }
    }
    else {
      this.y = 102;
      if (SharedManager.Instance.propTransparent) {
        TweenLite.to(this, 0.3, { "y": 0, "alpha": 0.5 });
      }
      else {
        TweenLite.to(this, 0.3, { "y": 0, "alpha": 1 });
      }
    }
  }

  setItems(): void {
    var _loc4_: any = null;
    var _loc5_: PropInfo = null;
    var _loc6_: any[] = null;
    var _loc7_: InventoryItemInfo = null;
    var _loc1_: boolean = false;
    var _loc2_: InventoryItemInfo = PlayerManager.Instance.Self.PropBag.findFistItemByTemplateId(EquipType.T_ALL_PROP, true, true);
    var _loc3_: any = SharedManager.Instance.GameKeySets;
    for (_loc4_ of $keys(_loc3_)) {
      if (int(_loc4_) == 9) {
        break;
      }
      _loc5_ = new PropInfo(ItemManager.Instance.getTemplateById(_loc3_[_loc4_]));
      if (_loc2_ || PlayerManager.Instance.Self.hasBuff(BuffInfo.FREE)) {
        if (_loc2_) {
          _loc5_.Place = _loc2_.Place;
        }
        else {
          _loc5_.Place = -1;
        }
        _loc5_.Count = -1;
        this._cells[int(_loc4_) - 1].info = _loc5_;
        _loc1_ = true;
      }
      else {
        _loc6_ = PlayerManager.Instance.Self.PropBag.findItemsByTempleteID(_loc3_[_loc4_]);
        if (_loc6_.length > 0) {
          _loc5_.Place = int(_loc6_[0].Place);
          for (_loc7_ of $each(_loc6_)) {
            _loc5_.Count += _loc7_.Count;
          }
          this._cells[int(_loc4_) - 1].info = _loc5_;
          _loc1_ = true;
        }
        else {
          this._cells[int(_loc4_) - 1].info = _loc5_;
        }
      }
    }
    if (_loc1_) {
      this.updatePropByEnergy();
    }
  }

  updatePropByEnergy(): void {
    var _loc1_: PropCell = null;
    var _loc2_: PropInfo = null;
    for (_loc1_ of $each(this._cells)) {
      if (_loc1_.info) {
        _loc2_ = _loc1_.info;
        if (_loc2_) {
          if (this._self.energy < _loc2_.needEnergy) {
            _loc1_.enabled = false;
            this.clearArrowByProp(_loc2_, false, true);
          }
          else if (!this._self.twoKillEnabled && (_loc1_.info.TemplateID == EquipType.ADD_TWO_ATTACK || _loc1_.info.TemplateID == EquipType.ADD_ONE_ATTACK || _loc1_.info.TemplateID == EquipType.THREEKILL)) {
            _loc1_.enabled = false;
          }
          else if (_loc1_.info.TemplateID == EquipType.THREEKILL) {
            _loc1_.enabled = this._self.threeKillEnabled;
          }
          else {
            _loc1_.enabled = true;
          }
        }
      }
    }
  }

  clearArrowByProp(param1: PropInfo, param2: boolean = true, param3: boolean = false): void {
    if (!WeakGuildManager.Instance.switchUserGuide || PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      return;
    }
    switch (param1.TemplateID) {
      case 10002:
        this.clearArr(ArrowType.TIP_ONE, param2);
        break;
      case 10003:
        this.clearArr(ArrowType.TIP_THREE, param2);
        if (!param3) {
          this.clearArr(ArrowType.TIP_POWER, param2);
        }
        break;
      case 10008:
        this.clearArr(ArrowType.TIP_TEN_PERCENT, param2);
    }
  }

  clearArr(param1: number, param2: boolean): void {
    param1 |= 0;
    if (NewHandContainer.Instance.hasArrow(param1)) {
      NewHandContainer.Instance.clearArrowByID(param1);
      if (param2) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("game.view.propContainer.ItemContainer.energy"));
      }
    }
  }

  __itemClicked(param1: MouseEvent): void {
    var _loc2_: PropCell = null;
    var _loc3_: string = null;
    if (!this._localVisible) {
      return;
    }
    if (this._enabled) {
      if (this._self.isUsedPetSkillWithNoItem) {
        return;
      }
      this._self.isUsedItem = true;
      _loc2_ = $as(param1.currentTarget, PropCell);
      if (!_loc2_.enabled) {
        return;
      }
      SoundManager.instance.play("008");
      _loc3_ = this._self.useProp(_loc2_.info, 1);
      if (_loc3_ != UsePropErrorCode.Done && _loc3_ != UsePropErrorCode.None) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.prop." + _loc3_));
      }
      else if (_loc3_ == UsePropErrorCode.Done) {
        this.clearArrowByProp(_loc2_.info);
      }
      super.__itemClicked(param1);
      StageReferance.stage.focus = null;
    }
  }

  addEvent(): void {
    this._self.addEventListener(LivingEvent.THREEKILL_CHANGED, $m(this, "__threeKillChanged"));
    this._self.addEventListener(LivingEvent.RIGHTENABLED_CHANGED, $m(this, "__rightEnabledChanged"));
    this._self.addEventListener(LivingEvent.SHOOT, $m(this, "__shoot"));
    this._self.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackingChanged"));
    this._self.addEventListener(LocalPlayer.SET_ENABLE, $m(this, "__setEnable"));
    SharedManager.Instance.addEventListener(SharedEvent.TRANSPARENTCHANGED, $m(this, "__transparentChanged"));
    super.addEvent();
  }

  __setEnable(param1: Event): void {
    var _loc2_: PropCell = null;
    for (_loc2_ of $each(this._cells)) {
      if (_loc2_.info.TemplateID == EquipType.ADD_TWO_ATTACK) {
        _loc2_.enabled = false;
      }
      if (_loc2_.info.TemplateID == EquipType.THREEKILL) {
        _loc2_.enabled = false;
      }
      if (_loc2_.info.TemplateID == EquipType.ADD_ONE_ATTACK) {
        _loc2_.enabled = false;
      }
    }
  }

  __transparentChanged(param1: Event): void {
    if (this._tweenComplete && this.parent) {
      if (SharedManager.Instance.propTransparent) {
        this.alpha = 0.5;
      }
      else {
        this.alpha = 1;
      }
    }
  }

  __attackingChanged(param1: LivingEvent): void {
    if (this._self.isAttacking && this.parent == null && this._localVisible) {
      TweenLite.killTweensOf(this, true);
      this._container.addChild(this);
      if (this._mode == FightPropMode.VERTICAL) {
        this.alpha = 0;
        this.x = this._background.width;
        if (SharedManager.Instance.propTransparent) {
          TweenLite.to(this, 0.3, { "x": 0, "alpha": 0.5, "onComplete": $m(this, "showComplete") });
        }
        else {
          TweenLite.to(this, 0.3, { "x": 0, "alpha": 1, "onComplete": $m(this, "showComplete") });
        }
        this._tweenComplete = false;
      }
      else {
        if (SharedManager.Instance.propTransparent) {
          this.alpha = 0.5;
        }
        else {
          this.alpha = 1;
        }
        this.x = 0;
        TweenLite.to(this, 0.3, { "x": 0 });
      }
    }
    else if (!this._self.isAttacking) {
      if (PlayerManager.Instance.Self.Grade > 15) {
        if (this.parent) {
          this.hide();
        }
      }
    }
  }

  showComplete(): void {
    this._tweenComplete = true;
  }

  hide(): void {
    TweenLite.killTweensOf(this.cell);
    DragManager.__upDrag(null);
    InGameCursor.show();
    this._tweenComplete = false;
    TweenLite.to(this, 0.3, { "alpha": 0, "onComplete": $m(this, "hideComplete") });
  }

  hideComplete(): void {
    this._tweenComplete = true;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __shoot(param1: LivingEvent): void {
    if (PlayerManager.Instance.Self.Grade > 15) {
      if (this.parent) {
        TweenLite.killTweensOf(this, true);
        this.hide();
      }
    }
  }

  __enabledChanged(param1: LivingEvent): void {
    this.enabled = this._self.propEnabled && this._self.rightPropEnabled;
  }

  __rightEnabledChanged(param1: LivingEvent): void {
    this.enabled = this._self.propEnabled && this._self.rightPropEnabled;
  }

  __threeKillChanged(param1: LivingEvent): void {
    var _loc2_: PropCell = null;
    for (_loc2_ of $each(this._cells)) {
      if (_loc2_.info.TemplateID == EquipType.THREEKILL) {
        _loc2_.enabled = this._self.threeKillEnabled;
      }
    }
  }

  __keyDown(param1: KeyboardEvent): void {
    if (!this._enabled) {
      return;
    }
    switch (param1.keyCode) {
      case KeyStroke.VK_1.getCode():
      case KeyStroke.VK_NUMPAD_1.getCode():
        this._cells[0].useProp();
        break;
      case KeyStroke.VK_2.getCode():
      case KeyStroke.VK_NUMPAD_2.getCode():
        this._cells[1].useProp();
        break;
      case KeyStroke.VK_3.getCode():
      case KeyStroke.VK_NUMPAD_3.getCode():
        this._cells[2].useProp();
        break;
      case KeyStroke.VK_4.getCode():
      case KeyStroke.VK_NUMPAD_4.getCode():
        this._cells[3].useProp();
        break;
      case KeyStroke.VK_5.getCode():
      case KeyStroke.VK_NUMPAD_5.getCode():
        this._cells[4].useProp();
        break;
      case KeyStroke.VK_6.getCode():
      case KeyStroke.VK_NUMPAD_6.getCode():
        this._cells[5].useProp();
        break;
      case KeyStroke.VK_7.getCode():
      case KeyStroke.VK_NUMPAD_7.getCode():
        this._cells[6].useProp();
        break;
      case KeyStroke.VK_8.getCode():
      case KeyStroke.VK_NUMPAD_8.getCode():
        this._cells[7].useProp();
    }
  }

  configUI(): void {
    this._background = ComponentFactory.Instance.creatComponentByStylename("RightPropBack");
    this.addChild(this._background);
    super.configUI();
  }

  drawCells(): void {
    var _loc2_: PropCell = null;
    var _loc1_: number = 0;
    while (_loc1_ < 8) {
      _loc2_ = new PropCell(String(_loc1_ + 1), this._mode, true);
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClicked"));
      _loc2_.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__DownItemHandler"));
      this.addChild(_loc2_);
      this._cells.push(_loc2_);
      _loc1_++;
    }
    this.drawLayer();
  }

  __DownItemHandler(param1: MouseEvent): void {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAIN_TEN_PERSENT) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GAIN_ADDONE) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.THREE_OPEN) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.TWO_OPEN) && PlayerManager.Instance.Self.IsWeakGuildFinish(Step.THIRTY_OPEN) && this._tweenComplete == true) {
      this.cell = $as(param1.currentTarget, PropCell);
      this._tempPlace = this._cells.indexOf(this.cell) + 1;
      this._container.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__UpItemHandler"));
      TweenLite.to(this.cell, 0.5, { "onComplete": $m(this, "OnCellComplete") });
    }
  }

  OnCellComplete(): void {
    KeyboardManager.getInstance().isStopDispatching = true;
    this.cell.dragStart();
  }

  __UpItemHandler(param1: MouseEvent): void {
    TweenLite.killTweensOf(this.cell);
    this._container.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__UpItemHandler"));
  }

  dispose(): void {
    if (this._background) {
      ObjectUtils.disposeObject(this._background);
      this._background = null;
    }
    super.dispose();
  }

  removeEvent(): void {
    var _loc1_: PropCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClicked"));
    }
    this._self.removeEventListener(LivingEvent.THREEKILL_CHANGED, $m(this, "__threeKillChanged"));
    this._self.removeEventListener(LivingEvent.RIGHTENABLED_CHANGED, $m(this, "__rightEnabledChanged"));
    this._self.removeEventListener(LivingEvent.SHOOT, $m(this, "__shoot"));
    this._self.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackingChanged"));
    this._self.removeEventListener(LocalPlayer.SET_ENABLE, $m(this, "__setEnable"));
    SharedManager.Instance.removeEventListener(SharedEvent.TRANSPARENTCHANGED, $m(this, "__transparentChanged"));
    super.removeEvent();
  }

  drawLayer(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    this._startPos = ComponentFactory.Instance.creatCustomObject("RightPropPos" + this._mode);
    var _loc1_: number = this._cells.length;
    _loc2_ = 0;
    while (_loc2_ < _loc1_) {
      if (this._mode == FightPropMode.VERTICAL) {
        _loc3_ = int(this._startPos.x + 5);
        _loc4_ = int(this._startPos.y + 6 + _loc2_ * (36 + 3));
      }
      else {
        _loc3_ = int(this._startPos.x + 6 + _loc2_ * (36 + 3));
        _loc4_ = int(this._startPos.y + 5);
      }
      this._cells[_loc2_].setPossiton(_loc3_, _loc4_);
      this._cells[_loc2_].setMode(this._mode);
      if (this._inited) {
        TweenLite.to(this._cells[_loc2_], 0.05 * (_loc1_ - _loc2_), { "x": _loc3_, "y": _loc4_ });
      }
      else {
        this._cells[_loc2_].x = _loc3_;
        this._cells[_loc2_].y = _loc4_;
      }
      _loc2_++;
    }
    DisplayUtils.setFrame(this._background, this._mode);
    PositionUtils.setPos(this._background, this._startPos);
  }

  enter(): void {
    super.enter();
  }

  get mode(): number {
    return this._mode;
  }

  setPropVisible(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PropCell = null;
    if (param1 < this._cells.length) {
      this._cells[param1].setVisible(param2);
      if (param2) {
        if (!this._cells[param1].parent) {
          this.addChild(this._cells[param1]);
        }
      }
      else if (this._cells[param1].parent) {
        this._cells[param1].parent.removeChild(this._cells[param1]);
      }
    }
    for (_loc3_ of $each(this._cells)) {
      if (_loc3_.localVisible) {
        this.setVisible(true);
        return;
      }
    }
    this.setVisible(false);
  }

  setVisible(param1: boolean): void {
    if (this._localVisible != param1) {
      this._localVisible = param1;
      if (this._localVisible) {
        if (this._self.isAttacking && this.parent == null) {
          this._container.addChild(this);
        }
      }
      else if (this.parent) {
        this.parent.removeChild(this);
      }
    }
  }

  hidePropBar(): void {
    this.visible = false;
  }

}
$class(RightPropBar, "game.view.prop.RightPropBar", {
  fields(this: RightPropBar) {
    this._startPos ??= null;
    this._mouseHolded = false;
    this._elasped = 0;
    this._last = 0;
    this._container ??= null;
    this._localVisible = true;
    this._tweenComplete = true;
    this.cell ??= null;
    this._tempPlace ??= 0;
  },
  describe: "a:mode:int:readonly",
});
