// Gerado de `littleGame/data/Link.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Node } from "./Node";

export class Link {
  declare node: Node;
  declare cost: number;

  constructor(node: Node, cost: number) {
    cost = +cost;
    $init(this);
    this.node = node;
    this.cost = cost;
  }

}
$class(Link, "littleGame.data.Link", {
  fields(this: Link) {
    this.node ??= null;
    this.cost ??= NaN;
  },
  describe: "v:node:littleGame.data::Node;v:cost:Number",
});
