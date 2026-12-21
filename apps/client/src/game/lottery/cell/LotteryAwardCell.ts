// Gerado de `lottery/cell/LotteryAwardCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AwardCell } from "../../fightLib/view/AwardCell";
import { LotteryBuffCell } from "./LotteryBuffCell";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { EquipType } from "../../ddt/data/EquipType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class LotteryAwardCell extends Sprite {
  declare _awardCell: AwardCell;
  declare _buffCell: LotteryBuffCell;

  constructor() {
    super();
    $init(this);
  }

  initCell(): void {
    this._awardCell = new AwardCell();
    this.addChild(this._awardCell);
    this._buffCell = new LotteryBuffCell();
    this.addChild(this._buffCell);
  }

  setTemplateId(param1: number, param2: any = null): void {
    param1 |= 0;
    var _loc3_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(param1);
    if (this.isBuffTemplateId(param1)) {
      this._buffCell.info = _loc3_;
    }
  }

  isBuffTemplateId(param1: number): boolean {
    param1 |= 0;
    return param1 == EquipType.PREVENT_KICK || param1 == EquipType.DOUBLE_GESTE_CARD || param1 == EquipType.DOUBLE_EXP_CARD || param1 == EquipType.FREE_PROP_CARD;
  }

  dispose(): void {
    if (this._awardCell) {
      ObjectUtils.disposeObject(this._awardCell);
    }
    this._awardCell = null;
    if (this._buffCell) {
      ObjectUtils.disposeObject(this._buffCell);
    }
    this._buffCell = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LotteryAwardCell, "lottery.cell.LotteryAwardCell", {
  implements: [Disposeable],
  fields(this: LotteryAwardCell) {
    this._awardCell ??= null;
    this._buffCell ??= null;
  },
});
