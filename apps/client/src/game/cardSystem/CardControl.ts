// Gerado de `cardSystem/CardControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { CardModel } from "./model/CardModel";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import type { CardInfo } from "./data/CardInfo";
import type { UpGradeFrame } from "./view/UpGradeFrame";
import type { PropResetFrame } from "./view/PropResetFrame";
import type { CardCollectView } from "./view/cardCollect/CardCollectView";
import type { SetsPropertiesAnalyzer } from "./analyze/SetsPropertiesAnalyzer";
import type { SetsSortRuleAnalyzer } from "./analyze/SetsSortRuleAnalyzer";
import type { UpgradeRuleAnalyzer } from "./analyze/UpgradeRuleAnalyzer";
import type { CardPropIncreaseRuleAnalyzer } from "./analyze/CardPropIncreaseRuleAnalyzer";

export class CardControl extends EventDispatcher {
  declare _model: CardModel;
  declare signLockedCard: number;

  static _instance: CardControl = null;
  static _firstShow: boolean = true;

  constructor() {
    super();
    $init(this);
    this._model = new CardModel();
  }

  static get Instance(): CardControl {
    if (CardControl._instance == null) {
      CardControl._instance = new CardControl();
    }
    return CardControl._instance;
  }

  setSignLockedCardNone(): void {
    this.signLockedCard = -1;
  }

  get model(): CardModel {
    return this._model;
  }

  showUpGradeFrame(param1: CardInfo): void {
    var _loc2_: UpGradeFrame = ComponentFactory.Instance.creatComponentByStylename("UpGradeFrame");
    _loc2_.cardInfo = param1;
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  showPropResetFrame(param1: CardInfo): void {
    var _loc2_: PropResetFrame = ComponentFactory.Instance.creatComponentByStylename("PropResetFrame");
    _loc2_.show(param1);
  }

  showCollectView(): void {
    var _loc1_: CardCollectView = ComponentFactory.Instance.creatComponentByStylename("CardCollectView");
    LayerManager.Instance.addToLayer(_loc1_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  initSetsProperties(param1: SetsPropertiesAnalyzer): void {
    this._model.setsList = param1.setsList;
  }

  initSetsSortRule(param1: SetsSortRuleAnalyzer): void {
    this._model.setsSortRuleVector = param1.setsVector;
  }

  initSetsUpgradeRule(param1: UpgradeRuleAnalyzer): void {
    this._model.upgradeRuleVec = param1.upgradeRuleVec;
  }

  initPropIncreaseRule(param1: CardPropIncreaseRuleAnalyzer): void {
    this._model.propIncreaseDic = param1.propIncreaseDic;
  }

}
$class(CardControl, "cardSystem.CardControl", {
  fields(this: CardControl) {
    this._model ??= null;
    this.signLockedCard ??= 0;
  },
  describe: "v:signLockedCard:int;a:model:cardSystem.model::CardModel:readonly",
});
