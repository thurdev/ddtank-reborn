// Gerado de `ddt/data/BeadModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { ItemTemplateInfo } from "./goods/ItemTemplateInfo";

export class BeadModel {
  declare _beadDic: Dictionary;

  static _ins: BeadModel = null;

  constructor() {
    $init(this);
  }

  static getInstance(): BeadModel {
    if (BeadModel._ins == null) {
      BeadModel._ins = ComponentFactory.Instance.creatCustomObject("BeadModel");
    }
    return BeadModel._ins;
  }

  set beads(param1: string) {
    var _loc3_: number = 0;
    var _loc2_: any[] = param1.split(",");
    for (_loc3_ of $each(_loc2_)) {
      this._beadDic.set(String(_loc3_), true);
    }
  }

  isBeadFromSmelt(param1: number): boolean {
    param1 |= 0;
    return this._beadDic.get(String(param1)) == true;
  }

  isAttackBead(param1: ItemTemplateInfo): boolean {
    return this.isBeadFromSmelt(param1.TemplateID) && param1.Property2 == "1";
  }

  isDefenceBead(param1: ItemTemplateInfo): boolean {
    return this.isBeadFromSmelt(param1.TemplateID) && param1.Property2 == "2";
  }

  isAttributeBead(param1: ItemTemplateInfo): boolean {
    return this.isBeadFromSmelt(param1.TemplateID) && param1.Property2 == "3";
  }

}
$class(BeadModel, "ddt.data.BeadModel", {
  fields(this: BeadModel) {
    this._beadDic ??= null;
    this._beadDic = new Dictionary();
  },
  describe: "a:beads:String:writeonly",
});
