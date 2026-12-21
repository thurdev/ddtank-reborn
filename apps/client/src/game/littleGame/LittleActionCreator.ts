// Gerado de `littleGame/LittleActionCreator.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { LittleActType } from "./data/LittleActType";
import { InhaleAction } from "./actions/InhaleAction";
import { AddObjectAction } from "./actions/AddObjectAction";
import { RemoveObjectAction } from "./actions/RemoveObjectAction";
import { UnInhaleAction } from "./actions/UnInhaleAction";
import { LittleLivingDieAction } from "./actions/LittleLivingDieAction";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { LittleAction } from "./actions/LittleAction";

export class LittleActionCreator {
  constructor() {
    $init(this);
  }

  static CreatAction(type: string, pkg: PackageIn = null, ...arg: any[]): LittleAction {
    var action: LittleAction = null;
    switch (type) {
      case LittleActType.LivingInhale:
        action = new InhaleAction();
        break;
      case LittleActType.AddObject:
        action = new AddObjectAction();
        break;
      case LittleActType.RemoveObject:
        action = new RemoveObjectAction();
        break;
      case LittleActType.LivingUnInhale:
        action = new UnInhaleAction();
        break;
      case LittleActType.LivingDie:
        action = new LittleLivingDieAction();
    }
    return action;
  }

}
$class(LittleActionCreator, "littleGame.LittleActionCreator");
