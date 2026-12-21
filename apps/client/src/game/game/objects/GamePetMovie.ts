// Gerado de `game/objects/GamePetMovie.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { GamePlayer } from "./GamePlayer";
import type { ActionMovie } from "../../road/game/resource/ActionMovie";

export class GamePetMovie extends Sprite {
  declare _petInfo: PetInfo;
  declare _player: GamePlayer;
  declare _petMovie: ActionMovie;

  static readonly PlayEffect: string = "PlayEffect";

  constructor(param1: PetInfo, param2: GamePlayer) {
    super();
    $init(this);
    this._petInfo = param1;
    this._player = param2;
    this.init();
    this.initEvent();
  }

  initEvent(): void {
    if (this._petMovie) {
      this._petMovie.addEventListener("effect", $m(this, "__playPlayerEffect"));
    }
  }

  __playPlayerEffect(param1: Event): void {
    this.dispatchEvent(new Event(GamePetMovie.PlayEffect));
  }

  init(): void {
    var _loc1_: any = null;
    if (this._petInfo.assetReady) {
      _loc1_ = $as(ModuleLoader.getDefinition(this._petInfo.actionMovieName), "Class");
      this._petMovie = new _loc1_();
      this.addChild(this._petMovie);
    }
  }

  show(param1: number = 0, param2: number = 0): void {
    param1 |= 0; param2 |= 0;
    this._player.map.addToPhyLayer(this);
    PositionUtils.setPos(this, new Point(param1, param2));
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get info(): PetInfo {
    return this._petInfo;
  }

  set direction(param1: number) {
    param1 |= 0;
    if (this._petMovie) {
      this._petMovie.scaleX = -param1;
    }
  }

  doAction(param1: string, param2: Function = null, param3: any[] = null): void {
    if (this._petMovie) {
      this._petMovie.doAction(param1, param2, param3);
    }
  }

  dispose(): void {
    if (this._petMovie) {
      this._petMovie.removeEventListener("effect", $m(this, "__playPlayerEffect"));
    }
    ObjectUtils.disposeObject(this._petMovie);
    this._petMovie = null;
  }

}
$class(GamePetMovie, "game.objects.GamePetMovie", {
  implements: [Disposeable],
  fields(this: GamePetMovie) {
    this._petInfo ??= null;
    this._player ??= null;
    this._petMovie ??= null;
  },
  describe: "a:info:pet.date::PetInfo:readonly;a:direction:int:writeonly",
});
