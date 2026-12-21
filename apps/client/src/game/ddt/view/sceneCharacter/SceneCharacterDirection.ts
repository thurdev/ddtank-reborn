// Gerado de `ddt/view/sceneCharacter/SceneCharacterDirection.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import type { Point } from "@ddt/flash/geom/Point";

export class SceneCharacterDirection {
  declare _isMirror: boolean;
  declare _type: string;

  declare static RT: SceneCharacterDirection;
  declare static LT: SceneCharacterDirection;
  declare static RB: SceneCharacterDirection;
  declare static LB: SceneCharacterDirection;

  constructor(param1: string, param2: boolean) {
    $init(this);
    this._type = param1;
    this._isMirror = param2;
  }

  static getDirection(param1: Point, param2: Point): SceneCharacterDirection {
    var _loc3_: number = SceneCharacterDirection.getDegrees(param1, param2);
    if (_loc3_ >= 0 && _loc3_ < 90) {
      return SceneCharacterDirection.RT;
    }
    if (_loc3_ >= 90 && _loc3_ < 180) {
      return SceneCharacterDirection.LT;
    }
    if (_loc3_ >= 180 && _loc3_ < 270) {
      return SceneCharacterDirection.LB;
    }
    if (_loc3_ >= 270 && _loc3_ < 360) {
      return SceneCharacterDirection.RB;
    }
    return SceneCharacterDirection.RB;
  }

  static getDegrees(param1: Point, param2: Point): number {
    var _loc3_: number = Math.atan2(param1.y - param2.y, param2.x - param1.x) * 180 / Math.PI;
    if (_loc3_ < 0) {
      _loc3_ += 360;
    }
    return _loc3_;
  }

  get isMirror(): boolean {
    return this._isMirror;
  }

  get type(): string {
    return this._type;
  }

}
$class(SceneCharacterDirection, "ddt.view.sceneCharacter.SceneCharacterDirection", {
  fields(this: SceneCharacterDirection) {
    this._isMirror ??= false;
    this._type ??= null;
  },
  describe: "a:isMirror:Boolean:readonly;a:type:String:readonly",
});
$statics(SceneCharacterDirection, ["RT","LT","RB","LB"], () => {
  SceneCharacterDirection.RT = new SceneCharacterDirection("RT", false);
  SceneCharacterDirection.LT = new SceneCharacterDirection("LT", true);
  SceneCharacterDirection.RB = new SceneCharacterDirection("RB", true);
  SceneCharacterDirection.LB = new SceneCharacterDirection("LB", false);
});
