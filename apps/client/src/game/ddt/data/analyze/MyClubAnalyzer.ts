// Gerado de `ddt/data/analyze/MyClubAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import type { ClubInfo } from "../club/ClubInfo";

export class MyClubAnalyzer extends DataAnalyzer {
  declare list: ClubInfo[];

  constructor(param1: Function) {
    super(param1);
  }

}
$class(MyClubAnalyzer, "ddt.data.analyze.MyClubAnalyzer", {
  fields(this: MyClubAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data.club::ClubInfo>",
});
