// Gerado de `calendar/view/SignAwardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class SignAwardCell extends BaseCell {
  declare _bigBack: DisplayObject;
  declare _nameField: FilterFrameText;
  declare _tbxCount: FilterFrameText;

  constructor() {
    super(ComponentFactory.Instance.creatBitmap("Calendar.SignedAward.CellBack"));
    this._bigBack = ComponentFactory.Instance.creatBitmap("Calendar.SignedAward.BigCellBack");
    this.addChildAt(this._bigBack, 0);
    this._nameField = ComponentFactory.Instance.creatComponentByStylename("Calendar.AwardNameField");
    this.addChild(this._nameField);
    this._tbxCount = ComponentFactory.Instance.creatComponentByStylename("SignedAwardCellCount");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
  }

  setCount(param1: number): void {
    param1 |= 0;
    if (param1 > 0) {
      this._tbxCount.text = param1.toString();
    }
    else {
      this._tbxCount.text = "";
    }
    this._tbxCount.x = 49 - this._tbxCount.width;
    this._tbxCount.y = 49 - this._tbxCount.height;
    this.setChildIndex(this._tbxCount, this.numChildren - 1);
  }

  createChildren(): void {
    super.createChildren();
    this._picPos = ComponentFactory.Instance.creatCustomObject("Calendar.Award.pic.TopLeft");
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    if (this._info) {
      this._nameField.text = this._info.Name;
    }
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bigBack);
    this._bigBack = null;
    ObjectUtils.disposeObject(this._tbxCount);
    this._tbxCount = null;
    super.dispose();
  }

  get info(): any { return super.info; }
}
$class(SignAwardCell, "calendar.view.SignAwardCell", {
  fields(this: SignAwardCell) {
    this._bigBack ??= null;
    this._nameField ??= null;
    this._tbxCount ??= null;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:writeonly",
});
