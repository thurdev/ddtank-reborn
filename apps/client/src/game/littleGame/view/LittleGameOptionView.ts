// Gerado de `littleGame/view/LittleGameOptionView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { OptionLeftView } from "./OptionLeftView";
import { OptionRightView } from "./OptionRightView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class LittleGameOptionView extends Sprite {
  declare _leftView: OptionLeftView;
  declare _rightView: OptionRightView;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._leftView = new OptionLeftView();
    this.addChild(this._leftView);
    this._rightView = new OptionRightView();
    this.addChild(this._rightView);
  }

  addEvent(): void {
  }

  dispose(): void {
    if (this._leftView) {
      ObjectUtils.disposeObject(this._leftView);
    }
    this._leftView = null;
    if (this._rightView) {
      ObjectUtils.disposeObject(this._rightView);
    }
    this._rightView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LittleGameOptionView, "littleGame.view.LittleGameOptionView", {
  implements: [Disposeable],
  fields(this: LittleGameOptionView) {
    this._leftView ??= null;
    this._rightView ??= null;
  },
});
