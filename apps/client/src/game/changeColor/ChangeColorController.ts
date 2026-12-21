// Gerado de `changeColor/ChangeColorController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ChangeColorModel } from "./ChangeColorModel";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { ChangeColorFrame } from "./view/ChangeColorFrame";

export class ChangeColorController {
  declare _changeColorModel: ChangeColorModel;
  declare _changeColorFrame: ChangeColorFrame;

  constructor() {
    $init(this);
  }

  get changeColorModel(): ChangeColorModel {
    if (!this._changeColorModel) {
      this._changeColorModel = new ChangeColorModel();
    }
    return this._changeColorModel;
  }

  show(): void {
    if (!this._changeColorFrame) {
      this._changeColorFrame = ComponentFactory.Instance.creatComponentByStylename("changeColor.ChangeColorFrame");
      this._changeColorFrame.moveEnable = false;
      this._changeColorFrame.changeColorController = this;
      this._changeColorFrame.show();
    }
  }

  close(): void {
    if (this._changeColorFrame) {
      ObjectUtils.disposeObject(this._changeColorFrame);
      this._changeColorFrame = null;
    }
    if (this._changeColorModel) {
      this._changeColorModel = null;
    }
  }

}
$class(ChangeColorController, "changeColor.ChangeColorController", {
  fields(this: ChangeColorController) {
    this._changeColorModel ??= null;
    this._changeColorFrame ??= null;
  },
  describe: "a:changeColorModel:changeColor::ChangeColorModel:readonly",
});
