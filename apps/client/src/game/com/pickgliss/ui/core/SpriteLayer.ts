// Gerado de `com/pickgliss/ui/core/SpriteLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { LayerManager } from "../LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { DisplayUtils } from "../../utils/DisplayUtils";
import { StageReferance } from "../../toplevel/StageReferance";
import { ComponentFactory } from "../ComponentFactory";
import { ComponentSetting } from "../ComponentSetting";

export class SpriteLayer extends Sprite {
  declare _blackGoundList: DisplayObject[];
  declare _alphaGoundList: DisplayObject[];
  declare _blackGound: Sprite;
  declare _alphaGound: Sprite;
  declare _autoClickTotop: boolean;

  constructor(param1: boolean = false) {
    super();
    $init(this);
    this.init();
    this.mouseEnabled = param1;
  }

  init(): void {
    this._blackGoundList = [];
    this._alphaGoundList = [];
  }

  addTolayer(param1: DisplayObject, param2: number, param3: boolean): void {
    param2 |= 0;
    if (param2 == LayerManager.BLCAK_BLOCKGOUND) {
      if (this._blackGoundList.indexOf(param1) != -1) {
        this._blackGoundList.splice(this._blackGoundList.indexOf(param1), 1);
      }
      this._blackGoundList.push(param1);
    }
    else if (param2 == LayerManager.ALPHA_BLOCKGOUND) {
      if (this._alphaGoundList.indexOf(param1) != -1) {
        this._alphaGoundList.splice(this._alphaGoundList.indexOf(param1), 1);
      }
      this._alphaGoundList.push(param1);
    }
    param1.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onChildRemoveFromStage"));
    if (param3) {
      param1.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onFocusChange"));
    }
    if (this._autoClickTotop) {
      param1.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onClickToTop"));
    }
    this.addChild(param1);
    this.arrangeBlockGound();
    if (param3) {
      this.focusTopLayerDisplay();
    }
  }

  __onClickToTop(param1: MouseEvent): void {
    var _loc2_: DisplayObject = $as(param1.currentTarget, DisplayObject);
    this.addChild(_loc2_);
    this.focusTopLayerDisplay();
  }

  __onFocusChange(param1: Event): void {
    var _loc2_: DisplayObject = $as(param1.currentTarget, DisplayObject);
    _loc2_.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onFocusChange"));
    this.focusTopLayerDisplay(_loc2_);
  }

  __onChildRemoveFromStage(param1: Event): void {
    var _loc2_: DisplayObject = $as(param1.currentTarget, DisplayObject);
    _loc2_.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onChildRemoveFromStage"));
    _loc2_.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onClickToTop"));
    if (this._blackGoundList.indexOf(_loc2_) != -1) {
      this._blackGoundList.splice(this._blackGoundList.indexOf(_loc2_), 1);
    }
    if (this._alphaGoundList.indexOf(_loc2_) != -1) {
      this._alphaGoundList.splice(this._alphaGoundList.indexOf(_loc2_), 1);
    }
    this.arrangeBlockGound();
  }

  arrangeBlockGound(): void {
    var _loc1_: DisplayObject = null;
    var _loc2_: number = 0;
    if (this.blackGound.parent) {
      this.blackGound.parent.removeChild(this.blackGound);
    }
    if (this.alphaGound.parent) {
      this.alphaGound.parent.removeChild(this.alphaGound);
    }
    if (this._blackGoundList.length > 0) {
      _loc1_ = this._blackGoundList[this._blackGoundList.length - 1];
      _loc2_ = this.getChildIndex(_loc1_);
      this.addChildAt(this.blackGound, _loc2_);
    }
    if (this._alphaGoundList.length > 0) {
      _loc1_ = this._alphaGoundList[this._alphaGoundList.length - 1];
      _loc2_ = this.getChildIndex(_loc1_);
      this.addChildAt(this.alphaGound, _loc2_);
    }
  }

  focusTopLayerDisplay(param1: DisplayObject = null): void {
    var _loc2_: InteractiveObject = null;
    var _loc4_: DisplayObject = null;
    var _loc3_: number = 0;
    while (_loc3_ < this.numChildren) {
      _loc4_ = this.getChildAt(_loc3_);
      if (_loc4_ != param1) {
        _loc2_ = $as(_loc4_, InteractiveObject);
      }
      _loc3_++;
    }
    if (!DisplayUtils.isTargetOrContain(StageReferance.stage.focus, _loc2_)) {
      StageReferance.stage.focus = _loc2_;
    }
  }

  get backGroundInParent(): boolean {
    if (this._blackGoundList.length > 0 || this._alphaGoundList.length > 0) {
      return true;
    }
    return false;
  }

  get blackGound(): Sprite {
    if (this._blackGound == null) {
      this._blackGound = new Sprite();
      this._blackGound.graphics.beginFill(0, 0.4);
      this._blackGound.graphics.drawRect(-500, -200, 2000, 1000);
      this._blackGound.graphics.endFill();
      this._blackGound.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onBlackGoundMouseDown"));
    }
    return this._blackGound;
  }

  __onBlackGoundMouseDown(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    StageReferance.stage.focus = $as(this._blackGoundList[this._blackGoundList.length - 1], InteractiveObject);
  }

  get alphaGound(): Sprite {
    if (this._alphaGound == null) {
      this._alphaGound = new Sprite();
      this._alphaGound.graphics.beginFill(0, 0.001);
      this._alphaGound.graphics.drawRect(-500, -200, 2000, 1000);
      this._alphaGound.graphics.endFill();
      this._alphaGound.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onAlphaGoundDownClicked"));
      this._alphaGound.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__onAlphaGoundUpClicked"));
    }
    return this._alphaGound;
  }

  __onAlphaGoundDownClicked(param1: MouseEvent): void {
    var _loc2_: DisplayObject = null;
    _loc2_ = null;
    _loc2_ = this._alphaGoundList[this._alphaGoundList.length - 1];
    _loc2_.filters = ComponentFactory.Instance.creatFilters(ComponentSetting.ALPHA_LAYER_FILTER);
    StageReferance.stage.focus = $as(_loc2_, InteractiveObject);
  }

  __onAlphaGoundUpClicked(param1: MouseEvent): void {
    var _loc2_: DisplayObject = this._alphaGoundList[this._alphaGoundList.length - 1];
    _loc2_.filters = null;
  }

  set autoClickTotop(param1: boolean) {
    if (this._autoClickTotop == param1) {
      return;
    }
    this._autoClickTotop = param1;
  }

}
$class(SpriteLayer, "com.pickgliss.ui.core.SpriteLayer", {
  fields(this: SpriteLayer) {
    this._blackGoundList ??= null;
    this._alphaGoundList ??= null;
    this._blackGound ??= null;
    this._alphaGound ??= null;
    this._autoClickTotop ??= false;
  },
  describe: "a:backGroundInParent:Boolean:readonly;a:autoClickTotop:Boolean:writeonly",
});
