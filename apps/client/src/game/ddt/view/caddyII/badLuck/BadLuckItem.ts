// Gerado de `ddt/view/caddyII/badLuck/BadLuckItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";

export class BadLuckItem extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _sortText: FilterFrameText;
  declare _nameText: FilterFrameText;
  declare _numberText: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.bacLuckItemBG");
    this._sortText = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.sortTxt");
    this._nameText = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.NameTxt");
    this._numberText = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.NumberTxt");
    this.addChild(this._bg);
    this.addChild(this._sortText);
    this.addChild(this._nameText);
    this.addChild(this._numberText);
  }

  update(param1: number, param2: string, param3: number): void {
    param1 |= 0; param3 |= 0;
    this._bg.setFrame(param1 % 2 + 1);
    this._sortText.text = param1 + 1 + "th";
    this._nameText.text = param2;
    this._numberText.text = param3.toString();
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._sortText) {
      ObjectUtils.disposeObject(this._sortText);
    }
    this._sortText = null;
    if (this._nameText) {
      ObjectUtils.disposeObject(this._nameText);
    }
    this._nameText = null;
    if (this._numberText) {
      ObjectUtils.disposeObject(this._numberText);
    }
    this._numberText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BadLuckItem, "ddt.view.caddyII.badLuck.BadLuckItem", {
  implements: [Disposeable],
  fields(this: BadLuckItem) {
    this._bg ??= null;
    this._sortText ??= null;
    this._nameText ??= null;
    this._numberText ??= null;
  },
});
