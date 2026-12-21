// Gerado de `farm/modelx/FieldVO.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { TimeManager } from "../../ddt/manager/TimeManager";

export class FieldVO {
  declare fieldID: number;
  declare seedID: number;
  declare plantTime: Date;
  declare AccelerateTime: number;
  declare fieldValidDate: number;
  declare payTime: Date;
  declare gainCount: number;
  declare autoSeedID: number;
  declare autoFertilizerID: number;
  declare autoSeedIDCount: number;
  declare autoFertilizerCount: number;
  declare isAutomatic: boolean;
  declare automaticTime: Date;

  constructor() {
    $init(this);
  }

  get isGrow(): boolean {
    return this.seedID != 0;
  }

  get realNeedTime(): number {
    var _loc1_: number = int(parseInt(ItemManager.Instance.getTemplateById(this.seedID).Property3));
    var _loc2_: number = int((TimeManager.Instance.Now().time - this.plantTime.time) / 60000 + this.AccelerateTime);
    return _loc1_ - _loc2_;
  }

  get plantGrownPhase(): number {
    if (!this.isGrow) {
      return -1;
    }
    var _loc1_: number = int(parseInt(ItemManager.Instance.getTemplateById(this.seedID).Property3));
    var _loc2_: number = int((TimeManager.Instance.Now().time - this.plantTime.time) / 60000 + this.AccelerateTime);
    if (this.seedID == 332100 && _loc2_ >= 1) {
      return 2;
    }
    if (_loc2_ < 60) {
      return 0;
    }
    if (_loc2_ < _loc1_) {
      return 1;
    }
    return 2;
  }

  get isDig(): boolean {
    return this.fieldValidDate == -1 || (TimeManager.Instance.Now().time - this.payTime.time) / 3600000 <= this.fieldValidDate;
  }

}
$class(FieldVO, "farm.modelx.FieldVO", {
  fields(this: FieldVO) {
    this.fieldID ??= 0;
    this.seedID ??= 0;
    this.plantTime ??= null;
    this.AccelerateTime ??= 0;
    this.fieldValidDate ??= 0;
    this.payTime ??= null;
    this.gainCount ??= 0;
    this.autoSeedID ??= 0;
    this.autoFertilizerID ??= 0;
    this.autoSeedIDCount ??= 0;
    this.autoFertilizerCount ??= 0;
    this.isAutomatic ??= false;
    this.automaticTime ??= null;
  },
  describe: "v:fieldID:int;v:seedID:int;v:plantTime:Date;v:AccelerateTime:int;v:fieldValidDate:int;v:payTime:Date;v:gainCount:int;v:autoSeedID:int;v:autoFertilizerID:int;v:autoSeedIDCount:int;v:autoFertilizerCount:int;v:isAutomatic:Boolean;v:automaticTime:Date;a:isGrow:Boolean:readonly;a:realNeedTime:int:readonly;a:plantGrownPhase:int:readonly;a:isDig:Boolean:readonly",
});
