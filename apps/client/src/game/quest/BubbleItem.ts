// Gerado de `quest/BubbleItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";

export class BubbleItem extends Sprite {
  declare _typeText: FilterFrameText;
  declare _infoText: FilterFrameText;
  declare _stateText: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this._init();
  }

  _init(): void {
    this._typeText = ComponentFactory.Instance.creatComponentByStylename("toolbar.bubbleTypeTxt");
    this._typeText.mouseEnabled = false;
    this._infoText = ComponentFactory.Instance.creatComponentByStylename("toolbar.bubbleInfoTxt");
    this._infoText.mouseEnabled = false;
    this._stateText = ComponentFactory.Instance.creatComponentByStylename("toolbar.bubbleStateTxt");
    this._stateText.mouseEnabled = false;
    this.addChild(this._typeText);
    this.addChild(this._infoText);
    this.addChild(this._stateText);
    super.graphics.beginFill(65280, 0);
    super.graphics.drawRect(0, this._stateText.y, this._stateText.x + this._stateText.width, this._stateText.height);
  }

  setTextInfo(param1: string, param2: string, param3: string): void {
    this._typeText.htmlText = param1;
    this._infoText.htmlText = param2;
    this._stateText.htmlText = param3;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._typeText);
    ObjectUtils.disposeObject(this._infoText);
    ObjectUtils.disposeObject(this._stateText);
    this._typeText = null;
    this._infoText = null;
    this._stateText = null;
  }

}
$class(BubbleItem, "quest.BubbleItem", {
  implements: [Disposeable],
  fields(this: BubbleItem) {
    this._typeText ??= null;
    this._infoText ??= null;
    this._stateText ??= null;
  },
});
