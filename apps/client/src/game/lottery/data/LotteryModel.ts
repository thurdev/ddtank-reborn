// Gerado de `lottery/data/LotteryModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class LotteryModel {
  declare _cardLimit: number;
  declare _currentCardTimes: number;
  declare _luckyLimit: number;
  declare _currentLukcyTimes: number;

  static _cardLotteryMoney: number = 200;

  constructor() {
    $init(this);
  }

  static get cardLotteryMoney(): number {
    return LotteryModel._cardLotteryMoney;
  }

  static set cardLotteryMoney(param1: number) {
    param1 = +param1;
    LotteryModel._cardLotteryMoney = param1;
  }

}
$class(LotteryModel, "lottery.data.LotteryModel", {
  fields(this: LotteryModel) {
    this._cardLimit ??= 0;
    this._currentCardTimes ??= 0;
    this._luckyLimit ??= 0;
    this._currentLukcyTimes ??= 0;
  },
});
