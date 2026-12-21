// Gerado de `cardSystem/data/SetsInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class SetsInfo extends EventDispatcher {
  declare ID: string;
  declare name: string;
  declare cardIdVec: number[];
  declare storyDescript: string;

  constructor() {
    super();
    $init(this);
    this.cardIdVec = [];
  }

}
$class(SetsInfo, "cardSystem.data.SetsInfo", {
  fields(this: SetsInfo) {
    this.ID ??= null;
    this.name ??= null;
    this.cardIdVec ??= null;
    this.storyDescript ??= null;
  },
  describe: "v:ID:String;v:name:String;v:cardIdVec:__AS3__.vec::Vector.<int>;v:storyDescript:String",
});
