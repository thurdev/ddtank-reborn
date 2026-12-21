// Gerado de `farm/player/vo/PlayerVO.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SceneCharacterDirection } from "../../../ddt/view/sceneCharacter/SceneCharacterDirection";
import type { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";
import type { Point } from "@ddt/flash/geom/Point";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class PlayerVO extends EventDispatcher {
  declare _playerInfo: PlayerInfo;
  declare _playerPos: Point;
  declare _playerMoveSpeed: number;
  declare _sceneCharacterDirection: SceneCharacterDirection;
  declare _playerDirection: number;
  declare _walkPath: any[];
  declare currentWalkStartPoint: Point;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this._sceneCharacterDirection = SceneCharacterDirection.RB;
  }

  get scenePlayerDirection(): SceneCharacterDirection {
    if (!this._sceneCharacterDirection) {
      this._sceneCharacterDirection = SceneCharacterDirection.RB;
    }
    return this._sceneCharacterDirection;
  }

  set scenePlayerDirection(param1: SceneCharacterDirection) {
    this._sceneCharacterDirection = param1;
    switch (this._sceneCharacterDirection) {
      case SceneCharacterDirection.RT:
        this._playerDirection = 1;
        break;
      case SceneCharacterDirection.LT:
        this._playerDirection = 2;
        break;
      case SceneCharacterDirection.RB:
        this._playerDirection = 3;
        break;
      case SceneCharacterDirection.LB:
        this._playerDirection = 4;
    }
  }

  get playerPos(): Point {
    return this._playerPos;
  }

  set playerPos(param1: Point) {
    this._playerPos = param1;
  }

  get playerMoveSpeed(): number {
    return this._playerMoveSpeed;
  }

  set playerMoveSpeed(param1: number) {
    param1 = +param1;
    this._playerMoveSpeed = param1;
  }

  get playerInfo(): PlayerInfo {
    return this._playerInfo;
  }

  set playerInfo(param1: PlayerInfo) {
    this._playerInfo = param1;
  }

  get walkPath(): any[] {
    return this._walkPath;
  }

  set walkPath(param1: any[]) {
    this._walkPath = param1;
  }

}
$class(PlayerVO, "farm.player.vo.PlayerVO", {
  fields(this: PlayerVO) {
    this._playerInfo ??= null;
    this._playerPos ??= null;
    this._playerMoveSpeed = 0.15;
    this._sceneCharacterDirection ??= null;
    this._playerDirection = 3;
    this._walkPath ??= null;
    this.currentWalkStartPoint ??= null;
    this._walkPath = [];
  },
  describe: "v:currentWalkStartPoint:flash.geom::Point;a:scenePlayerDirection:ddt.view.sceneCharacter::SceneCharacterDirection:readwrite;a:playerPos:flash.geom::Point:readwrite;a:playerMoveSpeed:Number:readwrite;a:playerInfo:ddt.data.player::PlayerInfo:readwrite;a:walkPath:Array:readwrite",
});
