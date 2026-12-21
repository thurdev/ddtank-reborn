// Gerado de `store/equipGhost/data/EquipGhostData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import { BagInfo } from "../../../ddt/data/BagInfo";

export class EquipGhostData {
  declare _bagType: number;
  declare _place: number;
  declare _categoryID: number;
  declare level: number;
  declare totalGhost: number;

  constructor(param1: number, param2: number) {
    param1 >>>= 0; param2 >>>= 0;
    $init(this);
    this._bagType = param1;
    this._place = param2;
    this._categoryID = uint(BagInfo.parseCategoryID(this._bagType, this._place));
  }

  get categoryID(): number {
    return this._categoryID;
  }

  get place(): number {
    return this._place;
  }

  get bagType(): number {
    return this._bagType;
  }

}
$class(EquipGhostData, "store.equipGhost.data.EquipGhostData", {
  fields(this: EquipGhostData) {
    this._bagType ??= 0;
    this._place ??= 0;
    this._categoryID ??= 0;
    this.level ??= 0;
    this.totalGhost ??= 0;
  },
  describe: "v:level:uint;v:totalGhost:uint;a:categoryID:uint:readonly;a:place:uint:readonly;a:bagType:uint:readonly",
});
