// Gerado de `littleGame/interfaces/ILittleObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import type { Scenario } from "../model/Scenario";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export interface ILittleObject extends Disposeable {
  initialize(param1: Scenario, param2: PackageIn): void;
  readonly id: number;
  execute(): void;
  toString(): string;
  readonly type: string;
  invoke(param1: PackageIn): void;
}
export const ILittleObject = $interface("littleGame.interfaces.ILittleObject", [Disposeable]);
