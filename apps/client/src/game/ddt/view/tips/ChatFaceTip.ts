// Gerado de `ddt/view/tips/ChatFaceTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ITip } from "../../../com/pickgliss/ui/tip/ITip";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { TextField } from "@ddt/flash/text/TextField";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ChatFaceTip extends Sprite {
  declare _minW: number;
  declare _minH: number;
  declare tip_txt: FilterFrameText;
  declare _tempData: any;

  constructor() {
    super();
    $init(this);
    this.tip_txt = ComponentFactory.Instance.creat("core.ChatFaceTxt");
    this.tip_txt.border = true;
    this.tip_txt.background = true;
    this.tip_txt.backgroundColor = 16777215;
    this.tip_txt.borderColor = 3355443;
    this.tip_txt.mouseEnabled = false;
    this._minW = int(this.tip_txt.width);
    this.mouseChildren = false;
    this.init();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this.tip_txt);
    this.tip_txt = null;
    ObjectUtils.disposeObject(this);
  }

  get tipData(): any {
    return this._tempData;
  }

  set tipData(param1: any) {
    if ($is(param1, "String") && param1 != "") {
      this.tip_txt.width = this.updateW(String(param1));
      this.tip_txt.text = String(param1);
      this.visible = true;
    }
    else {
      this.visible = false;
    }
    this._tempData = param1;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  init(): void {
    this.addChild(this.tip_txt);
  }

  updateW(param1: string): number {
    var _loc2_: TextField = new TextField();
    _loc2_.autoSize = TextFieldAutoSize.LEFT;
    _loc2_.text = param1;
    if (_loc2_.width < this._minW) {
      return this._minW;
    }
    return int(_loc2_.width + 8);
  }

}
$class(ChatFaceTip, "ddt.view.tips.ChatFaceTip", {
  implements: [Disposeable, ITip],
  fields(this: ChatFaceTip) {
    this._minW ??= 0;
    this._minH ??= 0;
    this.tip_txt ??= null;
    this._tempData ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
