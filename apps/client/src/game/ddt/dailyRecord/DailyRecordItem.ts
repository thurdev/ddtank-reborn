// Gerado de `ddt/dailyRecord/DailyRecordItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DailiyRecordInfo } from "./DailiyRecordInfo";

export class DailyRecordItem extends Sprite {
  declare _content: FilterFrameText;
  declare _vline: Bitmap;
  declare _hline: Bitmap;
  declare str0: string;
  declare str1: string;

  static item_height: number = 35;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._content = ComponentFactory.Instance.creatComponentByStylename("dailyRecord.contentStyle");
    this._vline = ComponentFactory.Instance.creatBitmap("asset.core.dailyRecord.vLine");
    this._hline = ComponentFactory.Instance.creatBitmap("asset.core.dailyRecord.HLine");
    this.addChild(this._content);
    this.addChild(this._vline);
    this.addChild(this._hline);
  }

  setData(param1: number, param2: DailiyRecordInfo): void {
    param1 |= 0;
    var _loc3_: number = 0;
    while (_loc3_ < param2.valueList.length) {
      $dset(this, "str" + _loc3_, param2.valueList[_loc3_]);
      _loc3_++;
    }
    if (this.str0.length > 14) {
      this.str0 = this.str0.substr(0, 14) + "...";
    }
    if (param1 < 9) {
      this._content.htmlText = " " + LanguageMgr.GetTranslation("ddt.dailyRecord.content" + param2.type, param1 + 1, this.str0, this.str1);
    }
    else {
      this._content.htmlText = LanguageMgr.GetTranslation("ddt.dailyRecord.content" + param2.type, param1 + 1, this.str0, this.str1);
    }
  }

  get height(): number {
    return DailyRecordItem.item_height;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._content = null;
    this._vline = null;
    this._hline = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(DailyRecordItem, "ddt.dailyRecord.DailyRecordItem", {
  implements: [Disposeable],
  fields(this: DailyRecordItem) {
    this._content ??= null;
    this._vline ??= null;
    this._hline ??= null;
    this.str0 ??= null;
    this.str1 ??= null;
  },
  describe: "a:height:Number:readonly",
});
