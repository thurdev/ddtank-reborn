// Gerado de `game/view/prop/FightPropBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { StageReferance } from "../../../com/pickgliss/toplevel/StageReferance";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import type { PropCell } from "./PropCell";
import type { PropInfo } from "../../../ddt/data/PropInfo";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class FightPropBar extends Sprite {
  declare _mode: number;
  declare _cells: PropCell[];
  declare _props: PropInfo[];
  declare _self: LocalPlayer;
  declare _background: DisplayObject;
  declare _enabled: boolean;
  declare _inited: boolean;

  constructor(param1: LocalPlayer) {
    super();
    $init(this);
    this._self = param1;
    this.configUI();
    this.addEvent();
    this._inited = true;
  }

  enter(): void {
    this.addEvent();
    this.enabled = this._self.propEnabled;
  }

  leaving(): void {
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  configUI(): void {
    this.drawCells();
  }

  addEvent(): void {
    this._self.addEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__energyChange"));
    this._self.addEventListener(LivingEvent.PROPENABLED_CHANGED, $m(this, "__enabledChanged"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __enabledChanged(param1: LivingEvent): void {
    this.enabled = this._self.propEnabled;
  }

  __keyDown(param1: KeyboardEvent): void {
  }

  __die(param1: LivingEvent): void {
  }

  __changeAttack(param1: LivingEvent): void {
  }

  __energyChange(param1: LivingEvent): void {
    if (this._enabled) {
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
          }
          else {
            _loc1_.enabled = true;
          }
        }
      }
    }
  }

  removeEvent(): void {
    this._self.removeEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__energyChange"));
    this._self.removeEventListener(LivingEvent.PROPENABLED_CHANGED, $m(this, "__enabledChanged"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  drawLayer(): void {
  }

  clearCells(): void {
    var _loc1_: PropCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.info = null;
    }
  }

  drawCells(): void {
  }

  __itemClicked(param1: MouseEvent): void {
    StageReferance.stage.focus = null;
  }

  setMode(param1: number): void {
    param1 |= 0;
    if (this._mode != param1) {
      this._mode = param1;
      this.drawLayer();
    }
  }

  get enabled(): boolean {
    return this._enabled;
  }

  set enabled(param1: boolean) {
    var _loc2_: PropCell = null;
    if (this._enabled != param1) {
      this._enabled = param1;
      if (this._enabled) {
        this.filters = null;
        this.updatePropByEnergy();
      }
      else {
        this.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
      }
      for (_loc2_ of $each(this._cells)) {
        _loc2_.enabled = this._enabled;
      }
    }
  }

  dispose(): void {
    var _loc1_: number = 0;
    this.removeEvent();
    if (this._cells) {
      _loc1_ = 0;
      while (_loc1_ < this._cells.length) {
        this._cells[_loc1_].dispose();
        this._cells[_loc1_] = null;
        _loc1_++;
      }
    }
    this._cells = null;
    if (this._background) {
      ObjectUtils.disposeObject(this._background);
    }
    this._background = null;
    this._self = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FightPropBar, "game.view.prop.FightPropBar", {
  implements: [Disposeable],
  fields(this: FightPropBar) {
    this._mode ??= 0;
    this._cells ??= null;
    this._props ??= null;
    this._self ??= null;
    this._background ??= null;
    this._enabled = true;
    this._inited = false;
    this._mode = SharedManager.Instance.propLayerMode;
    this._cells = [];
    this._props = [];
  },
  describe: "a:enabled:Boolean:readwrite",
});
