// Gerado de `road/game/resource/ActionMovieEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import { ActionMovie } from "./ActionMovie";

export class ActionMovieEvent extends Event {
  declare _source: ActionMovie;
  declare _data: any;

  static readonly ACTION_START: string = "actionStart";
  static readonly ACTION_END: string = "actionEnd";

  constructor(param1: string, param2: any = null) {
    super(param1);
    $init(this);
    if (param2) {
      this._data = param2;
    }
  }

  get data(): any {
    return this._data;
  }

  get source(): ActionMovie {
    return $as(super.target, ActionMovie);
  }

}
$class(ActionMovieEvent, "road.game.resource.ActionMovieEvent", {
  fields(this: ActionMovieEvent) {
    this._source ??= null;
    this._data ??= null;
  },
  describe: "a:data:Object:readonly;a:source:road.game.resource::ActionMovie:readonly",
});
