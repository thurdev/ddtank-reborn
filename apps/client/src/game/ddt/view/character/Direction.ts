// Gerado de `ddt/view/character/Direction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";

export class Direction {
  declare num: number;
  declare comment: string;

  static readonly TOP_PATH: string = "5";
  static readonly TOP_RIGHT_PATH: string = "8";
  static readonly RIGHT_PATH: string = "7";
  static readonly RIGHT_BUTTOM_PATH: string = "6";
  static readonly BUTTOM_PATH: string = "1";
  static readonly BUTTOM_LEFT_PATH: string = "2";
  static readonly LEFT_PATH: string = "3";
  static readonly LEFT_TOP_PATH: string = "4";
  declare static TOP: Direction;
  declare static TOP_RIGHT: Direction;
  declare static RIGHT: Direction;
  declare static RIGHT_BUTTOM: Direction;
  declare static BUTTOM: Direction;
  declare static BUTTOM_LEFT: Direction;
  declare static LEFT: Direction;
  declare static LEFT_TOP: Direction;

  constructor(param1: number, param2: string) {
    param1 |= 0;
    $init(this);
    this.num = param1;
    this.comment = param2;
  }

  static getDirection(param1: string): Direction {
    if (param1.indexOf(Direction.TOP_PATH) > -1) {
      return Direction.TOP;
    }
    if (param1.indexOf(Direction.TOP_RIGHT_PATH) > -1) {
      return Direction.TOP_RIGHT;
    }
    if (param1.indexOf(Direction.RIGHT_PATH) > -1) {
      return Direction.RIGHT;
    }
    if (param1.indexOf(Direction.RIGHT_BUTTOM_PATH) > -1) {
      return Direction.RIGHT_BUTTOM;
    }
    if (param1.indexOf(Direction.BUTTOM_PATH) > -1) {
      return Direction.BUTTOM;
    }
    if (param1.indexOf(Direction.BUTTOM_LEFT_PATH) > -1) {
      return Direction.BUTTOM_LEFT;
    }
    if (param1.indexOf(Direction.LEFT_PATH) > -1) {
      return Direction.LEFT;
    }
    if (param1.indexOf(Direction.LEFT_TOP_PATH) > -1) {
      return Direction.LEFT_TOP;
    }
    return null;
  }

  static getDirectionFromAngle(param1: number): Direction {
    param1 = +param1;
    if (param1 < 0) {
      param1 += Math.PI * 2;
    }
    var _loc2_: number = param1 / Math.PI * 180;
    if (_loc2_ >= 359 || _loc2_ < 1) {
      return Direction.RIGHT;
    }
    if (_loc2_ >= 1 && _loc2_ < 89) {
      return Direction.RIGHT_BUTTOM;
    }
    if (_loc2_ >= 89 && _loc2_ < 91) {
      return Direction.BUTTOM;
    }
    if (_loc2_ >= 91 && _loc2_ < 179) {
      return Direction.BUTTOM_LEFT;
    }
    if (_loc2_ >= 179 && _loc2_ < 181) {
      return Direction.LEFT;
    }
    if (_loc2_ >= 181 && _loc2_ < 269) {
      return Direction.LEFT_TOP;
    }
    if (_loc2_ >= 269 && _loc2_ < 271) {
      return Direction.TOP;
    }
    return Direction.TOP_RIGHT;
  }

  static getDirectionByNumber(param1: number): Direction {
    param1 = +param1;
    switch (param1) {
      case 1:
        return Direction.BUTTOM;
      case 2:
        return Direction.BUTTOM_LEFT;
      case 3:
        return Direction.LEFT;
      case 4:
        return Direction.LEFT_TOP;
      case 5:
        return Direction.TOP;
      case 6:
        return Direction.RIGHT_BUTTOM;
      case 7:
        return Direction.RIGHT;
      default:
        return Direction.TOP_RIGHT;
    }
  }

  getNum(): number {
    return this.num;
  }

  toString(): string {
    return this.comment;
  }

  getHeading(): number {
    switch (this.num) {
      case 1:
        return Math.PI / 2;
      case 2:
        return Math.PI * 3 / 4;
      case 3:
        return Math.PI;
      case 4:
        return Math.PI * 5 / 4;
      case 5:
        return Math.PI * 3 / 2;
      case 8:
        return Math.PI * 7 / 4;
      case 7:
        return 0;
      case 6:
        return Math.PI * 1 / 4;
      default:
        return 0;
    }
  }

}
$class(Direction, "ddt.view.character.Direction", {
  fields(this: Direction) {
    this.num ??= 0;
    this.comment ??= null;
  },
});
$statics(Direction, ["TOP","TOP_RIGHT","RIGHT","RIGHT_BUTTOM","BUTTOM","BUTTOM_LEFT","LEFT","LEFT_TOP"], () => {
  Direction.TOP = new Direction(5, "Direction:TOP");
  Direction.TOP_RIGHT = new Direction(8, "Direction:TOP_RIGHT");
  Direction.RIGHT = new Direction(7, "Direction:RIGHT");
  Direction.RIGHT_BUTTOM = new Direction(6, "Direction:RIGHT_BUTTOM");
  Direction.BUTTOM = new Direction(1, "Direction:BUTTOM");
  Direction.BUTTOM_LEFT = new Direction(2, "Direction:BUTTOM_LEFT");
  Direction.LEFT = new Direction(3, "Direction:LEFT");
  Direction.LEFT_TOP = new Direction(4, "Direction:LEFT_TOP");
});
