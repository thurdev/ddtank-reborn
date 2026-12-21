// Gerado de `store/view/embed/EmbedBackoutButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IDragable } from "../../../ddt/interfaces/IDragable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { EmbedStoneCell } from "./EmbedStoneCell";
import type { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DragEffect } from "../../../bagAndInfo/cell/DragEffect";

export class EmbedBackoutButton extends Sprite {
  declare _enabel: boolean;
  declare _dragTarget: EmbedStoneCell;
  declare myColorMatrix_filter: ColorMatrixFilter;
  declare lightingFilter: ColorMatrixFilter;
  declare isAction: boolean;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.embedBackoutBtn");
    this.addChild(_loc1_);
    this.buttonMode = true;
    this.addEvent();
    this.myColorMatrix_filter = ComponentFactory.Instance.creatFilters("store.myColorFilter")[0];
    this.lightingFilter = ComponentFactory.Instance.creatFilters("store.lightFilter")[0];
  }

  __mouseOver(param1: MouseEvent): void {
    this.filters = [this.lightingFilter];
  }

  __mouseOut(param1: MouseEvent): void {
    this.filters = null;
  }

  dragStop(param1: DragEffect): void {
    this.mouseEnabled = true;
    this.isAction = false;
  }

  set enable(param1: boolean) {
    this._enabel = param1;
    this.buttonMode = param1;
    if (param1) {
      this.addEvent();
      this.filters = null;
    }
    else {
      this.removeEvent();
      this.filters = [this.myColorMatrix_filter];
    }
  }

  get enable(): boolean {
    return this._enabel;
  }

  getSource(): IDragable {
    return this;
  }

  getDragData(): any {
    return this;
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__mouseOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__mouseOut"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._dragTarget) {
      ObjectUtils.disposeObject(this._dragTarget);
    }
    this._dragTarget = null;
    this.lightingFilter = null;
    this.myColorMatrix_filter = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(EmbedBackoutButton, "store.view.embed.EmbedBackoutButton", {
  implements: [IDragable],
  fields(this: EmbedBackoutButton) {
    this._enabel ??= false;
    this._dragTarget ??= null;
    this.myColorMatrix_filter ??= null;
    this.lightingFilter ??= null;
    this.isAction ??= false;
  },
  describe: "v:isAction:Boolean;a:enable:Boolean:readwrite",
});
