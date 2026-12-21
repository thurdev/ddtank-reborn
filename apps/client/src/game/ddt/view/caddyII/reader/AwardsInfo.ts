// Gerado de `ddt/view/caddyII/reader/AwardsInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class AwardsInfo {
  declare name: string;
  declare TemplateId: number;
  declare isLong: boolean;
  declare zone: string;
  declare channel: number;
  declare zoneID: number;

  constructor() {
    $init(this);
  }

}
$class(AwardsInfo, "ddt.view.caddyII.reader.AwardsInfo", {
  fields(this: AwardsInfo) {
    this.name ??= null;
    this.TemplateId ??= 0;
    this.isLong ??= false;
    this.zone ??= null;
    this.channel ??= 0;
    this.zoneID ??= 0;
  },
  describe: "v:name:String;v:TemplateId:int;v:isLong:Boolean;v:zone:String;v:channel:int;v:zoneID:int",
});
