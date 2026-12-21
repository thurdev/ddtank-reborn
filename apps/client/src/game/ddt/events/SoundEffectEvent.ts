// Gerado de `ddt/events/SoundEffectEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class SoundEffectEvent extends Event {
  declare soundInfo: any;

  constructor(param1: string, param2: any, param3: boolean = false, param4: boolean = false) {
    var $pre_soundInfo: any = null;
    $pre_soundInfo = param2;
    super(...$pre(new.target, { "soundInfo": $pre_soundInfo }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

}
$class(SoundEffectEvent, "ddt.events.SoundEffectEvent", {
  fields(this: SoundEffectEvent) {
    this.soundInfo ??= null;
  },
  describe: "v:soundInfo:Object",
});
