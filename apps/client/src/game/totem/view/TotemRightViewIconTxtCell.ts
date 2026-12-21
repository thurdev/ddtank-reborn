// Gerado de `totem/view/TotemRightViewIconTxtCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Component } from "../../com/pickgliss/ui/core/Component";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class TotemRightViewIconTxtCell extends Sprite {
  declare _iconComponent: Component;
  declare _icon: Bitmap;
  declare _txt: FilterFrameText;
  declare _lineSp: Sprite;

  constructor() {
    super();
    $init(this);
    this._txt = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.iconCell.txt");
    this._lineSp = new Sprite();
    this._lineSp.x = this._txt.x;
    this._lineSp.y = this._txt.y;
    this._iconComponent = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.iconComponent");
  }

  show(param1: number): void {
    param1 |= 0;
    if (param1 == 1) {
      this._icon = ComponentFactory.Instance.creatBitmap("asset.totem.rightView.exp");
      this._iconComponent.tipStyle = null;
      ShowTipManager.Instance.removeTip(this._iconComponent);
    }
    else {
      this._icon = ComponentFactory.Instance.creatBitmap("asset.totem.rightView.honor");
      this._txt.y += 6;
      this._iconComponent.tipData = LanguageMgr.GetTranslation("ddt.totem.rightView.honorTipTxt");
    }
    this._iconComponent.addChild(this._icon);
    this.addChild(this._iconComponent);
    this.addChild(this._txt);
    this.addChild(this._lineSp);
  }

  refresh(param1: number, param2: boolean = false): void {
    param1 |= 0;
    this._txt.text = param1.toString();
    if (param2) {
      this._txt.setTextFormat(new TextFormat(null, null, 16711680));
    }
  }

  rawTextLine(): void {
    this._lineSp.graphics.lineStyle(2, 16711680);
    this._lineSp.graphics.moveTo(0, this._txt.height / 2);
    this._lineSp.graphics.lineTo(this._txt.textWidth + 5, this._txt.height / 2);
    this._lineSp.graphics.endFill();
  }

  clearTextLine(): void {
    this._lineSp.graphics.clear();
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this.clearTextLine();
    this._lineSp = null;
    this._iconComponent = null;
    this._icon = null;
    this._txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemRightViewIconTxtCell, "totem.view.TotemRightViewIconTxtCell", {
  implements: [Disposeable],
  fields(this: TotemRightViewIconTxtCell) {
    this._iconComponent ??= null;
    this._icon ??= null;
    this._txt ??= null;
    this._lineSp ??= null;
  },
});
