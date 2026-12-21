// Gerado de `ddt/view/character/ICharacterLoaderFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ICharacterLoader } from "./ICharacterLoader";

export interface ICharacterLoaderFactory {
  createLoader(param1: PlayerInfo, param2?: string): ICharacterLoader;
}
export const ICharacterLoaderFactory = $interface("ddt.view.character.ICharacterLoaderFactory");
