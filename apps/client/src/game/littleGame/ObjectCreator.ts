// Gerado de `littleGame/ObjectCreator.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { LittleObjectType } from "./data/LittleObjectType";
import { NormalBoguInhaled } from "./object/NormalBoguInhaled";
import { BigBoguInhaled } from "./object/BigBoguInhaled";
import { BoguGiveUp } from "./object/BoguGiveUp";
import type { PackageIn } from "../road7th/comm/PackageIn";
import type { ILittleObject } from "./interfaces/ILittleObject";

export class ObjectCreator {
  constructor() {
    $init(this);
  }

  static CreatObject(type: string, pkg: PackageIn = null): ILittleObject {
    var object: ILittleObject = null;
    switch (type) {
      case LittleObjectType.NormalBoguInhaled:
        object = new NormalBoguInhaled();
        break;
      case LittleObjectType.BigBoguInhaled:
        object = new BigBoguInhaled();
        break;
      case LittleObjectType.BoguGiveup:
        object = new BoguGiveUp();
    }
    return object;
  }

}
$class(ObjectCreator, "littleGame.ObjectCreator");
