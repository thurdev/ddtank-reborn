// Gerado de `ddt/data/PropInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import type { ItemTemplateInfo } from "./goods/ItemTemplateInfo";

export class PropInfo {
  declare _template: ItemTemplateInfo;
  declare Place: number;
  declare Count: number;

  constructor(param1: ItemTemplateInfo) {
    $init(this);
    this._template = param1;
  }

  get Template(): ItemTemplateInfo {
    return this._template;
  }

  get needEnergy(): number {
    return Number(this._template.Property4);
  }

  get needPsychic(): number {
    return int(this._template.Property7);
  }

  equal(param1: PropInfo): boolean {
    return param1.Template == this.Template && param1.Place == this.Place;
  }

  get TemplateID(): number {
    return this._template.TemplateID;
  }

}
$class(PropInfo, "ddt.data.PropInfo", {
  fields(this: PropInfo) {
    this._template ??= null;
    this.Place ??= 0;
    this.Count ??= 0;
  },
  describe: "v:Place:int;v:Count:int;a:Template:ddt.data.goods::ItemTemplateInfo:readonly;a:needEnergy:Number:readonly;a:needPsychic:int:readonly;a:TemplateID:int:readonly",
});
