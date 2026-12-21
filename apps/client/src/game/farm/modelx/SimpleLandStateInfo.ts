// Gerado de `farm/modelx/SimpleLandStateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { TimeManager } from "../../ddt/manager/TimeManager";

export class SimpleLandStateInfo {
  declare id: number;
  declare seedId: number;
  declare AccelerateDate: number;
  declare plantTime: Date;
  declare isStolen: boolean;

  constructor() {
    $init(this);
  }

  get hasPlantGrown(): boolean {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (this.seedId == 0) {
      return false;
    }
    _loc1_ = int(parseInt(ItemManager.Instance.getTemplateById(this.seedId).Property3));
    _loc2_ = _loc1_ - this.AccelerateDate;
    _loc3_ = int((TimeManager.Instance.Now().time - this.plantTime.time) / 60000);
    return _loc3_ >= _loc2_;
  }

}
$class(SimpleLandStateInfo, "farm.modelx.SimpleLandStateInfo", {
  fields(this: SimpleLandStateInfo) {
    this.id ??= 0;
    this.seedId ??= 0;
    this.AccelerateDate ??= 0;
    this.plantTime ??= null;
    this.isStolen = false;
  },
  describe: "v:id:int;v:seedId:int;v:AccelerateDate:int;v:plantTime:Date;v:isStolen:Boolean;a:hasPlantGrown:Boolean:readonly",
});
