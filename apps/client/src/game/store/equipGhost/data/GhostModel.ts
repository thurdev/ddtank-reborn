// Gerado de `store/equipGhost/data/GhostModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { GhostData } from "./GhostData";

export class GhostModel {
  declare _dataList: GhostData[];
  declare _topLvDic: Dictionary;

  constructor() {
    $init(this);
  }

  initModel(param1: GhostData[]): void {
    var _loc3_: any = undefined;
    this._dataList = param1;
    var _loc2_: number = -1;
    for (_loc3_ of $each(this._dataList)) {
      _loc2_ = int(_loc3_.categoryID);
      if (!this._topLvDic.get(_loc2_)) {
        this._topLvDic.set(_loc2_, 0);
      }
      if (_loc3_.level > this._topLvDic.get(_loc2_)) {
        this._topLvDic.set(_loc2_, _loc3_.level);
      }
    }
  }

  get topLvDic(): Dictionary {
    return this._topLvDic;
  }

  getGhostData(param1: number, param2: number): GhostData {
    param1 |= 0; param2 |= 0;
    var _loc3_: any = undefined;
    for (_loc3_ of $each(this._dataList)) {
      if (_loc3_.categoryID == param1 && _loc3_.level == param2) {
        return _loc3_;
      }
    }
    return null;
  }

}
$class(GhostModel, "store.equipGhost.data.GhostModel", {
  fields(this: GhostModel) {
    this._dataList ??= null;
    this._topLvDic ??= null;
    this._topLvDic = new Dictionary();
  },
  describe: "a:topLvDic:flash.utils::Dictionary:readonly",
});
