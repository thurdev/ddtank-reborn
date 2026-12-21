// Gerado de `littleGame/data/AStar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Node } from "./Node";
import { BinaryHeap } from "./BinaryHeap";
import { getTimer } from "@ddt/flash/utils/functions";
import { Point } from "@ddt/flash/geom/Point";
import type { Grid } from "./Grid";

export class AStar {
  declare heuristic: Function;
  declare _straightCost: number;
  declare _diagCost: number;
  declare nowversion: number;
  declare TwoOneTwoZero: number;
  declare _endNode: Node;
  declare _startNode: Node;
  declare _grid: Grid;
  declare _open: BinaryHeap;
  declare _path: any[];
  declare _floydPath: any[];

  constructor(grid: Grid) {
    $init(this);
    this._grid = grid;
    this.heuristic = $m(this, "euclidian2");
  }

  dispose(): void {
    this._open = null;
    this.heuristic = null;
    this._startNode = null;
    this._endNode = null;
    this._grid = null;
    this._path = null;
  }

  justMin(node1: Node, node2: Node): boolean {
    return node1.f < node2.f;
  }

  manhattan(node: Node): number {
    return Math.abs(node.x - this._endNode.x) + Math.abs(node.y - this._endNode.y);
  }

  manhattan2(node: Node): number {
    var dx: number = Math.abs(node.x - this._endNode.x);
    var dy: number = Math.abs(node.y - this._endNode.y);
    return dx + dy + Math.abs(dx - dy) / 1000;
  }

