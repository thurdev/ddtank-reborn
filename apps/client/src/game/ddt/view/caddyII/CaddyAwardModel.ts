// Gerado de `ddt/view/caddyII/CaddyAwardModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";

export class CaddyAwardModel {
  declare _awards: any[];
  declare _silverAwards: any[];
  declare _goldAwards: any[];
  declare silverAwardCount: number;
  declare goldAwardCount: number;

  static _ins: CaddyAwardModel = null;

  constructor() {
    $init(this);
  }

  static getInstance(): CaddyAwardModel {
    if (CaddyAwardModel._ins == null) {
      CaddyAwardModel._ins = ComponentFactory.Instance.creatCustomObject("CaddyAwardModel");
    }
    return CaddyAwardModel._ins;
  }

  set awardData(param1: string) {
    this._awards = param1.split(",");
  }

  set silverAwardData(param1: string) {
    this._silverAwards = param1.split(",");
  }

  set goldAwardData(param1: string) {
    this._goldAwards = param1.split(",");
  }

  getAwards(): any[] {
    return this._awards;
  }

  getSilverAwards(): any[] {
    return this._silverAwards;
  }

  getGoldAwards(): any[] {
    return this._goldAwards;
  }

}
$class(CaddyAwardModel, "ddt.view.caddyII.CaddyAwardModel", {
  fields(this: CaddyAwardModel) {
    this._awards ??= null;
    this._silverAwards ??= null;
    this._goldAwards ??= null;
    this.silverAwardCount ??= 0;
    this.goldAwardCount ??= 0;
  },
  describe: "v:silverAwardCount:int;v:goldAwardCount:int;a:awardData:String:writeonly;a:silverAwardData:String:writeonly;a:goldAwardData:String:writeonly",
});
