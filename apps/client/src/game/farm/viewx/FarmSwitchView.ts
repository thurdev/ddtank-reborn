// Gerado de `farm/viewx/FarmSwitchView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { FarmMainView } from "./FarmMainView";
import { MainToolBar } from "../../ddt/view/MainToolBar";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { UpdatePetFarmGuildeEvent } from "../../petsBag/event/UpdatePetFarmGuildeEvent";
import { FarmModelController } from "../FarmModelController";
import { PetFarmGuildeTaskType } from "../../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../../trainer/data/ArrowType";
import { StateType } from "../../ddt/states/StateType";

export class FarmSwitchView extends BaseStateView {
  declare _farmMainView: FarmMainView;

  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this._farmMainView = new FarmMainView();
    this.addChild(this._farmMainView);
    MainToolBar.Instance.show();
    ChatManager.Instance.state = ChatManager.CHAT_FARM;
    this.addChild(ChatManager.Instance.view);
    PetBagController.instance().addEventListener(UpdatePetFarmGuildeEvent.FINISH, $m(this, "__updatePetFarmGuilde"));
    FarmModelController.instance.creatSuperPetFoodPriceList();
  }

  __updatePetFarmGuilde(param1: UpdatePetFarmGuildeEvent): void {
    PetBagController.instance().finishTask();
    this.petFarmGuilde();
  }

  petFarmGuilde(): void {
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK2)) {
      PetBagController.instance().showPetFarmGuildArrow(ArrowType.OPEN_PET_BAG, 50, "farmTrainer.openBagArrowPos", "asset.farmTrainer.clickHere", "farmTrainer.openBagTipPos", this);
    }
  }

  leaving(param1: BaseStateView): void {
    PetBagController.instance().removeEventListener(UpdatePetFarmGuildeEvent.FINISH, $m(this, "__updatePetFarmGuilde"));
    super.leaving(param1);
    FarmModelController.instance.stopTimer();
    MainToolBar.Instance.hide();
    this.dispose();
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.FARM;
  }

  refresh(): void {
    super.refresh();
  }

  dispose(): void {
    this._farmMainView.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmSwitchView, "farm.viewx.FarmSwitchView", {
  fields(this: FarmSwitchView) {
    this._farmMainView ??= null;
  },
});
