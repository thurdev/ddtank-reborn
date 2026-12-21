// Gerado de `com/pickgliss/ui/tip/BaseTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../core/Component";
import { ITip } from "./ITip";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ComponentFactory } from "../ComponentFactory";
import type { Image } from "../image/Image";

export class BaseTip extends Component {
  declare _tipbackgound: Image;
  declare _tipbackgoundstyle: string;

  static readonly P_tipbackgound: string = "tipbackgound";

  constructor() {
    super();
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  dispose(): void {
    if (this._tipbackgound) {
      ObjectUtils.disposeObject(this._tipbackgound);
    }
    this._tipbackgound = null;
    super.dispose();
  }

  set tipbackgound(param1: Image) {
    if (this._tipbackgound == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._tipbackgound);
    this._tipbackgound = param1;
    this.onPropertiesChanged(BaseTip.P_tipbackgound);
  }

  set tipbackgoundstyle(param1: string) {
    if (this._tipbackgoundstyle == param1) {
      return;
    }
    this._tipbackgoundstyle = param1;
    this.tipbackgound = ComponentFactory.Instance.creat(this._tipbackgoundstyle);
  }

  addChildren(): void {
    super.addChildren();
    if (this._tipbackgound) {
      this.addChild(this._tipbackgound);
    }
  }

}
$class(BaseTip, "com.pickgliss.ui.tip.BaseTip", {
  implements: [ITip],
  fields(this: BaseTip) {
    this._tipbackgound ??= null;
    this._tipbackgoundstyle ??= null;
  },
  describe: "a:tipbackgound:com.pickgliss.ui.image::Image:writeonly;a:tipbackgoundstyle:String:writeonly",
});
