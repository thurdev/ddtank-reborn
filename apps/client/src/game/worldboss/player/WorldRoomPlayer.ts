// Gerado de `worldboss/player/WorldRoomPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre, int } from "@ddt/flash/as3";
import { WorldRoomPlayerBase } from "./WorldRoomPlayerBase";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ChatBallPlayer } from "../../ddt/view/chat/chatBall/ChatBallPlayer";
import { FaceContainer } from "../../ddt/view/FaceContainer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { SceneCharacterEvent } from "../../ddt/events/SceneCharacterEvent";
import { WorldBossScenePlayerEvent } from "../event/WorldBossScenePlayerEvent";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ChatEvent } from "../../ddt/view/chat/ChatEvent";
import { SceneCharacterDirection } from "../../ddt/view/sceneCharacter/SceneCharacterDirection";
import { WorldBossRoomEvent } from "../event/WorldBossRoomEvent";
import { ChatData } from "../../ddt/view/chat/ChatData";
import { Helpers } from "../../ddt/utils/Helpers";
import { ChatInputView } from "../../ddt/view/chat/ChatInputView";
import type { PlayerVO } from "./PlayerVO";
import type { SceneScene } from "../../ddt/view/scenePathSearcher/SceneScene";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";

export class WorldRoomPlayer extends WorldRoomPlayerBase {
  declare _playerVO: PlayerVO;
  declare _sceneScene: SceneScene;
  declare _spName: Sprite;
  declare _lblName: FilterFrameText;
  declare _vipName: GradientText;
  declare _isShowName: boolean;
  declare _isChatBall: boolean;
  declare _isShowPlayer: boolean;
  declare _chatBallView: ChatBallPlayer;
  declare _face: FaceContainer;
  declare _vipIcon: VipLevelIcon;
  declare _fightIcon: MovieClip;
  declare _tombstone: MovieClip;
  declare _isReadyFight: boolean;
  declare _currentWalkStartPoint: Point;

  constructor(param1: PlayerVO, param2: Function = null) {
    var $pre__playerVO: PlayerVO = null;
    $pre__playerVO = param1;
    super(...$pre(new.target, { "_playerVO": $pre__playerVO }, [param1.playerInfo, param2]) as [any, any]);
    this.initialize$WorldRoomPlayer();
  }

