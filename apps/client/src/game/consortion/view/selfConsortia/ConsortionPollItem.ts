// Gerado de `consortion/view/selfConsortia/ConsortionPollItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { ConsortionPollInfo } from "../../data/ConsortionPollInfo";

export class ConsortionPollItem extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _selectedBtn: SelectedCheckButton;
  declare _name: FilterFrameText;
  declare _count: FilterFrameText;
  declare _info: ConsortionPollInfo;
  declare _selected: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.pollItem.bg");
    this._selectedBtn = ComponentFactory.Instance.creatComponentByStylename("consortion.pollItem.selected");
    this._name = ComponentFactory.Instance.creatComponentByStylename("consortion.pollItem.name");
    this._count = ComponentFactory.Instance.creatComponentByStylename("consortion.pollItem.count");
    this.addChild(this._bg);
    this.addChild(this._selectedBtn);
    this.addChild(this._name);
    this.addChild(this._count);
    this._bg.visible = false;
  }

  set info(param1: ConsortionPollInfo) {
    this._info = param1;
    this._name.text = this._info.pollName;
    this._count.text = String(this._info.pollCount);
  }

  get info(): ConsortionPollInfo {
    return this._info;
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
  }

  __overHandler(param1: MouseEvent): void {
    if (!this.selected) {
      this._bg.visible = true;
      this._bg.setFrame(1);
    }
  }

  __outHandler(param1: MouseEvent): void {
    if (!this.selected) {
      this._bg.visible = false;
      this._bg.setFrame(1);
    }
  }

  set selected(param1: boolean) {
    this._selected = param1;
    this._bg.visible = this._selected;
    if (this._selected) {
      this._bg.setFrame(2);
    }
    this._selectedBtn.selected = this._selected;
  }

  get selected(): boolean {
    return this._selected;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._selectedBtn = null;
    this._name = null;
    this._count = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionPollItem, "consortion.view.selfConsortia.ConsortionPollItem", {
  implements: [Disposeable],
  fields(this: ConsortionPollItem) {
    this._bg ??= null;
    this._selectedBtn ??= null;
    this._name ??= null;
    this._count ??= null;
    this._info ??= null;
    this._selected ??= false;
  },
  describe: "a:info:consortion.data::ConsortionPollInfo:readwrite;a:selected:Boolean:readwrite",
});
