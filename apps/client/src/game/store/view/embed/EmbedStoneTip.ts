// Gerado de `store/view/embed/EmbedStoneTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, int } from "@ddt/flash/as3";
import { GoodTip } from "../../../ddt/view/tips/GoodTip";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { GoodTipInfo } from "../../../ddt/view/tips/GoodTipInfo";
import type { InnerRectangle } from "../../../com/pickgliss/geom/InnerRectangle";
import type { TextField } from "@ddt/flash/text/TextField";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class EmbedStoneTip extends GoodTip {
  declare _backInnerRect: InnerRectangle;
  declare _backgoundInnerRectString: string;
  declare _tipTextField: TextField;
  declare _tipTextStyle: string;
  declare _currentData: any;

  static readonly P_backgoundInnerRect: string = "backOutterRect";
  static readonly P_tipTextField: string = "tipTextField";

  constructor() {
    super();
  }

  set backgoundInnerRectString(param1: string) {
    if (this._backgoundInnerRectString == param1) {
      return;
    }
    this._backgoundInnerRectString = param1;
    this._backInnerRect = ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, ComponentFactory.parasArgs(this._backgoundInnerRectString));
    this.onPropertiesChanged(EmbedStoneTip.P_backgoundInnerRect);
  }

  dispose(): void {
    if (this._tipTextField) {
      ObjectUtils.disposeObject(this._tipTextField);
    }
    this._tipTextField = null;
    super.dispose();
  }

  set tipTextField(param1: TextField) {
    if (this._tipTextField == param1) {
      return;
    }
    ObjectUtils.disposeObject(this._tipTextField);
    this._tipTextField = param1;
    this.onPropertiesChanged(EmbedStoneTip.P_tipTextField);
  }

  set tipTextStyle(param1: string) {
    if (this._tipTextStyle == param1) {
      return;
    }
    this._tipTextStyle = param1;
    this.tipTextField = ComponentFactory.Instance.creat(this._tipTextStyle);
  }

  addChildren(): void {
    super.addChildren();
    if (this._tipTextField) {
      this.addChild(this._tipTextField);
    }
    if ($is(this._tipData, DisplayObject)) {
      this.addChild($as(this._tipData, DisplayObject));
    }
  }

  get tipData(): any {
    return this._currentData;
  }

  set tipData(param1: any) {
    var _loc2_: Rectangle = null;
    _loc2_ = null;
    var _loc3_: GoodTipInfo = null;
    if ($as(param1, "String")) {
      if ($is(param1, "String")) {
        this._tipTextField.wordWrap = false;
        this._tipTextField.text = String(param1);
        _loc2_ = this._backInnerRect.getInnerRect(this._tipTextField.width, this._tipTextField.height);
        this._width = this._tipbackgound.width = _loc2_.width;
        this._height = this._tipbackgound.height = _loc2_.height;
      }
      else if ($is(param1, "Array")) {
        this._tipTextField.wordWrap = true;
        this._tipTextField.width = int(param1[1]);
        this._tipTextField.text = String(param1[0]);
        _loc2_ = this._backInnerRect.getInnerRect(this._tipTextField.width, this._tipTextField.height);
        this._width = this._tipbackgound.width = _loc2_.width;
        this._height = this._tipbackgound.height = _loc2_.height;
      }
      this.visible = true;
      this._tipTextField.x = this._backInnerRect.para1;
      this._tipTextField.y = this._backInnerRect.para3;
      this._currentData = param1;
    }
    else if ($as(param1, GoodTipInfo)) {
      _loc3_ = $as(param1, GoodTipInfo);
      this._currentData = _loc3_;
      this.showTip(_loc3_.itemInfo, _loc3_.typeIsSecond);
      this.visible = true;
    }
    else {
      this.visible = false;
      this._currentData = null;
    }
  }

}
$class(EmbedStoneTip, "store.view.embed.EmbedStoneTip", {
  fields(this: EmbedStoneTip) {
    this._backInnerRect ??= null;
    this._backgoundInnerRectString ??= null;
    this._tipTextField ??= null;
    this._tipTextStyle ??= null;
    this._currentData ??= null;
  },
  describe: "a:backgoundInnerRectString:String:writeonly;a:tipTextField:flash.text::TextField:writeonly;a:tipTextStyle:String:writeonly;a:tipData:Object:readwrite",
});
