// Gerado de `store/events/EmbedBackoutEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class EmbedBackoutEvent extends Event {
  declare _cellID: number;
  declare _templateID: number;

  static readonly EMBED_BACKOUT: string = "embedBackout";
  static readonly EMBED_BACKOUT_DOWNITEM_OVER: string = "embedBackoutDownItemOver";
  static readonly EMBED_BACKOUT_DOWNITEM_OUT: string = "embedBackoutDownItemOut";
  static readonly EMBED_BACKOUT_DOWNITEM_DOWN: string = "embedBackoutDownItemDown";

  constructor(param1: string, param2: number, param3: number, param4: boolean = false, param5: boolean = false) {
    param2 |= 0; param3 |= 0;
    super(param1, param4, param5);
    $init(this);
    this._cellID = param2;
    this._templateID = param3;
  }

  get CellID(): number {
    return this._cellID;
  }

  get TemplateID(): number {
    return this._templateID;
  }

}
$class(EmbedBackoutEvent, "store.events.EmbedBackoutEvent", {
  fields(this: EmbedBackoutEvent) {
    this._cellID ??= 0;
    this._templateID ??= 0;
  },
  describe: "a:CellID:int:readonly;a:TemplateID:int:readonly",
});
