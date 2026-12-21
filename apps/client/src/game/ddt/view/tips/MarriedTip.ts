// Gerado de `ddt/view/tips/MarriedTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { OneLineTip } from "./OneLineTip";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { Point } from "@ddt/flash/geom/Point";
import type { TextFormat } from "@ddt/flash/text/TextFormat";

export class MarriedTip extends OneLineTip {
  declare _nickNameTF: TextFormat;

  constructor() {
    super();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.MarriedTipBg");
    this._contentTxt = ComponentFactory.Instance.creatComponentByStylename("core.commonTipText");
    this._nickNameTF = ComponentFactory.Instance.model.getSet("core.MarriedTipNickNameTF");
    this.addChild(this._bg);
    this.addChild(this._contentTxt);
  }

  set tipData(param1: any) {
    if (param1 != this._data) {
      this._data = param1;
      this._contentTxt.text = LanguageMgr.GetTranslation("core.MarriedTipLatterText" + String(!!Boolean(this._data.gender) ? "Husband" : "Wife"), this._data.nickName);
      this._contentTxt.setTextFormat(this._nickNameTF, 0, this._contentTxt.length - 3);
      this.updateTransform();
    }
  }

  fitTextWidth(): void {
    var _loc3_: string = null;
    var _loc4_: number = 0;
    var _loc1_: Point = this.localToGlobal(new Point(0, 0));
    var _loc2_: number = int(_loc1_.x + this.width - 1000);
    if (_loc2_ > 0) {
      _loc3_ = this._contentTxt.text;
      this._contentTxt.text = _loc3_.substring(0, _loc3_.length - 3);
      _loc4_ = this._contentTxt.getCharIndexAtPoint(this._contentTxt.width - _loc2_ - 20, 5);
      this._contentTxt.text = this._contentTxt.text.substring(0, _loc4_) + "..." + _loc3_.substr(_loc3_.length - 3);
    }
    this._contentTxt.setTextFormat(this._nickNameTF, 0, this._contentTxt.length - 3);
    this.updateTransform();
  }

  set x(param1: number) {
    param1 = +param1;
    super.x = param1;
    this.fitTextWidth();
  }

  get tipData(): any { return super.tipData; }
  get x(): any { return super.x; }
}
$class(MarriedTip, "ddt.view.tips.MarriedTip", {
  fields(this: MarriedTip) {
    this._nickNameTF ??= null;
  },
  describe: "a:tipData:Object:writeonly;a:x:Number:writeonly",
});
