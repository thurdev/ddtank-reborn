// Gerado de `ddt/view/character/ICharacterLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { ILayerFactory } from "./ILayerFactory";

export interface ICharacterLoader {
  setFactory(param1: ILayerFactory): void;
  getContent(): any[];
  load(param1?: Function): void;
  update(): void;
  dispose(): void;
}
export const ICharacterLoader = $interface("ddt.view.character.ICharacterLoader");
