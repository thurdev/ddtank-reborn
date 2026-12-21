// Gerado de `vip/data/VipSetting.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class VipSetting {
  declare VIPLevel: number;
  declare VIPStrengthenEx: number;

  static readonly expTimesVIPRechargeArray: any[] = [1.5, 1.55, 1.6, 1.65, 1.65, 1.7, 1.75, 1.8, 1.9];
  static readonly vipTimesVIPRechargeArray: any[] = [5, 5, 5, 6, 7, 8, 9, 10, 15];

  constructor() {
    $init(this);
  }

}
$class(VipSetting, "vip.data.VipSetting", {
  fields(this: VipSetting) {
    this.VIPLevel ??= 0;
    this.VIPStrengthenEx ??= 0;
  },
  describe: "v:VIPLevel:int;v:VIPStrengthenEx:int",
});
