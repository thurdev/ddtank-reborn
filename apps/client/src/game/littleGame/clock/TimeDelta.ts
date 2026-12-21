// Gerado de `littleGame/clock/TimeDelta.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TimeDelta {
  declare _latency: number;
  declare _timeSyncDelta: number;

  constructor(latency: number, timeSyncDelta: number) {
    latency |= 0; timeSyncDelta |= 0;
    $init(this);
    this._latency = latency;
    this._timeSyncDelta = timeSyncDelta;
  }

  get latency(): number {
    return this._latency;
  }

  get timeSyncDelta(): number {
    return this._timeSyncDelta;
  }

}
$class(TimeDelta, "littleGame.clock.TimeDelta", {
  fields(this: TimeDelta) {
    this._latency ??= 0;
    this._timeSyncDelta ??= 0;
  },
  describe: "a:latency:int:readonly;a:timeSyncDelta:int:readonly",
});
