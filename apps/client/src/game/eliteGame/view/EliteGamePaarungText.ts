// Gerado de `eliteGame/view/EliteGamePaarungText.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class EliteGamePaarungText extends FilterFrameText {
  declare _acceptRankArr: any[];
  declare playerId: number;

  constructor() {
    super();
  }

  set acceptRank(param1: string) {
    this._acceptRankArr = param1.split(",");
  }

  canAccept(param1: number): boolean {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._acceptRankArr.length) {
      if (param1 == parseInt(this._acceptRankArr[_loc2_])) {
        return true;
      }
      _loc2_++;
    }
    return false;
  }

  dispose(): void {
    super.dispose();
  }

}
$class(EliteGamePaarungText, "eliteGame.view.EliteGamePaarungText", {
  fields(this: EliteGamePaarungText) {
    this._acceptRankArr ??= null;
    this.playerId ??= 0;
  },
  describe: "v:playerId:int;a:acceptRank:String:writeonly",
});