  initialize$WorldRoomPlayer(): void {
    var _loc1_: number = 0;
    this.moveSpeed = this._playerVO.playerMoveSpeed;
    if (this._isChatBall) {
      if (!this._chatBallView) {
        this._chatBallView = new ChatBallPlayer();
      }
      this._chatBallView.x = (this.playerWitdh - this._chatBallView.width) / 2 - this.playerWitdh / 2;
      this._chatBallView.y = -this.playerHeight + 40;
      this.addChild(this._chatBallView);
    }
    else {
      if (this._chatBallView) {
        this._chatBallView.clear();
        if (this._chatBallView.parent) {
          this._chatBallView.parent.removeChild(this._chatBallView);
        }
        this._chatBallView.dispose();
      }
      this._chatBallView = null;
    }
    if (this._isShowName) {
      if (!this._lblName) {
        this._lblName = ComponentFactory.Instance.creat("asset.worldbossroom.characterPlayerNameAsset");
      }
      this._lblName.mouseEnabled = false;
      this._lblName.text = this.playerVO && this.playerVO.playerInfo && this.playerVO.playerInfo.NickName ? this.playerVO.playerInfo.NickName : "";
      this._lblName.textColor = 6029065;
      this._lblName.x = -1;
      if (!this._spName) {
        this._spName = new Sprite();
      }
      if (this.playerVO.playerInfo.IsVIP) {
        this._vipName = VipController.instance.getVipNameTxt(-1, this.playerVO.playerInfo.typeVIP);
        this._vipName.textSize = 16;
        this._vipName.x = this._lblName.x;
        this._vipName.y = this._lblName.y;
        this._vipName.text = this._lblName.text;
        this._spName.addChild(this._vipName);
        DisplayUtils.removeDisplay(this._lblName);
      }
      else {
        this._spName.addChild(this._lblName);
        DisplayUtils.removeDisplay(this._vipName);
      }
      if (this.playerVO.playerInfo.IsVIP && !this._vipIcon) {
        this._vipIcon = ComponentFactory.Instance.creatCustomObject("asset.worldboss.VipIcon");
        if (this.playerVO.playerInfo.typeVIP >= 2) {
          this._vipIcon.y -= 5;
        }
        this._vipIcon.setInfo(this.playerVO.playerInfo, false);
      }
      if (this._vipIcon) {
        this._spName.addChild(this._vipIcon);
        this._lblName.x = 25;
        if (this._vipName) {
          this._vipName.x = this._lblName.x;
        }
      }
      this._spName.x = (this.playerWitdh - this._spName.width) / 2 - this.playerWitdh / 2;
      this._spName.y = -this.playerHeight;
      this._spName.graphics.beginFill(0, 0.5);
      _loc1_ = Boolean(this._vipIcon) ? int(this._lblName.textWidth + this._vipIcon.width) : int(this._lblName.textWidth + 8);
      if (this.playerVO.playerInfo.IsVIP) {
        _loc1_ = Boolean(this._vipIcon) ? int(this._vipName.width + this._vipIcon.width + 8) : int(this._vipName.width + 8);
        this._spName.x = (this.playerWitdh - (this._vipIcon.width + this._vipName.width)) / 2 - this.playerWitdh / 2;
      }
      this._spName.graphics.drawRoundRect(-4, 0, _loc1_, 22, 5, 5);
      this._spName.graphics.endFill();
      this.addChildAt(this._spName, 0);
      this._spName.visible = this._isShowName;
    }
    else {
      ObjectUtils.disposeObject(this._vipName);
      this._vipName = null;
      ObjectUtils.disposeObject(this._lblName);
      this._lblName = null;
    }
    this._face = new FaceContainer(true);
    this._face.x = (this.playerWitdh - this._face.width) / 2 - this.playerWitdh / 2;
    this._face.y = -90;
    this.addChild(this._face);
    this._fightIcon = ComponentFactory.Instance.creat("asset.worldBoss.fighting");
    this.addChild(this._fightIcon);
    this._fightIcon.visible = false;
    this._fightIcon.gotoAndStop(1);
    this._tombstone = ComponentFactory.Instance.creat("asset.worldBoos.tombstone");
    this.addChild(this._tombstone);
    this._tombstone.visible = false;
    this._tombstone.gotoAndStop(1);
    this.setStatus();
    this.setEvent$WorldRoomPlayer();
  }

  setStatus(): void {
    switch (this._playerVO.playerStauts) {
      case 1:
        this.character.visible = true;
        this._fightIcon.visible = false;
        this._fightIcon.gotoAndStop(1);
        this._tombstone.visible = false;
        this._spName.y = -this.playerHeight;
        this._tombstone.gotoAndStop(1);
        break;
      case 2:
        this.character.visible = true;
        this._fightIcon.visible = true;
        this._fightIcon.gotoAndPlay(1);
        this._tombstone.visible = false;
        this._spName.y = -this.playerHeight;
        this._tombstone.gotoAndStop(1);
        break;
      case 3:
        this.character.visible = false;
        this._fightIcon.visible = false;
        this._fightIcon.gotoAndStop(1);
        this._tombstone.visible = true;
        this._tombstone.gotoAndPlay(1);
        this._spName.y = -this.playerHeight + 75;
    }
  }

  revive(): void {
    this.character.visible = true;
    this._fightIcon.visible = false;
    this._fightIcon.gotoAndStop(1);
    this._tombstone.visible = false;
    this._spName.y = -this.playerHeight;
    this._tombstone.gotoAndStop(1);
    var _loc1_: MovieClip = ComponentFactory.Instance.creat("asset.worldboss.resurrect");
    _loc1_.addEventListener(Event.COMPLETE, $m(this, "__reviveComplete"));
    this.addChildAt(_loc1_, 0);
  }

