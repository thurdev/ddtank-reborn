// Gerado de `farm/view/compose/item/ComposeItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../../ddt/utils/PositionUtils";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { BagInfo } from "../../../../ddt/data/BagInfo";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { ItemTemplateInfo } from "../../../../ddt/data/goods/ItemTemplateInfo";

export class ComposeItem extends BaseCell {
  declare _tbxUseCount: FilterFrameText;
  declare _tbxCount: FilterFrameText;
  declare _total: number;
  declare _need: number;

  constructor(param1: DisplayObject) {
    super(param1);
  }

  createChildren(): void {
    super.createChildren();
    this._tbxCount = ComponentFactory.Instance.creatComponentByStylename("farmHouse.text.composeCount1");
    this._tbxCount.mouseEnabled = false;
    this._tbxUseCount = ComponentFactory.Instance.creatComponentByStylename("farmHouse.text.composeCount2");
    this._tbxUseCount.mouseEnabled = false;
  }

  updateSize(param1: Sprite): void {
    PositionUtils.setPos(param1, "farm.componseItem.cellPos");
    param1.width = 50;
    param1.height = 50;
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    this.addChild(this._tbxUseCount);
    this.addChild(this._tbxCount);
    if (param1) {
      this._total = PlayerManager.Instance.Self.getBag(BagInfo.VEGETABLE).getItemCountByTemplateId(param1.TemplateID);
      this._tbxCount.text = this._total.toString();
    }
    else {
      this._tbxCount.text = "";
      this._tbxUseCount.text = "";
    }
  }

  set useCount(param1: number) {
    param1 |= 0;
    this._need = param1;
    this._tbxUseCount.text = param1 > 0 ? "/" + param1.toString() : "";
    this.fixPos();
  }

  fixPos(): void {
    if (this._tbxCount && this._tbxUseCount) {
      this._tbxUseCount.x = this.width - this._tbxUseCount.width - 6;
      this._tbxCount.x = this._tbxUseCount.x - this._tbxCount.textWidth - 1;
    }
  }

  get maxCount(): number {
    return int(this._total / this._need);
  }

  dispose(): void {
    this._need = 0;
    this._total = 0;
    if (this._tbxUseCount) {
      ObjectUtils.disposeObject(this._tbxUseCount);
      this._tbxUseCount = null;
    }
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
      this._tbxCount = null;
    }
    super.dispose();
  }

  get info(): any { return super.info; }
}
$class(ComposeItem, "farm.view.compose.item.ComposeItem", {
  fields(this: ComposeItem) {
    this._tbxUseCount ??= null;
    this._tbxCount ??= null;
    this._total ??= 0;
    this._need ??= 0;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:writeonly;a:useCount:int:writeonly;a:maxCount:int:readonly",
});
