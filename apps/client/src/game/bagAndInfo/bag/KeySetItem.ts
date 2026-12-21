// Gerado de `bagAndInfo/bag/KeySetItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ItemCellView } from "./ItemCellView";
import { IAcceptDrag } from "../../ddt/interfaces/IAcceptDrag";
import { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { DragEffect } from "../cell/DragEffect";
import { DragManager } from "../../ddt/manager/DragManager";
import { PropInfo } from "../../ddt/data/PropInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ToolPropInfo } from "../../ddt/view/tips/ToolPropInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class KeySetItem extends ItemCellView {
  declare _propIndex: number;
  declare _propID: number;
  declare _isGlow: boolean;
  declare glow_mc: Bitmap;
  declare lightingFilter: ColorMatrixFilter;

  constructor(param1: number = 0, param2: number = 0, param3: number = 0, param4: DisplayObject = null, param5: boolean = false) {
    param1 >>>= 0; param2 |= 0; param3 |= 0;
    super(param1, param4, param5);
    this._propIndex = param2;
    this._propID = param3;
    this.glow_mc = ComponentFactory.Instance.creatBitmap("bagAndInfo.bag.keySetGlowAsset");
    this.addChild(this.glow_mc);
    this.glow_mc.visible = false;
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__over$KeySetItem"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__out$KeySetItem"));
    ShowTipManager.Instance.addTip(this);
  }

  dragDrop(param1: DragEffect): void {
    DragManager.acceptDrag(this, DragEffect.NONE);
  }

  __over$KeySetItem(param1: MouseEvent): void {
    this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
  }

  __out$KeySetItem(param1: MouseEvent): void {
    this.filters = null;
  }

  set glow(param1: boolean) {
    this._isGlow = param1;
    this.glow_mc.visible = this._isGlow;
  }

  get glow(): boolean {
    return this._isGlow;
  }

  set propID(param1: number) {
    param1 |= 0;
    this._propID = param1;
  }

  get tipData(): any {
    var _loc1_: PropInfo = new PropInfo(ItemManager.Instance.getTemplateById(this._propID));
    var _loc2_: ToolPropInfo = new ToolPropInfo();
    _loc2_.showThew = true;
    _loc2_.info = _loc1_.Template;
    if (this._propIndex) {
      _loc2_.shortcutKey = this._propIndex.toString();
    }
    return _loc2_;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  set tipData(param1: any) {
  }

  get tipDirctions(): string {
    return "5,2,7,1,6,4";
  }

  set tipDirctions(param1: string) {
  }

  get tipGapH(): number {
    return -15;
  }

  set tipGapH(param1: number) {
    param1 |= 0;
  }

  get tipGapV(): number {
    return 5;
  }

  set tipGapV(param1: number) {
    param1 |= 0;
  }

  get tipStyle(): string {
    return "core.ToolPropTips";
  }

  set tipStyle(param1: string) {
  }

  dispose(): void {
    ShowTipManager.Instance.removeTip(this);
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__over$KeySetItem"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__out$KeySetItem"));
    if (this.glow_mc && this.glow_mc.parent) {
      this.glow_mc.parent.removeChild(this.glow_mc);
    }
    this.glow_mc = null;
    this.lightingFilter = null;
    this.filters = null;
    super.dispose();
  }

}
$class(KeySetItem, "bagAndInfo.bag.KeySetItem", {
  implements: [IAcceptDrag, ITipedDisplay],
  fields(this: KeySetItem) {
    this._propIndex ??= 0;
    this._propID ??= 0;
    this._isGlow = false;
    this.glow_mc ??= null;
    this.lightingFilter ??= null;
  },
  describe: "a:glow:Boolean:readwrite;a:propID:int:writeonly;a:tipData:Object:readwrite;a:tipDirctions:String:readwrite;a:tipGapH:int:readwrite;a:tipGapV:int:readwrite;a:tipStyle:String:readwrite",
});
