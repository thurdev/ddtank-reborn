// Gerado de `petsBag/event/PetsAdvancedEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class PetsAdvancedEvent extends Event {
  static readonly EVOLUTION_COMPLETE: string = "advanced_complete";
  static readonly PROGRESS_MOVIE_COMPLETE: string = "progress_movie_complete";
  static readonly STARORGRADE_MOVIE_COMPLETE: string = "starOrGrade_movie_complete";
  static readonly ALL_MOVIE_COMPLETE: string = "all_movie_complete";
  static readonly EAT_PETS_COMPLETE: string = "eat_pets_complete";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

}
$class(PetsAdvancedEvent, "petsBag.event.PetsAdvancedEvent");
