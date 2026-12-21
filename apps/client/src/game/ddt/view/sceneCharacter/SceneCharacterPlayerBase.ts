// Gerado de `ddt/view/sceneCharacter/SceneCharacterPlayerBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { SceneCharacterDirection } from "./SceneCharacterDirection";
import { SceneMTween } from "../scenePathSearcher/SceneMTween";
import { Point } from "@ddt/flash/geom/Point";
import { SceneCharacterEvent } from "../../events/SceneCharacterEvent";
import type { SceneCharacterStateSet } from "./SceneCharacterStateSet";
import type { SceneCharacterStateItem } from "./SceneCharacterStateItem";
import type { Event } from "@ddt/flash/events/Event";

export class SceneCharacterPlayerBase extends Sprite {
  declare _callBack$SceneCharacterPlayerBase: Function;
  declare _sceneCharacterDirection: SceneCharacterDirection;
  declare _sceneCharacterStateSet$SceneCharacterPlayerBase: SceneCharacterStateSet;
  declare _sceneCharacterStateType: string;
  declare _sceneCharacterStateItem: SceneCharacterStateItem;
  declare _characterVisible: boolean;
  declare _moveSpeed: number;
  declare _walkPath: any[];
  declare _tween: SceneMTween;
  declare _walkDistance: number;
  declare character: Sprite;
  declare _walkPath0: Point;
  declare po1: Point;
  declare _loadComplete$SceneCharacterPlayerBase: boolean;
  declare isDefaultCharacter: boolean;

  constructor(param1: Function = null) {
    super();
    $init(this);
    this._callBack$SceneCharacterPlayerBase = param1;
    this.initialize$SceneCharacterPlayerBase();
  }

  get loadComplete(): boolean {
    return this._loadComplete$SceneCharacterPlayerBase;
  }

  set loadComplete(param1: boolean) {
    this._loadComplete$SceneCharacterPlayerBase = param1;
  }

  initialize$SceneCharacterPlayerBase(): void {
    this._tween = new SceneMTween(this);
    this.character = new Sprite();
    this.addChildAt(this.character, 0);
    this.setEvent$SceneCharacterPlayerBase();
  }

  setEvent$SceneCharacterPlayerBase(): void {
    this._tween.addEventListener(SceneMTween.FINISH, $m(this, "__finish"));
    this._tween.addEventListener(SceneMTween.CHANGE, $m(this, "__change"));
  }

  removeEvent$SceneCharacterPlayerBase(): void {
    if (this._tween) {
      this._tween.removeEventListener(SceneMTween.FINISH, $m(this, "__finish"));
    }
    if (this._tween) {
      this._tween.removeEventListener(SceneMTween.CHANGE, $m(this, "__change"));
    }
  }

  __change(param1: Event): void {
    this.dispatchEvent(new SceneCharacterEvent(SceneCharacterEvent.CHARACTER_MOVEMENT, null));
  }

  __finish(param1: Event): void {
    this.playerWalk(this._walkPath);
    this.dispatchEvent(new SceneCharacterEvent(SceneCharacterEvent.CHARACTER_ARRIVED_NEXT_STEP));
  }

  playerWalk(param1: any[]): void {
    this._walkPath = param1;
    if (this._walkPath && this._walkPath.length > 0) {
      this.sceneCharacterDirection = SceneCharacterDirection.getDirection(new Point(this.x, this.y), this._walkPath[0]);
      this.dispatchEvent(new SceneCharacterEvent(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, true));
      this._walkPath0 = $as(this._walkPath[0], Point);
      this.po1 = new Point(this.x, this.y);
      this._walkDistance = Point.distance(this._walkPath0, new Point(this.x, this.y));
      this._tween.start(this._walkDistance / this._moveSpeed, "x", this._walkPath[0].x, "y", this._walkPath[0].y);
      this._walkPath.shift();
    }
    else {
      this.dispatchEvent(new SceneCharacterEvent(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, false));
    }
  }

  set sceneCharacterActionType(param1: string) {
    if (this._sceneCharacterStateItem.setSceneCharacterActionType == param1) {
      return;
    }
    this._sceneCharacterStateItem.setSceneCharacterActionType = param1;
    this.dispatchEvent(new SceneCharacterEvent(SceneCharacterEvent.CHARACTER_ACTION_CHANGE, param1));
  }

  get playerPoint(): Point {
    return new Point(this.x, this.y);
  }

  set playerPoint(param1: Point) {
    this.x = param1.x;
    this.y = param1.y;
  }

  get moveSpeed(): number {
    return this._moveSpeed;
  }

  set moveSpeed(param1: number) {
    param1 = +param1;
    if (this._moveSpeed == param1) {
      return;
    }
    this._moveSpeed = param1;
  }