  __reviveComplete(param1: Event): void {
    var _loc2_: MovieClip = $as(param1.currentTarget, MovieClip);
    _loc2_.parent.removeChild(_loc2_);
    _loc2_ = null;
  }

  setEvent$WorldRoomPlayer(): void {
    this.addEventListener(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, $m(this, "characterDirectionChange"));
    this._playerVO.addEventListener(WorldBossScenePlayerEvent.PLAYER_POS_CHANGE, $m(this, "__onplayerPosChangeImp"));
    ChatManager.Instance.model.addEventListener(ChatEvent.ADD_CHAT, $m(this, "__getChat"));
    ChatManager.Instance.addEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
  }

  __onplayerPosChangeImp(param1: WorldBossScenePlayerEvent): void {
    this.playerPoint = this._playerVO.playerPos;
  }

  characterDirectionChange(param1: SceneCharacterEvent): void {
    this._playerVO.scenePlayerDirection = this.sceneCharacterDirection;
    if (Boolean(param1.data)) {
      if (this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) {
        if (this.sceneCharacterStateType == "natural") {
          this.sceneCharacterActionType = "naturalWalkBack";
        }
      }
      else if (this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) {
        if (this.sceneCharacterStateType == "natural") {
          this.sceneCharacterActionType = "naturalWalkFront";
        }
      }
    }
    else {
      if (this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) {
        if (this.sceneCharacterStateType == "natural") {
          this.sceneCharacterActionType = "naturalStandBack";
        }
      }
      else if (this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) {
        if (this.sceneCharacterStateType == "natural") {
          this.sceneCharacterActionType = "naturalStandFront";
        }
      }
      if (this.isReadyFight) {
        this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.READYFIGHT));
      }
    }
  }

  set setSceneCharacterDirectionDefault(param1: SceneCharacterDirection) {
    if (param1 == SceneCharacterDirection.LT || param1 == SceneCharacterDirection.RT) {
      if (this.sceneCharacterStateType == "natural") {
        this.sceneCharacterActionType = "naturalStandBack";
      }
    }
    else if (param1 == SceneCharacterDirection.LB || param1 == SceneCharacterDirection.RB) {
      if (this.sceneCharacterStateType == "natural") {
        this.sceneCharacterActionType = "naturalStandFront";
      }
    }
  }

  updatePlayer(): void {
    this.refreshCharacterState();
    this.characterMirror();
    this.playerWalkPath();
    this.update();
  }

  characterMirror(): void {
    this.character.scaleX = !!this.sceneCharacterDirection.isMirror ? Number(-1) : Number(1);
    this.character.x = !!this.sceneCharacterDirection.isMirror ? Number(this.playerWitdh / 2) : Number(-this.playerWitdh / 2);
    this.character.y = -this.playerHeight + 12;
  }

  playerWalkPath(): void {
    if (this._walkPath != null && this._walkPath.length > 0 && this._playerVO.walkPath.length > 0 && this._walkPath != this._playerVO.walkPath) {
      this.fixPlayerPath();
    }
    if (this._playerVO && this._playerVO.walkPath && this._playerVO.walkPath.length <= 0 && !this._tween.isPlaying) {
      return;
    }
    this.playerWalk(this._playerVO.walkPath);
  }

  playerWalk(param1: any[]): void {
    var _loc2_: number = NaN;
    if (this._walkPath != null && this._tween.isPlaying && this._walkPath == this._playerVO.walkPath) {
      return;
    }
    this._walkPath = this._playerVO.walkPath;
    if (this._walkPath && this._walkPath.length > 0) {
      this._currentWalkStartPoint = this._walkPath[0];
      this.sceneCharacterDirection = SceneCharacterDirection.getDirection(this.playerPoint, this._currentWalkStartPoint);
      this.dispatchEvent(new SceneCharacterEvent(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, true));
      _loc2_ = Point.distance(this._currentWalkStartPoint, this.playerPoint);
      this._tween.start(_loc2_ / this._moveSpeed, "x", this._currentWalkStartPoint.x, "y", this._currentWalkStartPoint.y);
      this._walkPath.shift();
    }
    else {
      this.dispatchEvent(new SceneCharacterEvent(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, false));
    }
  }

  fixPlayerPath(): void {
    var _loc3_: any[] = null;
    if (this._playerVO.currentWalkStartPoint == null) {
      return;
    }
    var _loc1_: number = -1;
    var _loc2_: number = 0;
    while (_loc2_ < this._walkPath.length) {
      if (this._walkPath[_loc2_].x == this._playerVO.currentWalkStartPoint.x && this._walkPath[_loc2_].y == this._playerVO.currentWalkStartPoint.y) {
        _loc1_ = _loc2_;
        break;
      }
      _loc2_++;
    }
    if (_loc1_ > 0) {
      _loc3_ = this._walkPath.slice(0, _loc1_);
      this._playerVO.walkPath = _loc3_.concat(this._playerVO.walkPath);
    }
  }

  get currentWalkStartPoint(): Point {
    return this._currentWalkStartPoint;
  }

  playChangeStateMovie(): void {
    this.character.visible = false;
    this._spName.visible = false;
    this._face.visible = false;
    if (this._chatBallView && this._chatBallView.parent) {
      this._chatBallView.parent.removeChild(this._chatBallView);
    }
  }

  refreshCharacterState(): void {
    if ((this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) && this._tween.isPlaying) {
      this.sceneCharacterActionType = "naturalWalkBack";
    }
    else if ((this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) && this._tween.isPlaying) {
      this.sceneCharacterActionType = "naturalWalkFront";
    }
    this.moveSpeed = this._playerVO.playerMoveSpeed;
  }

  __getChat(param1: ChatEvent): void {
    if (!this._isChatBall || !param1.data) {
      return;
    }
    var _loc2_: ChatData = (param1.data as ChatData).clone();
    if (!_loc2_) {
      return;
    }
    _loc2_.msg = Helpers.deCodeString(_loc2_.msg);
    if (_loc2_.channel == ChatInputView.PRIVATE || _loc2_.channel == ChatInputView.CONSORTIA) {
      return;
    }
    if (_loc2_ && this._playerVO.playerInfo && _loc2_.senderID == this._playerVO.playerInfo.ID) {
      this._chatBallView.setText(_loc2_.msg, this._playerVO.playerInfo.paopaoType);
      if (!this._chatBallView.parent) {
        this.addChildAt(this._chatBallView, this.getChildIndex(this.character) + 1);
      }
    }
  }

  __getFace(param1: ChatEvent): void {
    var _loc2_: any = param1.data;
    if (_loc2_["playerid"] == this._playerVO.playerInfo.ID) {
      this._face.setFace(_loc2_["faceid"]);
    }
  }

  get playerVO(): PlayerVO {
    return this._playerVO;
  }

  set playerVO(param1: PlayerVO) {
    this._playerVO = param1;
  }

  get isShowName(): boolean {
    return this._isShowName;
  }

  set isShowName(param1: boolean) {
    this._isShowName = param1;
    if (!this._spName) {
      return;
    }
    this._spName.visible = this._isShowName;
  }

  get isChatBall(): boolean {
    return this._isChatBall;
  }

  set isChatBall(param1: boolean) {
    if (this._isChatBall == param1 || !this._chatBallView) {
      return;
    }
    this._isChatBall = param1;
    if (this._isChatBall) {
      this.addChildAt(this._chatBallView, this.getChildIndex(this.character) + 1);
    }
    else if (this._chatBallView && this._chatBallView.parent) {
      this._chatBallView.parent.removeChild(this._chatBallView);
    }
  }

  get isShowPlayer(): boolean {
    return this._isShowPlayer;
  }

  set isShowPlayer(param1: boolean) {
    if (this._isShowPlayer == param1 || !this._isShowPlayer) {
      return;
    }
    this._isShowPlayer = param1;
    this.visible = this._isShowPlayer;
  }

  get sceneScene(): SceneScene {
    return this._sceneScene;
  }

  set sceneScene(param1: SceneScene) {
    this._sceneScene = param1;
  }

  get ID(): number {
    return int(this._playerVO.playerInfo.ID);
  }

  get isReadyFight(): boolean {
    return this._isReadyFight;
  }

  set isReadyFight(param1: boolean) {
    this._isReadyFight = param1;
  }

  getCanAction(): boolean {
    return !this._tombstone.visible;
  }

  dispose(): void {
    this.removeEventListener(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, $m(this, "characterDirectionChange"));
    ChatManager.Instance.model.removeEventListener(ChatEvent.ADD_CHAT, $m(this, "__getChat"));
    ChatManager.Instance.removeEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    if (this._playerVO) {
      this._playerVO.removeEventListener(WorldBossScenePlayerEvent.PLAYER_POS_CHANGE, $m(this, "__onplayerPosChangeImp"));
    }
    this._sceneScene = null;
    if (this._lblName && this._lblName.parent) {
      this._lblName.parent.removeChild(this._lblName);
    }
    this._lblName = null;
    ObjectUtils.disposeObject(this._vipName);
    this._vipName = null;
    if (this._chatBallView) {
      this._chatBallView.clear();
      if (this._chatBallView.parent) {
        this._chatBallView.parent.removeChild(this._chatBallView);
      }
      this._chatBallView.dispose();
    }
    this._chatBallView = null;
    if (this._face) {
      this._face.clearFace();
      if (this._face.parent) {
        this._face.parent.removeChild(this._face);
      }
      this._face.dispose();
    }
    this._face = null;
    if (this._vipIcon) {
      this._vipIcon.dispose();
    }
    this._vipIcon = null;
    if (this._playerVO) {
      this._playerVO.dispose();
    }
    this._playerVO = null;
    if (this._spName && this._spName.parent) {
      this._spName.parent.removeChild(this._spName);
    }
    this._spName = null;
    if (this._fightIcon && this._fightIcon.parent) {
      this._fightIcon.parent.removeChild(this._fightIcon);
    }
    this._fightIcon = null;
    if (this._tombstone && this._tombstone.parent) {
      this._tombstone.parent.removeChild(this._tombstone);
    }
    this._tombstone = null;
    super.dispose();
  }

}
$class(WorldRoomPlayer, "worldboss.player.WorldRoomPlayer", {
  fields(this: WorldRoomPlayer) {
    this._playerVO ??= null;
    this._sceneScene ??= null;
    this._spName ??= null;
    this._lblName ??= null;
    this._vipName ??= null;
    this._isShowName = true;
    this._isChatBall = true;
    this._isShowPlayer = true;
    this._chatBallView ??= null;
    this._face ??= null;
    this._vipIcon ??= null;
    this._fightIcon ??= null;
    this._tombstone ??= null;
    this._isReadyFight ??= false;
    this._currentWalkStartPoint ??= null;
    this._currentWalkStartPoint = this._playerVO.playerPos;
  },
  describe: "a:setSceneCharacterDirectionDefault:ddt.view.sceneCharacter::SceneCharacterDirection:writeonly;a:currentWalkStartPoint:flash.geom::Point:readonly;a:playerVO:worldboss.player::PlayerVO:readwrite;a:isShowName:Boolean:readwrite;a:isChatBall:Boolean:readwrite;a:isShowPlayer:Boolean:readwrite;a:sceneScene:ddt.view.scenePathSearcher::SceneScene:readwrite;a:ID:int:readonly;a:isReadyFight:Boolean:readwrite",
});
