// Gerado de `ddt/view/character/CharacterLoaderFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ICharacterLoaderFactory } from "./ICharacterLoaderFactory";
import { ShowCharacterLoader } from "./ShowCharacterLoader";
import { GameCharacterLoader } from "./GameCharacterLoader";
import { RoomCharaterLoader } from "./RoomCharaterLoader";
import { LayerFactory } from "./LayerFactory";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ICharacterLoader } from "./ICharacterLoader";

export class CharacterLoaderFactory {
  static readonly SHOW: string = "show";
  static readonly GAME: string = "game";
  static readonly ROOM: string = "room";
  static readonly CONSORTIA: string = "consortia";

  constructor() {
    $init(this);
  }

  createLoader(param1: PlayerInfo, param2: string = "show"): ICharacterLoader {
    var _loc3_: ICharacterLoader = null;
    switch (param2) {
      case CharacterLoaderFactory.SHOW:
        _loc3_ = new ShowCharacterLoader(param1);
        break;
      case CharacterLoaderFactory.GAME:
        _loc3_ = new GameCharacterLoader(param1);
        break;
      case CharacterLoaderFactory.ROOM:
        _loc3_ = new RoomCharaterLoader(param1);
    }
    if (_loc3_ != null) {
      _loc3_.setFactory(LayerFactory.instance);
    }
    return _loc3_;
  }

}
$class(CharacterLoaderFactory, "ddt.view.character.CharacterLoaderFactory", {
  implements: [ICharacterLoaderFactory],
});
