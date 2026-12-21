// Gerado de `ddt/view/character/ICharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IColorEditable } from "./IColorEditable";
import { IDisplayObject } from "../../../flash/display/IDisplayObject";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ICharacterLoaderFactory } from "./ICharacterLoaderFactory";
import type { Point } from "@ddt/flash/geom/Point";

export interface ICharacter extends IColorEditable, IDisplayObject, Disposeable {
  readonly info: PlayerInfo;
  readonly currentFrame: number;
  doAction(param1: any): void;
  actionPlaying(): boolean;
  show(param1?: boolean, param2?: number, param3?: boolean): void;
  setFactory(param1: ICharacterLoaderFactory): void;
  smoothing: boolean;
  showGun: boolean;
  setShowLight(param1: boolean, param2?: Point): void;
  drawFrame(param1: number, param2?: number, param3?: boolean): void;
  readonly currentAction: any;
  readonly characterWidth: number;
  readonly characterHeight: number;
  readonly completed: boolean;
  setDefaultAction(param1: any): void;
}
export const ICharacter = $interface("ddt.view.character.ICharacter", [IColorEditable, IDisplayObject, Disposeable]);
