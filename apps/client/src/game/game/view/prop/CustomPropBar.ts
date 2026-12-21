// Gerado de `game/view/prop/CustomPropBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, $pre } from "@ddt/flash/as3";
import { FightPropBar } from "./FightPropBar";
import { SelfInfo } from "../../../ddt/data/player/SelfInfo";
import { PropCell } from "./PropCell";
import { BagEvent } from "../../../ddt/events/BagEvent";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { FightPropEevnt } from "../../../ddt/events/FightPropEevnt";
import { FightControlBar } from "../control/FightControlBar";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { PropInfo } from "../../../ddt/data/PropInfo";
import { CustomPropCell } from "./CustomPropCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { KeyStroke } from "../../../org/aswing/KeyStroke";
import { UsePropErrorCode } from "../../../ddt/data/UsePropErrorCode";
import { EquipType } from "../../../ddt/data/EquipType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SoulState } from "../control/SoulState";
import { RoomManager } from "../../../room/RoomManager";
import { RoomInfo } from "../../../room/model/RoomInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { Point } from "@ddt/flash/geom/Point";
import type { BagInfo } from "../../../ddt/data/BagInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class CustomPropBar extends FightPropBar {
  declare _selfInfo: SelfInfo;
  declare _type: number;
  declare _backStyle: string;
  declare _localVisible: boolean;

  constructor(param1: LocalPlayer, param2: number) {
    param2 |= 0;
    var $pre__selfInfo: SelfInfo = null;
    $pre__selfInfo = $as(param1.playerInfo, SelfInfo);
    var $pre__type: number = 0;
    $pre__type = param2;
    super(...$pre(new.target, { "_selfInfo": $pre__selfInfo, "_type": $pre__type }, [param1]) as [any]);
  }

  addEvent(): void {
    var _loc1_: PropCell = null;
    this._selfInfo.FightBag.addEventListener(BagEvent.UPDATE, $m(this, "__updateProp"));
    this._self.addEventListener(LivingEvent.CUSTOMENABLED_CHANGED, $m(this, "__customEnabledChanged"));
    for (_loc1_ of $each(this._cells)) {
      _loc1_.addEventListener(FightPropEevnt.DELETEPROP, $m(this, "__deleteProp"));
      _loc1_.addEventListener(FightPropEevnt.USEPROP, $m(this, "__useProp"));
    }
    if (this._type == FightControlBar.LIVE) {
      this._self.addEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__energyChange"));
    }
    this._self.addEventListener(LivingEvent.PROPENABLED_CHANGED, $m(this, "__enabledChanged"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __psychicChanged(param1: LivingEvent): void {
    if (this._enabled) {
      this.updatePropByPsychic();
    }
  }

  updatePropByPsychic(): void {
    var _loc1_: PropCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.enabled = _loc1_.info != null && this._self.psychic >= _loc1_.info.needPsychic;
    }
  }

  __enabledChanged(param1: LivingEvent): void {
    this.enabled = this._self.propEnabled && this._self.customPropEnabled;
  }

  __customEnabledChanged(param1: LivingEvent): void {
    this.enabled = this._self.customPropEnabled;
  }

  __deleteProp(param1: FightPropEevnt): void {
    var _loc2_: PropCell = $as(param1.currentTarget, PropCell);
    GameInSocketOut.sendThrowProp(_loc2_.info.Place);
    SoundManager.instance.play("008");
    StageReferance.stage.focus = null;
  }

  __updateProp(param1: BagEvent): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc5_: PropInfo = null;
    var _loc2_: Dictionary = param1.changedSlots;
    for (_loc3_ of $each(_loc2_)) {
      _loc4_ = this._selfInfo.FightBag.getItemAt(_loc3_.Place);
      if (_loc4_) {
        _loc5_ = new PropInfo(_loc4_);
        _loc5_.Place = _loc4_.Place;
        this._cells[_loc3_.Place].info = _loc5_;
      }
      else {
        this._cells[_loc3_.Place].info = null;
      }
    }
  }

  removeEvent(): void {
    var _loc1_: PropCell = null;
    this._selfInfo.FightBag.removeEventListener(BagEvent.UPDATE, $m(this, "__updateProp"));
    this._self.removeEventListener(LivingEvent.CUSTOMENABLED_CHANGED, $m(this, "__customEnabledChanged"));
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(FightPropEevnt.DELETEPROP, $m(this, "__deleteProp"));
      _loc1_.removeEventListener(FightPropEevnt.USEPROP, $m(this, "__useProp"));
    }
    super.removeEvent();
  }

  drawCells(): void {
    var _loc1_: Point = null;
    var _loc2_: CustomPropCell = new CustomPropCell("z", this._mode, this._type);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("CustomPropCellPosz");
    _loc2_.setPossiton(_loc1_.x, _loc1_.y);
    this.addChild(_loc2_);
    var _loc3_: CustomPropCell = new CustomPropCell("x", this._mode, this._type);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("CustomPropCellPosx");
    _loc3_.setPossiton(_loc1_.x, _loc1_.y);
    this.addChild(_loc3_);
    var _loc4_: CustomPropCell = new CustomPropCell("c", this._mode, this._type);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("CustomPropCellPosc");
    _loc4_.setPossiton(_loc1_.x, _loc1_.y);
    this.addChild(_loc4_);
    this._cells.push(_loc2_);
    this._cells.push(_loc3_);
    this._cells.push(_loc4_);
    this.drawLayer();
  }

  __keyDown(param1: KeyboardEvent): void {
    switch (param1.keyCode) {
      case KeyStroke.VK_Z.getCode():
        this._cells[0].useProp();
        break;
      case KeyStroke.VK_X.getCode():
        this._cells[1].useProp();
        break;
      case KeyStroke.VK_C.getCode():
        this._cells[2].useProp();
    }
  }

  __useProp(param1: FightPropEevnt): void {
    var _loc2_: PropInfo = null;
    var _loc3_: string = null;
    var _loc4_: string = null;
    if (this._enabled && this._localVisible) {
      _loc2_ = (param1.currentTarget as PropCell).info;
      _loc3_ = this._self.useProp(_loc2_, 2);
      if (_loc3_ == UsePropErrorCode.Done) {
        _loc4_ = EquipType.hasPropAnimation(_loc2_.Template);
        if (_loc4_ != null) {
          this._self.playSkillMovie(_loc4_);
        }
      }
      else if (_loc3_ != UsePropErrorCode.Done && _loc3_ != UsePropErrorCode.None) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.prop." + _loc3_));
      }
    }
  }

  enter(): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: PropInfo = null;
    var _loc1_: BagInfo = this._selfInfo.FightBag;
    for (_loc2_ of $each(_loc1_.items)) {
      _loc3_ = new PropInfo(_loc2_);
      _loc3_.Place = _loc2_.Place;
      this._cells[_loc2_.Place].info = _loc3_;
    }
    this.enabled = this._self.customPropEnabled;
    super.enter();
  }

  set enabled(param1: boolean) {
    if ($is(this.parent, SoulState) && RoomManager.Instance.current.type == RoomInfo.ACTIVITY_DUNGEON_ROOM) {
      param1 = false;
    }
    super.enabled = param1;
  }

  set backStyle(param1: string) {
    var _loc2_: DisplayObject = null;
    if (this._backStyle != param1) {
      this._backStyle = param1;
      _loc2_ = this._background;
      this._background = ComponentFactory.Instance.creat(this._backStyle);
      this.addChildAt(this._background, 0);
      ObjectUtils.disposeObject(_loc2_);
    }
  }

  setVisible(param1: boolean): void {
    if (this._localVisible != param1) {
      this._localVisible = param1;
    }
  }

  get enabled(): any { return super.enabled; }
}
$class(CustomPropBar, "game.view.prop.CustomPropBar", {
  fields(this: CustomPropBar) {
    this._selfInfo ??= null;
    this._type ??= 0;
    this._backStyle ??= null;
    this._localVisible = true;
  },
  describe: "a:enabled:Boolean:writeonly;a:backStyle:String:writeonly",
});
