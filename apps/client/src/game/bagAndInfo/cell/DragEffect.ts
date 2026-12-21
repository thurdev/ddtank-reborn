// Gerado de `bagAndInfo/cell/DragEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { IDragable } from "../../ddt/interfaces/IDragable";
import type { IAcceptDrag } from "../../ddt/interfaces/IAcceptDrag";

export class DragEffect {
  declare source: IDragable;
  declare target: IAcceptDrag;
  declare action: string;
  declare data: any;

  static readonly NONE: string = "none";
  static readonly MOVE: string = "move";
  static readonly LINK: string = "link";
  static readonly SPLIT: string = "split";

  constructor(param1: IDragable, param2: any, param3: string = "none", param4: IAcceptDrag = null) {
    $init(this);
    this.source = param1;
    this.target = param4;
    this.action = param3;
    this.data = param2;
  }

  get hasAccpeted(): boolean {
    return this.target != null;
  }

}
$class(DragEffect, "bagAndInfo.cell.DragEffect", {
  fields(this: DragEffect) {
    this.source ??= null;
    this.target ??= null;
    this.action ??= null;
    this.data ??= undefined;
  },
  describe: "v:source:ddt.interfaces::IDragable;v:target:ddt.interfaces::IAcceptDrag;v:action:String;v:data:*;a:hasAccpeted:Boolean:readonly",
});
