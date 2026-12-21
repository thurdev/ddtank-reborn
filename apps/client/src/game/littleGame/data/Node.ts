// Gerado de `littleGame/data/Node.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";

export class Node {
  declare x: number;
  declare y: number;
  declare f: number;
  declare g: number;
  declare h: number;
  declare walkable: boolean;
  declare parent: Node;
  declare version: number;
  declare links: any[];

  constructor(x: number, y: number) {
    x |= 0; y |= 0;
    $init(this);
    this.x = x;
    this.y = y;
  }

  dispose(): void {
    for (this.parent = null; this.links.length > 0; ) {
      this.links.shift();
    }
  }

  toString(): string {
    return "[node:(x:" + this.x + ";\ty:" + this.y + ";\tf:" + this.f + ";\twalk:" + this.walkable + ";)]";
  }

}
$class(Node, "littleGame.data.Node", {
  implements: [Disposeable],
  fields(this: Node) {
    this.x ??= 0;
    this.y ??= 0;
    this.f ??= NaN;
    this.g ??= NaN;
    this.h ??= NaN;
    this.walkable ??= false;
    this.parent ??= null;
    this.version = -1;
    this.links ??= null;
  },
  describe: "v:x:int;v:y:int;v:f:Number;v:g:Number;v:h:Number;v:walkable:Boolean;v:parent:littleGame.data::Node;v:version:int;v:links:Array",
});
