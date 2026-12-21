// Gerado de `deng/fzip/FZipErrorEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class FZipErrorEvent extends Event {
  declare text: string;

  static readonly PARSE_ERROR: string = "parseError";

  constructor(param1: string, param2: string = "", param3: boolean = false, param4: boolean = false) {
    var $pre_text: string = null;
    $pre_text = param2;
    super(...$pre(new.target, { "text": $pre_text }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

  clone(): Event {
    return new FZipErrorEvent(this.type, this.text, this.bubbles, this.cancelable);
  }

}
$class(FZipErrorEvent, "deng.fzip.FZipErrorEvent", {
  fields(this: FZipErrorEvent) {
    this.text ??= null;
  },
  describe: "v:text:String",
});
