// Gerado de `littleGame/data/Grid.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Node } from "./Node";
import { AStar } from "./AStar";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Link } from "./Link";

export class Grid {
  declare type: number;
  declare cellSize: number;
  declare _cols: number;
  declare _rows: number;
  declare _nodes: any[];
  declare _endNode: Node;
  declare _startNode: Node;
  declare _astar: AStar;
  declare _straightCost: number;
  declare _diagCost: number;
  declare _width: number;
  declare _height: number;

  constructor(cols: number, rows: number) {
    cols |= 0; rows |= 0;
    $init(this);
    this._cols = cols;
    this._rows = rows;
    this._width = this._rows * this.cellSize;
    this._height = this._cols * this.cellSize;
    this._astar = new AStar(this);
    this.creatGrid();
  }

  dispose(): void {
    var col: Node = null;
    var rows: any[] = this._nodes.shift();
    while (rows != null) {
      col = rows.shift();
      while (col != null) {
        ObjectUtils.disposeObject(col);
        col = rows.shift();
      }
      rows = this._nodes.shift();
    }
    ObjectUtils.disposeObject(this._astar);
    this._astar = null;
  }

  get width(): number {
    return this._width;
  }

  get height(): number {
    return this._height;
  }

  get nodes(): any[] {
    return this._nodes;
  }

  get path(): any[] {
    return this._astar.path;
  }

  get endNode(): Node {
    return this._endNode;
  }

  get startNode(): Node {
    return this._startNode;
  }

  setEndNode(x: number, y: number): void {
    x |= 0; y |= 0;
    if (this._nodes[y] != null) {
      this._endNode = this._nodes[y][x];
    }
  }

  setStartNode(x: number, y: number): void {
    x |= 0; y |= 0;
    if (this._nodes[y] != null) {
      this._startNode = this._nodes[y][x];
    }
  }

  fillPath(): boolean {
    return this._astar.fillPath();
  }

  creatGrid(): void {
    var column: any[] = null;
    var j: number = 0;
    for (var i: number = 0; i < this._cols; i++) {
      column = new Array();
      for (j = 0; j < this._rows; j++) {
        column.push(new Node(j, i));
      }
      this._nodes.push(column);
    }
  }

  calculateLinks(type: number): void {
    type |= 0;
    var j: number = 0;
    this.type = type;
    for (var i: number = 0; i < this._cols; i++) {
      for (j = 0; j < this._rows; j++) {
        this.initNodeLink(this._nodes[i][j], type);
      }
    }
  }

  getNode(x: number, y: number): Node {
    x |= 0; y |= 0;
    var dy: number = int(Math.min(y, this._nodes.length - 1));
    dy = int(Math.max(0, dy));
    var dx: number = int(Math.min(x, this._nodes[0].length - 1));
    dx = int(Math.max(0, dx));
    return this._nodes[dy][dx];
  }

  setNodeWalkAble(x: number, y: number, walkable: boolean): void {
    x |= 0; y |= 0;
    if (this._nodes[y] && this._nodes[y][x]) {
      this._nodes[y][x].walkable = walkable;
    }
  }

  clearNodeLink(node: Node): void {
  }

  initNodeLink(node: Node, type: number): void {
    type |= 0;
    var j: number = 0;
    var test: Node = null;
    var cost: number = NaN;
    var test2: Node = null;
    var startX: number = int(Math.max(0, node.x - 1));
    var endX: number = int(Math.min(this._rows - 1, node.x + 1));
    var startY: number = int(Math.max(0, node.y - 1));
    var endY: number = int(Math.min(this._cols - 1, node.y + 1));
    node.links = [];
    for (var i: number = startX; i <= endX; i++) {
      for (j = startY; j <= endY; j++) {
        test = this.getNode(i, j);
        if (!(test == node || !test.walkable)) {
          if (type != 2 && i != node.x && j != node.y) {
            test2 = this.getNode(node.x, j);
            if (!test2.walkable) {
              continue;
            }
            test2 = this.getNode(i, node.y);
            if (!test2.walkable) {
              continue;
            }
          }
          cost = this._straightCost;
          if (!(node.x == test.x || node.y == test.y)) {
            if (type == 1) {
              continue;
            }
            if (type == 2 && (node.x - test.x) * (node.y - test.y) == 1) {
              continue;
            }
            if (type == 2) {
              cost = this._straightCost;
            }
            else {
              cost = this._diagCost;
            }
          }
          node.links.push(new Link(test, cost));
        }
      }
    }
  }

}
$class(Grid, "littleGame.data.Grid", {
  implements: [Disposeable],
  fields(this: Grid) {
    this.type ??= 0;
    this.cellSize = 7;
    this._cols ??= 0;
    this._rows ??= 0;
    this._nodes ??= null;
    this._endNode ??= null;
    this._startNode ??= null;
    this._astar ??= null;
    this._straightCost = 1;
    this._diagCost = 1.41421;
    this._width ??= 0;
    this._height ??= 0;
    this._nodes = new Array();
  },
  describe: "v:type:int;v:cellSize:int;a:width:int:readonly;a:height:int:readonly;a:nodes:Array:readonly;a:path:Array:readonly;a:endNode:littleGame.data::Node:readonly;a:startNode:littleGame.data::Node:readonly",
});
