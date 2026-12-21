// Gerado de `AvatarCollection/data/AvatarCollectionUnitVo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { INotSameHeightListCellData } from "../../com/pickgliss/ui/controls/cell/INotSameHeightListCellData";
import { AvatarCollectionManager } from "../AvatarCollectionManager";
import type { AvatarCollectionItemVo } from "./AvatarCollectionItemVo";

export class AvatarCollectionUnitVo {
  declare id: number;
  declare sex: number;
  declare name: string;
  declare Attack: number;
  declare Defence: number;
  declare Agility: number;
  declare Luck: number;
  declare Blood: number;
  declare Damage: number;
  declare Guard: number;
  declare needHonor: number;
  declare endTime: Date;

  constructor() {
    $init(this);
  }

  get totalItemList(): any[] {
    return AvatarCollectionManager.instance.getItemListById(this.sex, this.id);
  }

  get totalActivityItemCount(): number {
    var _loc3_: AvatarCollectionItemVo = null;
    var _loc1_: any[] = this.totalItemList;
    var _loc2_: number = 0;
    for (_loc3_ of $each(_loc1_)) {
      if (_loc3_.isActivity) {
        _loc2_++;
      }
    }
    return _loc2_;
  }

  get canActivityCount(): number {
    var _loc3_: AvatarCollectionItemVo = null;
    var _loc1_: any[] = this.totalItemList;
    var _loc2_: number = 0;
    for (_loc3_ of $each(_loc1_)) {
      if (!_loc3_.isActivity && _loc3_.isHas) {
        _loc2_++;
      }
    }
    return _loc2_;
  }

  get canBuyCount(): number {
    var _loc3_: AvatarCollectionItemVo = null;
    var _loc1_: any[] = this.totalItemList;
    var _loc2_: number = 0;
    for (_loc3_ of $each(_loc1_)) {
      if (!_loc3_.isActivity && !_loc3_.isHas && _loc3_.canBuyStatus == 1) {
        _loc2_++;
      }
    }
    return _loc2_;
  }

  getCellHeight(): number {
    return 37;
  }

}
$class(AvatarCollectionUnitVo, "AvatarCollection.data.AvatarCollectionUnitVo", {
  implements: [INotSameHeightListCellData],
  fields(this: AvatarCollectionUnitVo) {
    this.id ??= 0;
    this.sex ??= 0;
    this.name ??= null;
    this.Attack ??= 0;
    this.Defence ??= 0;
    this.Agility ??= 0;
    this.Luck ??= 0;
    this.Blood ??= 0;
    this.Damage ??= 0;
    this.Guard ??= 0;
    this.needHonor ??= 0;
    this.endTime ??= null;
  },
  describe: "v:id:int;v:sex:int;v:name:String;v:Attack:int;v:Defence:int;v:Agility:int;v:Luck:int;v:Blood:int;v:Damage:int;v:Guard:int;v:needHonor:int;v:endTime:Date;a:totalItemList:Array:readonly;a:totalActivityItemCount:int:readonly;a:canActivityCount:int:readonly;a:canBuyCount:int:readonly",
});
