// Gerado de `ddt/view/scenePathSearcher/SceneScene.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PathRoboSearcher } from "./PathRoboSearcher";
import { Point } from "@ddt/flash/geom/Point";
import type { PathIHitTester } from "./PathIHitTester";
import type { PathIPathSearcher } from "./PathIPathSearcher";

export class SceneScene extends EventDispatcher {
  declare _hitTester: PathIHitTester;
  declare _pathSearcher: PathIPathSearcher;
  declare _x: number;
  declare _y: number;

  constructor() {
    super();
    $init(this);
    this._pathSearcher = new PathRoboSearcher(18, 1000, 8);
    this._x = 0;
    this._y = 0;
  }

  get HitTester(): PathIHitTester {
    return this._hitTester;
  }

  get x(): number {
    return this._x;
  }

  get y(): number {
    return this._y;
  }

  set position(param1: Point) {
    if (param1.x != this._x || param1.y != this._y) {
      this._x = param1.x;
      this._y = param1.y;
    }
  }

  get position(): Point {
    return new Point(this._x, this._y);
  }

  setPathSearcher(param1: PathIPathSearcher): void {
    this._pathSearcher = param1;
  }

  setHitTester(param1: PathIHitTester): void {
    this._hitTester = param1;
  }

  hit(param1: Point): boolean {
    return this._hitTester.isHit(param1);
  }

  searchPath(param1: Point, param2: Point): any[] {
    return this._pathSearcher.search(param1, param2, this._hitTester);
  }

  localToGlobal(param1: Point): Point {
    return new Point(param1.x + this._x, param1.y + this._y);
  }

  globalToLocal(param1: Point): Point {
    return new Point(param1.x - this._x, param1.y - this._y);
  }

  dispose(): void {
    this._hitTester = null;
    this._pathSearcher = null;
  }

}
$class(SceneScene, "ddt.view.scenePathSearcher.SceneScene", {
  fields(this: SceneScene) {
    this._hitTester ??= null;
    this._pathSearcher ??= null;
    this._x ??= NaN;
    this._y ??= NaN;
  },
  describe: "a:HitTester:ddt.view.scenePathSearcher::PathIHitTester:readonly;a:x:Number:readonly;a:y:Number:readonly;a:position:flash.geom::Point:readwrite",
});
