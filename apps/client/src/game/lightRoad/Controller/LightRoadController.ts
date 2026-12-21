// Gerado de `lightRoad/Controller/LightRoadController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStateView } from "../../ddt/states/BaseStateView";
import { LightRoadManager } from "../manager/LightRoadManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";

export class LightRoadController extends BaseStateView {
  static _instance: LightRoadController = null;

  constructor() {
    super();
  }

  static get Instance(): LightRoadController {
    if (!LightRoadController._instance) {
      LightRoadController._instance = new LightRoadController();
    }
    return LightRoadController._instance;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    LightRoadManager.instance.ShowMainFrame = true;
    StateManager.setState(StateType.MAIN);
  }

  getType(): string {
    return StateType.LIGHTROAD_WINDOW;
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  init(): void {
  }

  dispose(): void {
  }

}
$class(LightRoadController, "lightRoad.Controller.LightRoadController");
