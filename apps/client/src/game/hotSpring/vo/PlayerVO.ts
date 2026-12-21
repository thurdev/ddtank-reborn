// Gerado de `hotSpring/vo/PlayerVO.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Point } from "@ddt/flash/geom/Point";
import { SceneCharacterDirection } from "../../ddt/view/sceneCharacter/SceneCharacterDirection";
import { HotSpringRoomPlayerEvent } from "../event/HotSpringRoomPlayerEvent";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class PlayerVO extends EventDispatcher {
  declare _playerPos: Point;
  declare _playerNickName: string;
  declare _playerSex: boolean;
  declare _playerInfo: PlayerInfo;
  declare _walkPath: any[];
  declare _targetArea: number;
  declare _currentlyArea: number;
  declare _sceneCharacterDirection: SceneCharacterDirection;
  declare _playerDirection: number;
  declare _playerMoveSpeed: number;
  declare currentWalkStartPoint: Point;

  constructor() {
    super();
    $init(this);
  }

  get playerPos(): Point {
    return this._playerPos;
  }

  set playerPos(param1: Point) {
    this._playerPos = param1;
    this.dispatchEvent(new HotSpringRoomPlayerEvent(HotSpringRoomPlayerEvent.PLAYER_POS_CHANGE, this._playerInfo.ID));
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

  get currentlyArea(): number {
    return this._currentlyArea;
  }

  set currentlyArea(param1: number) {
    param1 |= 0;
    if (this._currentlyArea == param1) {
      return;
    }
    this._currentlyArea = param1;
    this._playerMoveSpeed = this._currentlyArea == 1 ? Number(Number(0.15)) : Number(Number(0.075));
  }

  get scenePlayerDirection(): SceneCharacterDirection {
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

  get playerDirection(): number {
    return this._playerDirection;
  }

  set playerDirection(param1: number) {
    param1 |= 0;
    this._playerDirection = param1;
    switch (this._playerDirection) {
      case 1:
        this._sceneCharacterDirection = SceneCharacterDirection.RT;
        break;
      case 2:
        this._sceneCharacterDirection = SceneCharacterDirection.LT;
        break;
      case 3:
        this._sceneCharacterDirection = SceneCharacterDirection.RB;
        break;
      case 4:
        this._sceneCharacterDirection = SceneCharacterDirection.LB;
    }
  }

  get playerMoveSpeed(): number {
    return this._playerMoveSpeed;
  }

  set playerMoveSpeed(param1: number) {
    param1 = +param1;
    if (this._playerMoveSpeed == param1) {
      return;
    }
    this._playerMoveSpeed = param1;
    this.dispatchEvent(new HotSpringRoomPlayerEvent(HotSpringRoomPlayerEvent.PLAYER_MOVE_SPEED_CHANGE, this._playerInfo.ID));
  }

  clone(): PlayerVO {
    var _loc1_: PlayerVO = new PlayerVO();
    _loc1_.playerInfo = this._playerInfo;
    _loc1_.playerPos = this._playerPos;
    _loc1_.walkPath = this._walkPath;
    _loc1_.currentlyArea = this._currentlyArea;
    _loc1_.playerDirection = this._playerDirection;
    _loc1_.playerMoveSpeed = this._playerMoveSpeed;
    return _loc1_;
  }

  dispose(): void {
    while (this._walkPath && this._walkPath.length > 0) {
      this._walkPath.shift();
    }
    this._walkPath = null;
    this._playerInfo = null;
    this._sceneCharacterDirection = null;
  }

}
$class(PlayerVO, "hotSpring.vo.PlayerVO", {
  fields(this: PlayerVO) {
    this._playerPos ??= null;
    this._playerNickName ??= null;
    this._playerSex ??= false;
    this._playerInfo ??= null;
    this._walkPath ??= null;
    this._targetArea ??= 0;
    this._currentlyArea ??= 0;
    this._sceneCharacterDirection ??= null;
    this._playerDirection = 3;
    this._playerMoveSpeed = 0.15;
    this.currentWalkStartPoint ??= null;
    this._playerPos = new Point(480, 560);
    this._walkPath = [];
  },
  describe: "v:currentWalkStartPoint:flash.geom::Point;a:playerPos:flash.geom::Point:readwrite;a:playerInfo:ddt.data.player::PlayerInfo:readwrite;a:walkPath:Array:readwrite;a:currentlyArea:int:readwrite;a:scenePlayerDirection:ddt.view.sceneCharacter::SceneCharacterDirection:readwrite;a:playerDirection:int:readwrite;a:playerMoveSpeed:Number:readwrite",
});