  euclidian(node: Node): number {
    var dx: number = node.x - this._endNode.x;
    var dy: number = node.y - this._endNode.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  chineseCheckersEuclidian2(node: Node): number {
    var x: number = node.y / this.TwoOneTwoZero;
    var y: number = node.x + node.y / 2;
    var dx: number = y - this._endNode.x - this._endNode.y / 2;
    var dy: number = x - this._endNode.y / this.TwoOneTwoZero;
    return this.sqrt(dx * dx + dy * dy);
  }

  sqrt(x: number): number {
    x = +x;
    return Math.sqrt(x);
  }

  euclidian2(node: Node): number {
    var dx: number = node.x - this._endNode.x;
    var dy: number = node.y - this._endNode.y;
    return dx * dx + dy * dy;
  }

  fillPath(): boolean {
    this._endNode = this._grid.endNode;
    this._startNode = this._grid.startNode;
    ++this.nowversion;
    this._open = new BinaryHeap($m(this, "justMin"));
    this._startNode.g = 0;
    var time: number = getTimer();
    return Boolean(this.search());
  }

  search(): boolean {
    var len: number = 0;
    var i: number = 0;
    var test: Node = null;
    var cost: number = NaN;
    var g: number = NaN;
    var h: number = NaN;
    var f: number = NaN;
    var node: Node = this._startNode;
    node.version = this.nowversion;
    while (node != this._endNode) {
      len = node.links.length;
      for (i = 0; i < len; i++) {
        test = node.links[i].node;
        cost = Number(node.links[i].cost);
        g = node.g + cost;
        h = Number(this.heuristic(test));
        f = g + h;
        if (test.version == this.nowversion) {
          if (test.f > f) {
            test.f = f;
            test.g = g;
            test.h = h;
            test.parent = node;
          }
        }
        else {
          test.f = f;
          test.g = g;
          test.h = h;
          test.parent = node;
          this._open.ins(test);
          test.version = this.nowversion;
        }
      }
      if (this._open.a.length == 1) {
        return false;
      }
      node = $as(this._open.pop(), Node);
    }
    this.buildPath();
    return true;
  }

  buildPath(): void {
    this._path = [];
    var current: Node = this._endNode;
    this._path.push(current);
    while (current != this._startNode) {
      current = current.parent;
      this._path.unshift(current);
    }
  }

  get path(): any[] {
    return this._path;
  }

  floyd(): void {
    var vector: Node = null;
    var tempVector: Node = null;
    var i: number = 0;
    var j: number = 0;
    var k: number = 0;
    if (this.path == null) {
      return;
    }
    this._floydPath = this.path.concat();
    var len: number = this._floydPath.length;
    if (len > 2) {
      vector = new Node(0, 0);
      tempVector = new Node(0, 0);
      this.floydVector(vector, this._floydPath[len - 1], this._floydPath[len - 2]);
      for (i = this._floydPath.length - 3; i >= 0; i--) {
        this.floydVector(tempVector, this._floydPath[i + 1], this._floydPath[i]);
        if (vector.x == tempVector.x && vector.y == tempVector.y) {
          this._floydPath.splice(i + 1, 1);
        }
        else {
          vector.x = tempVector.x;
          vector.y = tempVector.y;
        }
      }
    }
    len = this._floydPath.length;
    for (i = len - 1; i >= 0; i--) {
      for (j = 0; j <= i - 2; j++) {
        if (this.floydCrossAble(this._floydPath[i], this._floydPath[j])) {
          for (k = i - 1; k > j; k--) {
            this._floydPath.splice(k, 1);
          }
          i = j;
          len = this._floydPath.length;
          break;
        }
      }
    }
  }

  floydCrossAble(n1: Node, n2: Node): boolean {
    var ps: any[] = this.bresenhamNodes(new Point(n1.x, n1.y), new Point(n2.x, n2.y));
    for (var i: number = ps.length - 2; i > 0; i--) {
      if (!this._grid.getNode(ps[i].x, ps[i].y).walkable) {
        return false;
      }
    }
    return true;
  }

  floydVector(target: Node, n1: Node, n2: Node): void {
    target.x = n1.x - n2.x;
    target.y = n1.y - n2.y;
  }

  bresenhamNodes(p1: Point, p2: Point): any[] {
    var temp: number = 0;
    var fy: number = 0;
    var cy: number = 0;
    var steep: boolean = Math.abs(p2.y - p1.y) > Math.abs(p2.x - p1.x);
    if (steep) {
      temp = int(p1.x);
      p1.x = p1.y;
      p1.y = temp;
      temp = int(p2.x);
      p2.x = p2.y;
      p2.y = temp;
    }
    var stepX: number = p2.x > p1.x ? int(int(1)) : (p2.x < p1.x ? int(int(-1)) : int(int(0)));
    var stepY: number = p2.y > p1.y ? int(int(1)) : (p2.y < p1.y ? int(int(-1)) : int(int(0)));
    var deltay: number = (p2.y - p1.y) / Math.abs(p2.x - p1.x);
    var ret: any[] = [];
    var nowX: number = p1.x + stepX;
    var nowY: number = p1.y + deltay;
    if (steep) {
      ret.push(new Point(p1.y, p1.x));
    }
    else {
      ret.push(new Point(p1.x, p1.y));
    }
    while (nowX != p2.x) {
      fy = int(Math.floor(nowY));
      cy = int(Math.ceil(nowY));
      if (steep) {
        ret.push(new Point(fy, nowX));
      }
      else {
        ret.push(new Point(nowX, fy));
      }
      if (fy != cy) {
        if (steep) {
          ret.push(new Point(cy, nowX));
        }
        else {
          ret.push(new Point(nowX, cy));
        }
      }
      nowX += stepX;
      nowY += deltay;
    }
    if (steep) {
      ret.push(new Point(p2.y, p2.x));
    }
    else {
      ret.push(new Point(p2.x, p2.y));
    }
    return ret;
  }

  get floydPath(): any[] {
    return this._floydPath;
  }

}
$class(AStar, "littleGame.data.AStar", {
  implements: [Disposeable],
  fields(this: AStar) {
    this.heuristic ??= null;
    this._straightCost = 1;
    this._diagCost = 1.41421;
    this.nowversion = 0;
    this.TwoOneTwoZero ??= NaN;
    this._endNode ??= null;
    this._startNode ??= null;
    this._grid ??= null;
    this._open ??= null;
    this._path ??= null;
    this._floydPath ??= null;
    this.TwoOneTwoZero = 2 * Math.cos(Math.PI / 3);
  },
  describe: "v:heuristic:Function;a:path:Array:readonly;a:floydPath:Array:readonly",
});
