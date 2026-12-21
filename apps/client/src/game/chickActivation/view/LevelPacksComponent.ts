// Gerado de `chickActivation/view/LevelPacksComponent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";

export class LevelPacksComponent extends Component {
  declare levelIndex: number;
  declare isGray: boolean;

  constructor() {
    super();
    this.tipStyle = "chickActivation.view.ChickActivationTip";
    this.tipDirctions = "0,1,2,7,3,6";
    this.mouseChildren = false;
  }

  buttonGrayFilters(param1: boolean): void {
    if (param1) {
      this.buttonMode = false;
      this.isGray = false;
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this.buttonMode = true;
      this.isGray = true;
      this.filters = null;
    }
  }

}
$class(LevelPacksComponent, "chickActivation.view.LevelPacksComponent", {
  fields(this: LevelPacksComponent) {
    this.levelIndex ??= 0;
    this.isGray ??= false;
  },
  describe: "v:levelIndex:int;v:isGray:Boolean",
});
