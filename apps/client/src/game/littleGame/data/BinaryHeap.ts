// Gerado de `littleGame/data/BinaryHeap.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Node } from "./Node";

export class BinaryHeap {
  declare a: any[];
  declare _justMinFunc: Function;

  constructor(justMinFunc: Function) {
    $init(this);
    this.a.push(-1);
    this._justMinFunc = justMinFunc;
  }

  ins(node: Node): void {
    var temp: any = null;
    var p: number = this.a.length;
    this.a[p] = node;
    var parent: number = p >> 1;
    while (p > 1 && this._justMinFunc(this.a[p], this.a[parent])) {
      temp = this.a[p];
      this.a[p] = this.a[parent];
      this.a[parent] = temp;
      p = parent;
      parent = p >> 1;
    }
  }

  pop(): Node {
    var minp: number = 0;
    var temp: any = null;
    var min: any = this.a[1];
    this.a[1] = this.a[this.a.length - 1];
    this.a.pop();
    var p: number = 1;
    var l: number = this.a.length;
    var child1: number = p << 1;
    var child2: number = child1 + 1;
    while (child1 < l) {
      if (child2 < l) {
        minp = !!Boolean(this._justMinFunc(this.a[child2], this.a[child1])) ? int(int(child2)) : int(int(child1));
      }
      else {
        minp = child1;
      }
      if (!this._justMinFunc(this.a[minp], this.a[p])) {
        break;
      }
      temp = this.a[p];
      this.a[p] = this.a[minp];
      this.a[minp] = temp;
      p = minp;
      child1 = p << 1;
      child2 = child1 + 1;
    }
    return $as(min, Node);
  }

}
$class(BinaryHeap, "littleGame.data.BinaryHeap", {
  fields(this: BinaryHeap) {
    this.a ??= null;
    this._justMinFunc ??= null;
    this.a = new Array();
  },
  describe: "v:a:Array",
});
