// Gerado de `com/pickgliss/events/ModelEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ModelEvent {
  declare source: any;

  constructor(param1: any) {
    $init(this);
    this.source = param1;
  }

  getSource(): any {
    return this.source;
  }

}
$class(ModelEvent, "com.pickgliss.events.ModelEvent", {
  fields(this: ModelEvent) {
    this.source ??= null;
  },
});
