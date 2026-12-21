// Gerado de `ddt/states/FadingBlock.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { StateManager } from "../manager/StateManager";
import { StateType } from "./StateType";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { getTimer } from "@ddt/flash/utils/functions";
import { LoaderSavingManager } from "../../com/pickgliss/loader/LoaderSavingManager";
import type { BaseStateView } from "./BaseStateView";

export class FadingBlock extends Sprite {
  declare _func: Function;
  declare _life: number;
  declare _exected: boolean;
  declare _nextView: BaseStateView;
  declare _showLoading: Function;
  declare _newStart: boolean;
  declare _showed: boolean;
  declare _canSave: boolean;

  constructor(param1: Function, param2: Function) {
    super();
    $init(this);
    this._func = param1;
    this._showLoading = param2;
    this._life = 0;
    this._newStart = true;
    this._canSave = true;
    this.graphics.beginFill(0);
    this.graphics.drawRect(0, 0, 1008, 608);
    this.graphics.endFill();
  }

  setNextState(param1: BaseStateView): void {
    this._nextView = param1;
    this._canSave = StateManager.currentStateType != StateType.LOGIN;
  }

  update(): void {
    if (this.parent == null) {
      LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, 0, false);
    }
    if (this._newStart) {
      if (!StateManager.isShowFadingAnimation) {
        this._func();
        if (this.parent) {
          this.parent.removeChild(this);
        }
        this.dispatchEvent(new Event(Event.COMPLETE));
        this._nextView.fadingComplete();
        return;
      }
      this.alpha = 0;
      this._life = 0;
      this._exected = false;
      this._showed = false;
      this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    }
    else {
      this._life = 1;
      this.alpha = this._life;
      this._exected = false;
    }
    this._newStart = false;
  }

  stopImidily(): void {
    this.parent.removeChild(this);
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    this._newStart = true;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  set executed(param1: boolean) {
    this._exected = param1;
  }

  __enterFrame(param1: Event): void {
    var _loc2_: number = 0;
    var _loc3_: number = NaN;
    if (this._life < 1) {
      this._life += 0.16;
      this.alpha = this._life;
    }
    else if (this._life < 2) {
      _loc2_ = getTimer();
      if (this._canSave) {
        LoaderSavingManager.saveFilesToLocal();
      }
      _loc2_ = getTimer() - _loc2_;
      _loc3_ = _loc2_ / 40 * 0.1;
      this._life += _loc3_ < 0.1 ? 0.1 : _loc3_;
      if (this._life > 2) {
        this._life = 2.01;
      }
      if (!this._exected) {
        this._exected = true;
        this.alpha = 1;
        this._func();
      }
    }
    else if (this._life >= 2) {
      this._life += 0.16;
      this.alpha = 3 - this._life;
      if (this.alpha < 0.2) {
        if (this.parent) {
          this.parent.removeChild(this);
        }
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
        this._newStart = true;
        this.dispatchEvent(new Event(Event.COMPLETE));
        this._nextView.fadingComplete();
      }
    }
  }

}
$class(FadingBlock, "ddt.states.FadingBlock", {
  fields(this: FadingBlock) {
    this._func ??= null;
    this._life ??= NaN;
    this._exected ??= false;
    this._nextView ??= null;
    this._showLoading ??= null;
    this._newStart ??= false;
    this._showed ??= false;
    this._canSave ??= false;
  },
  describe: "a:executed:Boolean:writeonly",
});