  get walkPath(): any[] {
    return this._walkPath;
  }

  set walkPath(param1: any[]) {
    this._walkPath = param1;
  }

  set sceneCharacterStateSet(param1: SceneCharacterStateSet) {
    this._sceneCharacterStateSet$SceneCharacterPlayerBase = param1;
    this.sceneCharacterStateType = this._sceneCharacterStateSet$SceneCharacterPlayerBase.dataSet[0].type;
    if (this._callBack$SceneCharacterPlayerBase != null) {
      this._callBack$SceneCharacterPlayerBase(this, true);
    }
  }

  update(): void {
    if (this._sceneCharacterStateItem) {
      this._sceneCharacterStateItem.sceneCharacterBase.update();
    }
  }

  get sceneCharacterStateType(): string {
    return this._sceneCharacterStateType;
  }

  set sceneCharacterStateType(param1: string) {
    if (this._sceneCharacterStateType == param1 && !this.loadComplete) {
      return;
    }
    this.loadComplete = false;
    this._sceneCharacterStateType = param1;
    if (!this._sceneCharacterStateSet$SceneCharacterPlayerBase) {
      return;
    }
    this._sceneCharacterStateItem = this._sceneCharacterStateSet$SceneCharacterPlayerBase.getItem(this._sceneCharacterStateType);
    if (!this._sceneCharacterStateItem) {
      return;
    }
    while (this.character && this.character.numChildren > 0) {
      this.character.removeChildAt(0);
    }
    this.character.addChild(this._sceneCharacterStateItem.sceneCharacterBase);
  }

  get sceneCharacterDirection(): SceneCharacterDirection {
    return this._sceneCharacterDirection;
  }

  set sceneCharacterDirection(param1: SceneCharacterDirection) {
    if (this._sceneCharacterDirection == param1) {
      return;
    }
    this._sceneCharacterDirection = param1;
    if (this._sceneCharacterStateItem) {
      this._sceneCharacterStateItem.sceneCharacterDirection = this._sceneCharacterDirection;
    }
  }

  dispose(): void {
    this.removeEvent$SceneCharacterPlayerBase();
    while (this._walkPath && this._walkPath.length > 0) {
      this._walkPath.shift();
    }
    this._walkPath = null;
    if (this._tween) {
      this._tween.dispose();
    }
    this._tween = null;
    this._sceneCharacterDirection = null;
    this._callBack$SceneCharacterPlayerBase = null;
    while (this._sceneCharacterStateSet$SceneCharacterPlayerBase && this._sceneCharacterStateSet$SceneCharacterPlayerBase.dataSet && this._sceneCharacterStateSet$SceneCharacterPlayerBase.length > 0) {
      this._sceneCharacterStateSet$SceneCharacterPlayerBase.dataSet[0].dispose();
      this._sceneCharacterStateSet$SceneCharacterPlayerBase.dataSet.shift();
    }
    this._sceneCharacterStateSet$SceneCharacterPlayerBase = null;
    if (this._sceneCharacterStateItem) {
      this._sceneCharacterStateItem.dispose();
    }
    this._sceneCharacterStateItem = null;
    if (this.character) {
      if (this.character.parent) {
        this.character.parent.removeChild(this.character);
      }
    }
    this.character = null;
  }

}
$class(SceneCharacterPlayerBase, "ddt.view.sceneCharacter.SceneCharacterPlayerBase", {
  fields(this: SceneCharacterPlayerBase) {
    this._callBack$SceneCharacterPlayerBase ??= null;
    this._sceneCharacterDirection ??= null;
    this._sceneCharacterStateSet$SceneCharacterPlayerBase ??= null;
    this._sceneCharacterStateType ??= null;
    this._sceneCharacterStateItem ??= null;
    this._characterVisible = true;
    this._moveSpeed = 0.15;
    this._walkPath ??= null;
    this._tween ??= null;
    this._walkDistance ??= NaN;
    this.character ??= null;
    this._walkPath0 ??= null;
    this.po1 ??= null;
    this._loadComplete$SceneCharacterPlayerBase = false;
    this.isDefaultCharacter ??= false;
    this._sceneCharacterDirection = SceneCharacterDirection.RB;
  },
  describe: "v:character:flash.display::Sprite;v:isDefaultCharacter:Boolean;a:loadComplete:Boolean:readwrite;a:sceneCharacterActionType:String:writeonly;a:playerPoint:flash.geom::Point:readwrite;a:moveSpeed:Number:readwrite;a:walkPath:Array:readwrite;a:sceneCharacterStateType:String:readwrite;a:sceneCharacterDirection:ddt.view.sceneCharacter::SceneCharacterDirection:readwrite",
});
