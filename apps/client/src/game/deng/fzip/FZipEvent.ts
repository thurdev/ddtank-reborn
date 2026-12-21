// Gerado de `deng/fzip/FZipEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { FZipFile } from "./FZipFile";

export class FZipEvent extends Event {
  declare file: FZipFile;

  static readonly FILE_LOADED: string = "fileLoaded";

  constructor(param1: string, param2: FZipFile = null, param3: boolean = false, param4: boolean = false) {
    var $pre_file: FZipFile = null;
    $pre_file = param2;
    super(...$pre(new.target, { "file": $pre_file }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

  clone(): Event {
    return new FZipEvent(this.type, this.file, this.bubbles, this.cancelable);
  }

}
$class(FZipEvent, "deng.fzip.FZipEvent", {
  fields(this: FZipEvent) {
    this.file ??= null;
  },
  describe: "v:file:deng.fzip::FZipFile",
});
