// Gerado de `com/greensock/core/PropTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PropTween {
  declare target: any;
  declare property: string;
  declare start: number;
  declare change: number;
  declare name: string;
  declare priority: number;
  declare isPlugin: boolean;
  declare nextNode: PropTween;
  declare prevNode: PropTween;

  constructor(param1: any, param2: string, param3: number, param4: number, param5: string, param6: boolean, param7: PropTween = null, param8: number = 0) {
    param3 = +param3; param4 = +param4; param8 |= 0;
    $init(this);
    this.target = param1;
    this.property = param2;
    this.start = param3;
    this.change = param4;
    this.name = param5;
    this.isPlugin = param6;
    if (param7) {
      param7.prevNode = this;
      this.nextNode = param7;
    }
    this.priority = param8;
  }

}
$class(PropTween, "com.greensock.core.PropTween", {
  fields(this: PropTween) {
    this.target ??= null;
    this.property ??= null;
    this.start ??= NaN;
    this.change ??= NaN;
    this.name ??= null;
    this.priority ??= 0;
    this.isPlugin ??= false;
    this.nextNode ??= null;
    this.prevNode ??= null;
  },
  describe: "v:target:Object;v:property:String;v:start:Number;v:change:Number;v:name:String;v:priority:int;v:isPlugin:Boolean;v:nextNode:com.greensock.core::PropTween;v:prevNode:com.greensock.core::PropTween",
});
