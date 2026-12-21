// Gerado de `ddt/view/character/CharactoryFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { ShowCharacter } from "./ShowCharacter";
import { GameCharacter } from "./GameCharacter";
import { RoomCharacter } from "./RoomCharacter";
import { CharacterLoaderFactory } from "./CharacterLoaderFactory";
import type { ICharacterLoaderFactory } from "./ICharacterLoaderFactory";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ICharacter } from "./ICharacter";

export class CharactoryFactory {
  static readonly SHOW: string = "show";
  static readonly GAME: string = "game";
  static readonly CONSORTIA: string = "consortia";
  static readonly ROOM: string = "room";
  declare static _characterloaderfactory: ICharacterLoaderFactory;

  constructor() {
    $init(this);
  }

  static createCharacter(param1: PlayerInfo, param2: string = "show", param3: boolean = false): ICharacter {
    var _loc4_: ICharacter = null;
    switch (param2) {
      case CharactoryFactory.SHOW:
        _loc4_ = new ShowCharacter(param1, true, true, param3);
        break;
      case CharactoryFactory.GAME:
        _loc4_ = new GameCharacter(param1);
        break;
      case CharactoryFactory.ROOM:
        _loc4_ = new RoomCharacter(param1);
    }
    if (_loc4_ != null) {
      _loc4_.setFactory(CharactoryFactory._characterloaderfactory);
    }
    return _loc4_;
  }

}
$class(CharactoryFactory, "ddt.view.character.CharactoryFactory");
$statics(CharactoryFactory, ["_characterloaderfactory"], () => {
  CharactoryFactory._characterloaderfactory = new CharacterLoaderFactory();
});
