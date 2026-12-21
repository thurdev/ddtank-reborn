// Gerado de `hallIcon/info/HallIconInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class HallIconInfo {
  declare halltype: number;
  declare icontype: string;
  declare isopen: boolean;
  declare timemsg: string;
  declare fightover: boolean;
  declare orderid: number;
  declare num: number;

  constructor($icontype: string = "", $isopen: boolean = false, $timemsg: string = null, $halltype: number = 0, $fightover: boolean = false, $orderid: number = 0, $num: number = -1) {
    $halltype |= 0; $orderid |= 0; $num |= 0;
    $init(this);
    this.icontype = $icontype;
    this.isopen = $isopen;
    this.timemsg = $timemsg;
    this.halltype = $halltype;
    this.fightover = $fightover;
    this.orderid = $orderid;
    this.num = $num;
  }

}
$class(HallIconInfo, "hallIcon.info.HallIconInfo", {
  fields(this: HallIconInfo) {
    this.halltype ??= 0;
    this.icontype ??= null;
    this.isopen ??= false;
    this.timemsg ??= null;
    this.fightover ??= false;
    this.orderid ??= 0;
    this.num ??= 0;
  },
  describe: "v:halltype:int;v:icontype:String;v:isopen:Boolean;v:timemsg:String;v:fightover:Boolean;v:orderid:int;v:num:int",
});
