// Gerado de `littleGame/interfaces/ISchedule.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import type { Scenario } from "../model/Scenario";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export interface ISchedule extends Disposeable {
  readonly id: number;
  update(): void;
  initialize(param1: Scenario, param2: PackageIn, param3?: DisplayObjectContainer): void;
  invoke(param1: PackageIn): void;
  readonly running: boolean;
}
export const ISchedule = $interface("littleGame.interfaces.ISchedule", [Disposeable]);
