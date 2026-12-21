// Gerado de `ddt/view/tips/BuffTipInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { BuffInfo } from "../../data/BuffInfo";

export class BuffTipInfo {
  declare isActive: boolean;
  declare isFree: boolean;
  declare name: string;
  declare describe: string;
  declare day: number;
  declare hour: number;
  declare min: number;
  declare linkBuffs: BuffInfo[];

  constructor() {
    $init(this);
  }

}
$class(BuffTipInfo, "ddt.view.tips.BuffTipInfo", {
  fields(this: BuffTipInfo) {
    this.isActive ??= false;
    this.isFree ??= false;
    this.name ??= null;
    this.describe ??= null;
    this.day ??= 0;
    this.hour ??= 0;
    this.min ??= 0;
    this.linkBuffs ??= null;
  },
  describe: "v:isActive:Boolean;v:isFree:Boolean;v:name:String;v:describe:String;v:day:int;v:hour:int;v:min:int;v:linkBuffs:__AS3__.vec::Vector.<ddt.data::BuffInfo>",
});
