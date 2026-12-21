// Gerado de `gemstone/items/ExpBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class ExpBar extends Sprite {
  declare _groudPic: Bitmap;
  declare _curPic: Bitmap;
  declare _curPicContent: Sprite;
  declare _totalLen: number;
  declare _expBarTxt: FilterFrameText;
  declare _maskMC: Sprite;
  declare _per: number;
  declare curNum: number;
  declare totalNum: number;
  declare id: number;
  declare stylename: string;
  declare _oldX: number;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._groudPic = ComponentFactory.Instance.creatBitmap("gemstone.expBack");
    this.addChild(this._groudPic);
    this._curPic = ComponentFactory.Instance.creatBitmap("gemstone.expFrome");
    this.addChild(this._curPic);
    this._expBarTxt = ComponentFactory.Instance.creatComponentByStylename("expBarTxt");
    this._expBarTxt.text = "0";
    this.addChild(this._expBarTxt);
    this._maskMC = new Sprite();
    this._maskMC.graphics.beginFill(0);
    this._maskMC.graphics.drawRect(5, 1, 196, this._groudPic.height);
    this._maskMC.graphics.endFill();
    this.addChild(this._maskMC);
    this._maskMC.alpha = 0.2;
    this._curPic.mask = this._maskMC;
    this._oldX = int(this._curPic.x);
  }

  beginChanges(): void {
  }

  commitChanges(): void {
  }

  initBar(param1: number, param2: number, param3: boolean = false): void {
    param1 |= 0; param2 |= 0;
    if (param3) {
      this._curPic.x = this._oldX;
      this._expBarTxt.text = "0" + "/" + "0";
      return;
    }
    if (param1 == 0) {
      this._curPic.x = this._oldX;
      this._expBarTxt.text = String(param1) + "/" + param2;
      return;
    }
    if (this._curPic.x != this._oldX) {
      this._curPic.x = this._oldX;
    }
    this._expBarTxt.text = String(param1) + "/" + param2;
    this.curNum = param1;
    this.totalNum = param2;
    this._per = this.curNum / this.totalNum;
    this._curPic.x = this._curPic.x + this._per * (this._groudPic.width - 10);
  }

  upData(param1: number): void {
    param1 |= 0;
    this.curNum = this.curNum + param1;
    this._per = Number(this.curNum / this.totalNum);
    this._expBarTxt.text = String(this.curNum);
    this._curPic.x = this._curPic.x + this._per * (this._curPic.width - 80);
  }

  dispose(): void {
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpBar, "gemstone.items.ExpBar", {
  implements: [Disposeable],
  fields(this: ExpBar) {
    this._groudPic ??= null;
    this._curPic ??= null;
    this._curPicContent ??= null;
    this._totalLen ??= 0;
    this._expBarTxt ??= null;
    this._maskMC ??= null;
    this._per = 0;
    this.curNum = 0;
    this.totalNum = 0;
    this.id ??= 0;
    this.stylename ??= null;
    this._oldX ??= 0;
  },
  describe: "v:curNum:int;v:totalNum:int;v:id:int;v:stylename:String",
});
