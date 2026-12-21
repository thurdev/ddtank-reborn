// Gerado de `ddt/view/tips/PayBuffListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { BuffInfo } from "../../data/BuffInfo";
import type { Point } from "@ddt/flash/geom/Point";

export class PayBuffListItem extends Sprite {
  declare _icon: DisplayObject;
  declare _labelField: FilterFrameText;
  declare _timeField: FilterFrameText;
  declare _w: number;
  declare _h: number;
  declare _countField: FilterFrameText;

  constructor(param1: BuffInfo) {
    super();
    $init(this);
    this._icon = this.addChild(ComponentFactory.Instance.creatBitmap("asset.core.payBuffAsset" + param1.Type));
    var _loc2_: Point = ComponentFactory.Instance.creatCustomObject("asset.core.PayBuffIconSize");
    this._icon.width = _loc2_.x;
    this._icon.height = _loc2_.y;
    this._labelField = ComponentFactory.Instance.creatComponentByStylename("asset.core.PayBuffTipLabel");
    this._labelField.text = param1.buffName;
    this.addChild(this._labelField);
    this._countField = ComponentFactory.Instance.creatComponentByStylename("asset.core.PayBuffTipCount");
    if (param1.maxCount > 0 && param1.isSelf) {
      this._countField.text = param1.ValidCount + "/" + param1.maxCount;
    }
    this.addChild(this._countField);
    this._timeField = ComponentFactory.Instance.creatComponentByStylename("asset.core.PayBuffTipTime");
    this._timeField.text = param1.day + LanguageMgr.GetTranslation("day");
    this.addChild(this._timeField);
    this._h = int(this._icon.height);
    this._w = int(this._timeField.x + this._timeField.width);
  }

  get width(): number {
    return this._w;
  }

  get height(): number {
    return this._h;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    ObjectUtils.disposeObject(this._labelField);
    this._labelField = null;
    ObjectUtils.disposeObject(this._timeField);
    this._timeField = null;
    ObjectUtils.disposeObject(this._countField);
    this._countField = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set width(value: any) { super.width = value; }
  set height(value: any) { super.height = value; }
}
$class(PayBuffListItem, "ddt.view.tips.PayBuffListItem", {
  implements: [Disposeable],
  fields(this: PayBuffListItem) {
    this._icon ??= null;
    this._labelField ??= null;
    this._timeField ??= null;
    this._w ??= 0;
    this._h ??= 0;
    this._countField ??= null;
  },
  describe: "a:width:Number:readonly;a:height:Number:readonly",
});
