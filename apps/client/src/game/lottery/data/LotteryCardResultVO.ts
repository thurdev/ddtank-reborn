// Gerado de `lottery/data/LotteryCardResultVO.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class LotteryCardResultVO {
  declare resultIds: any[];
  declare selfChooseIds: any[];

  constructor() {
    $init(this);
  }

}
$class(LotteryCardResultVO, "lottery.data.LotteryCardResultVO", {
  fields(this: LotteryCardResultVO) {
    this.resultIds ??= null;
    this.selfChooseIds ??= null;
  },
  describe: "v:resultIds:Array;v:selfChooseIds:Array",
});
