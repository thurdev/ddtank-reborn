// Gerado de `com/pickgliss/effect/IEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { Disposeable } from "../ui/core/Disposeable";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export interface IEffect extends Disposeable {
  initEffect(param1: DisplayObject, param2: any[]): void;
  stop(): void;
  play(): void;
  readonly target: DisplayObject;
  id: number;
}
export const IEffect = $interface("com.pickgliss.effect.IEffect", [Disposeable]);
