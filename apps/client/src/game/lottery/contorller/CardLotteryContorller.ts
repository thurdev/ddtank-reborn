// Gerado de `lottery/contorller/CardLotteryContorller.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { CardChooseView } from "../view/CardChooseView";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { StateType } from "../../ddt/states/StateType";

export class CardLotteryContorller extends BaseStateView {
  declare _view: CardChooseView;

  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this.init();
    MainToolBar.Instance.show();
  }

  init(): void {
    this._view = new CardChooseView();
    this.addChild(this._view);
  }

  dispose(): void {
  }

  get model(): any {
    return null;
  }

  leaving(param1: BaseStateView): void {
    MainToolBar.Instance.hide();
    super.leaving(param1);
    this.dispose();
  }

  getType(): string {
    return StateType.LOTTERY_CARD;
  }

  getBackType(): string {
    return StateType.LOTTERY_HALL;
  }

}
$class(CardLotteryContorller, "lottery.contorller.CardLotteryContorller", {
  fields(this: CardLotteryContorller) {
    this._view ??= null;
  },
  describe: "a:model:*:readonly",
});
