// Gerado de `game/view/prop/PropCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IDragable } from "../../../ddt/interfaces/IDragable";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITipedDisplay } from "../../../com/pickgliss/ui/core/ITipedDisplay";
import { IAcceptDrag } from "../../../ddt/interfaces/IAcceptDrag";
import { ToolPropInfo } from "../../../ddt/view/tips/ToolPropInfo";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { BitmapManager } from "../../../ddt/manager/BitmapManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DragManager } from "../../../ddt/manager/DragManager";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { KeyboardManager } from "../../../org/aswing/KeyboardManager";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { FightPropMode } from "../../../ddt/data/FightPropMode";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { ShowTipManager } from "../../../com/pickgliss/ui/ShowTipManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { PropInfo } from "../../../ddt/data/PropInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PropCell extends Sprite {
  declare _x: number;
  declare _y: number;
  declare _enabled: boolean;
  declare _info: PropInfo;
  declare _asset: DisplayObject;
  declare _isExist: boolean;
  declare _back: DisplayObject;
  declare _fore: DisplayObject;
  declare _shortcutKey: string;
  declare _shortcutKeyShape: DisplayObject;
  declare _tipInfo: ToolPropInfo;
  declare _tweenMax: TweenLite;
  declare _localVisible: boolean;
  declare _mode: number;
  declare _bitmapMgr: BitmapManager;
  declare _allowDrag: boolean;
  declare _grayFilters: any[];

  constructor(param1: string = null, param2: number = -1, param3: boolean = false) {
    param2 |= 0;
    super();
    $init(this);
    this._bitmapMgr = BitmapManager.getBitmapMgr(BitmapManager.GameView);
    this._shortcutKey = param1;
    this._grayFilters = ComponentFactory.Instance.creatFilters("grayFilter");
    this._mode = param2;
    this.mouseChildren = false;
    this._allowDrag = param3;
    this.configUI();
    this.addEvent();
  }

  get shortcutKey(): string {
    return this._shortcutKey;
  }

  setGrayFilter(): void {
    this.filters = this._grayFilters;
  }

  dragStart(): void {
    if (this._info && this._allowDrag) {
      if (this._enabled) {
        DragManager.startDrag(this, this._info, this._asset, this.stage.mouseX, this.stage.mouseY, "none", false, true, false, false, true);
      }
      else {
        this._asset.filters = this._grayFilters;
        DragManager.startDrag(this, this._info, this._asset, this.stage.mouseX, this.stage.mouseY, "none", false, true, false, false, true);
      }
    }
  }

  dragStop(param1: DragEffect): void {
    KeyboardManager.getInstance().isStopDispatching = false;
    if (param1.target == null || $is(param1.target, PropCell) == false) {
      this.info = this._info;
    }
    var _loc2_: PropCell = $as(param1.target, PropCell);
    var _loc3_: PropInfo = _loc2_.info;
    var _loc4_: boolean = _loc2_._enabled;
    var _loc5_: number = int(SharedManager.Instance.GameKeySets[_loc2_.shortcutKey]);
    _loc2_.info = this.info;
    $dset(SharedManager.Instance.GameKeySets, _loc2_.shortcutKey, SharedManager.Instance.GameKeySets[this.shortcutKey]);
    this.info = _loc3_;
    $dset(SharedManager.Instance.GameKeySets, this.shortcutKey, _loc5_);
    SharedManager.Instance.save();
    _loc2_.enabled = this.enabled;
    this.enabled = _loc4_;
  }

  dragDrop(param1: DragEffect): void {
    if (this._allowDrag) {
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
    }
  }

  getSource(): IDragable {
    return this;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  get tipData(): any {
    return this._tipInfo;
  }

  set tipData(param1: any) {
  }

  get tipDirctions(): string {
    return "5,2,7,1,6,4";
  }

  set tipDirctions(param1: string) {
  }

  get tipGapH(): number {
    return 20;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipGapV(): number {
    return 20;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  get tipStyle(): string {
    return "core.ToolPropTips";
  }

  set tipStyle(param1: string) {
  }

  configUI(): void {
    this._back = this._bitmapMgr.creatBitmapShape("asset.game.prop.ItemBack", null, false, true);
    this.addChild(this._back);
    this._fore = this._bitmapMgr.creatBitmapShape("asset.game.prop.ItemFore", null, false, true);
    this._fore.y = 2;
    this._fore.x = 2;
    this.addChild(this._fore);
    if (this._shortcutKey != null) {
      this._shortcutKeyShape = ComponentFactory.Instance.creatBitmap("asset.game.prop.ShortcutKey" + this._shortcutKey);
      (this._shortcutKeyShape as Bitmap).smoothing = true;
      this._shortcutKeyShape.y = -2;
      this.addChild(this._shortcutKeyShape);
    }
    this._tipInfo = new ToolPropInfo();
    this._tipInfo.showThew = true;
    this.drawLayer();
  }

  drawLayer(): void {
    if (this._shortcutKey == null) {
      return;
    }
    if (this._mode == FightPropMode.VERTICAL) {
      this._shortcutKeyShape.x = 36 - this._shortcutKeyShape.width;
    }
    else {
      this._shortcutKeyShape.x = 0;
    }
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  __mouseOut(param1: MouseEvent): void {
    this.x = this._x;
    this.y = this._y;
    this.scaleX = this.scaleY = 1;
    if (this._shortcutKey != null) {
      this._shortcutKeyShape.scaleX = this._shortcutKeyShape.scaleY = 1;
    }
    if (this._tweenMax) {
      this._tweenMax.pause();
    }
    if (this._enabled) {
      this.filters = null;
    }
    else {
      this.filters = this._grayFilters;
    }
  }

  __mouseOver(param1: MouseEvent): void {
    if (this._info != null) {
      if (this._shortcutKey != null) {
        this._shortcutKeyShape.scaleX = this._shortcutKeyShape.scaleY = 0.9;
      }
      this.x = this._x - 3.6;
      this.y = this._y - 3.6;
      this.scaleX = this.scaleY = 1.2;
      if (this.enabled) {
        if (this._tweenMax == null) {
          this._tweenMax = TweenMax.to(this, 0.5, { "repeat": -1, "yoyo": true, "glowFilter": { "color": 16777011, "alpha": 1, "blurX": 4, "blurY": 4, "strength": 3 } });
        }
        this._tweenMax.play();
      }
      if (this.parent) {
        this.parent.setChildIndex(this, this.parent.numChildren - 1);
      }
    }
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  get info(): PropInfo {
    return this._info;
  }

  setMode(param1: number): void {
    param1 |= 0;
    this._mode = param1;
    this.drawLayer();
  }

  set info(param1: PropInfo) {
    var _loc3_: Bitmap = null;
    //_loc3_ = null;
    ShowTipManager.Instance.removeTip(this);
    this._info = param1;
    var _loc2_: DisplayObject = this._asset;
    if (this._info != null) {
      _loc3_ = ComponentFactory.Instance.creatBitmap("game.crazyTank.view.Prop" + this._info.Template.Pic + "Asset");
      if (_loc3_) {
        _loc3_.smoothing = true;
        _loc3_.x = _loc3_.y = 1;
        _loc3_.width = _loc3_.height = 35;
        this.addChildAt(_loc3_, this.getChildIndex(this._fore));
      }
      this._asset = _loc3_;
      this._tipInfo.info = this._info.Template;
      this._tipInfo.shortcutKey = this._shortcutKey;
      ShowTipManager.Instance.addTip(this);
      this.buttonMode = true;
    }
    else {
      this.buttonMode = false;
    }
    if (_loc2_ != null) {
      ObjectUtils.disposeObject(_loc2_);
    }
  }

  get enabled(): boolean {
    return this._enabled;
  }

  set enabled(param1: boolean) {
    if (this._enabled != param1) {
      this._enabled = param1;
      if (!this._enabled) {
        this.filters = this._grayFilters;
      }
      else {
        this.filters = null;
      }
    }
  }

  get isExist(): boolean {
    return this._isExist;
  }

  set isExist(param1: boolean) {
    this._isExist = param1;
  }

  setPossiton(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._x = param1;
    this._y = param2;
    this.x = this._x;
    this.y = this._y;
  }

  dispose(): void {
    this.removeEvent();
    ShowTipManager.Instance.removeTip(this);
    this.filters = null;
    if (this._tweenMax) {
      this._tweenMax.kill();
    }
    this._tweenMax = null;
    ObjectUtils.disposeObject(this._asset);
    this._asset = null;
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._fore);
    this._fore = null;
    ObjectUtils.disposeObject(this._shortcutKeyShape);
    this._shortcutKeyShape = null;
    ObjectUtils.disposeObject(this._bitmapMgr);
    this._bitmapMgr = null;
    TweenLite.killTweensOf(this);
    ShowTipManager.Instance.removeTip(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  useProp(): void {
    if (this._localVisible) {
      this.dispatchEvent(new MouseEvent(MouseEvent.CLICK));
    }
  }

  get localVisible(): boolean {
    return this._localVisible;
  }

  setVisible(param1: boolean): void {
    if (this._localVisible != param1) {
      this._localVisible = param1;
    }
  }

}
$class(PropCell, "game.view.prop.PropCell", {
  implements: [Disposeable, ITipedDisplay, IDragable, IAcceptDrag],
  fields(this: PropCell) {
    this._x ??= 0;
    this._y ??= 0;
    this._enabled = true;
    this._info ??= null;
    this._asset ??= null;
    this._isExist ??= false;
    this._back ??= null;
    this._fore ??= null;
    this._shortcutKey ??= null;
    this._shortcutKeyShape ??= null;
    this._tipInfo ??= null;
    this._tweenMax ??= null;
    this._localVisible = true;
    this._mode ??= 0;
    this._bitmapMgr ??= null;
    this._allowDrag ??= false;
    this._grayFilters ??= null;
  },
  describe: "a:shortcutKey:String:readonly;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite;a:info:ddt.data::PropInfo:readwrite;a:enabled:Boolean:readwrite;a:isExist:Boolean:readwrite;a:localVisible:Boolean:readonly",
});
