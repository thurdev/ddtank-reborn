// Gerado de `store/HelpPrompt.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class HelpPrompt extends Component {
  declare _bg9Scale: Scale9CornerImage;
  declare bg9ScalseStyle: string;
  declare contentStyle: string;
  declare contentArr: any[];

  constructor() {
    super();
  }

  onProppertiesUpdate(): void {
    var _loc3_: DisplayObject = null;
    super.onProppertiesUpdate();
    this._bg9Scale = ComponentFactory.Instance.creat(this.bg9ScalseStyle);
    this.addChild(this._bg9Scale);
    var _loc1_: any[] = this.contentStyle.split(/,/g);
    this.contentArr = new Array();
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      _loc3_ = ComponentFactory.Instance.creat(_loc1_[_loc2_]);
      this.addChild(_loc3_);
      this.contentArr.push(_loc3_);
      _loc2_++;
    }
  }

  dispose(): void {
    super.dispose();
    if (this._bg9Scale) {
      ObjectUtils.disposeObject(this._bg9Scale);
    }
    this._bg9Scale = null;
    var _loc1_: number = 0;
    while (_loc1_ < this.contentArr.length) {
      ObjectUtils.disposeObject(this.contentArr[_loc1_]);
      this.contentArr[_loc1_] = null;
      _loc1_++;
    }
    this.contentArr = null;
  }

}
$class(HelpPrompt, "store.HelpPrompt", {
  fields(this: HelpPrompt) {
    this._bg9Scale ??= null;
    this.bg9ScalseStyle ??= null;
    this.contentStyle ??= null;
    this.contentArr ??= null;
  },
  describe: "v:bg9ScalseStyle:String;v:contentStyle:String",
});
