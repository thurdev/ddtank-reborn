// Gerado de `worldboss/player/CharacterBodyManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { SceneCharacterLoaderBody } from "./SceneCharacterLoaderBody";

export class CharacterBodyManager extends EventDispatcher {
  declare _sceneBoyCharacterLoaderBody: SceneCharacterLoaderBody;
  declare _sceneGirlCharaterLoaderBody: SceneCharacterLoaderBody;
  declare _sceneCharacterLoaderPath: string;
  declare _isLoaderBoyBodySucess: boolean;
  declare _isLoaderGirlBodySucess: boolean;

  static _instance: CharacterBodyManager = null;

  constructor() {
    super();
    $init(this);
  }

}
$class(CharacterBodyManager, "worldboss.player.CharacterBodyManager", {
  fields(this: CharacterBodyManager) {
    this._sceneBoyCharacterLoaderBody ??= null;
    this._sceneGirlCharaterLoaderBody ??= null;
    this._sceneCharacterLoaderPath ??= null;
    this._isLoaderBoyBodySucess = false;
    this._isLoaderGirlBodySucess = false;
  },
});
