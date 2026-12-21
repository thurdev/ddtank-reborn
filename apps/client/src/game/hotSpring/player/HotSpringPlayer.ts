// Gerado de `hotSpring/player/HotSpringPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $pre, int } from "@ddt/flash/as3";
import { HotSpringPlayerBase } from "./HotSpringPlayerBase";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ChatBallPlayer } from "../../ddt/view/chat/chatBall/ChatBallPlayer";
import { FaceContainer } from "../../ddt/view/FaceContainer";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { VipController } from "../../vip/VipController";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SceneCharacterEvent } from "../../ddt/events/SceneCharacterEvent";
import { HotSpringRoomPlayerEvent } from "../event/HotSpringRoomPlayerEvent";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ChatEvent } from "../../ddt/view/chat/ChatEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SceneCharacterDirection } from "../../ddt/view/sceneCharacter/SceneCharacterDirection";
import { HotSpringRoomView } from "../view/HotSpringRoomView";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ChatData } from "../../ddt/view/chat/ChatData";
import { Helpers } from "../../ddt/utils/Helpers";
import { ChatInputView } from "../../ddt/view/chat/ChatInputView";
import type { PlayerVO } from "../vo/PlayerVO";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SceneScene } from "../../ddt/view/scenePathSearcher/SceneScene";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";

export class HotSpringPlayer extends HotSpringPlayerBase {
  declare _playerVO: PlayerVO;
  declare _wavePlayerAsset: ScaleFrameImage;
  declare _inWaterShowAsset: ScaleFrameImage;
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
  declare _currentWalkStartPoint: Point;

  constructor(param1: PlayerVO, param2: Function = null) {
    var $pre__playerVO: PlayerVO = null;
    $pre__playerVO = param1;
    super(...$pre(new.target, { "_playerVO": $pre__playerVO }, [$pre__playerVO.playerInfo, param2]) as [any, any]);
    this.initialize$HotSpringPlayer();
    this.setEvent$HotSpringPlayer();
  }

  initialize$HotSpringPlayer(): void {
    this.moveSpeed = this._playerVO.playerMoveSpeed;
    this.initPlayerName();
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
    this._face = new FaceContainer(true);
    this._face.x = (this.playerWitdh - this._face.width) / 2 - this.playerWitdh / 2;
    this._face.y = -90;
    this.addChild(this._face);
  }

  initPlayerName(): void {
    var _loc1_: number = 0;
    if (!this.playerVO.playerInfo) {
      return;
    }
    if (this._isShowName) {
      if (!this._lblName) {
        this._lblName = ComponentFactory.Instance.creat("asset.hotSpring.room.playerNickName");
      }
      this._lblName.mouseEnabled = false;
      this._lblName.text = this.playerVO && this.playerVO.playerInfo && this.playerVO.playerInfo.NickName ? this.playerVO.playerInfo.NickName : "";
      if (this._spName && this._spName.parent) {
        this.removeChild(this._spName);
      }
      this._spName = null;
      this._spName = new Sprite();
      if (this.playerVO.playerInfo.IsVIP) {
        if (!this._vipName) {
          this._vipName = VipController.instance.getVipNameTxt(-1, this.playerVO.playerInfo.typeVIP);
        }
        this._vipName.textSize = 16;
        this._vipName.x = this._lblName.x;
        this._vipName.y = this._lblName.y;
        this._vipName.text = this._lblName.text;
        this._spName.addChild(this._vipName);
        this._lblName.visible = false;
        this._vipName.visible = true;
      }
      else {
        this._spName.addChild(this._lblName);
        this._lblName.visible = true;
        if (this._vipName) {
          this._vipName.visible = false;
        }
        if (this._vipIcon) {
          this._vipIcon.visible = false;
        }
      }
      if (this.playerVO.playerInfo.IsVIP && !this._vipIcon) {
        this._vipIcon = ComponentFactory.Instance.creatCustomObject("asset.hotSpring.VipIcon");
        if (this.playerVO.playerInfo.typeVIP >= 2) {
          this._vipIcon.y -= 5;
        }
        this._vipIcon.setInfo(this.playerVO.playerInfo, false);
      }
      if (this.playerVO.playerInfo.IsVIP && this._vipIcon) {
        this._vipIcon.visible = true;
        this._spName.addChild(this._vipIcon);
        if (this._vipName) {
          this._vipName.x = this._vipIcon.x + this._vipIcon.width;
        }
      }
      this._spName.x = (this.playerWitdh - this._spName.width) / 2 - this.playerWitdh / 2;
      this._spName.y = -this.playerHeight + 10;
      this._spName.graphics.beginFill(0, 0.5);
      _loc1_ = this.playerVO.playerInfo.IsVIP && this._vipIcon ? int(int(this._lblName.textWidth + this._vipIcon.width)) : int(int(this._lblName.textWidth + 8));
      if (this.playerVO.playerInfo.IsVIP) {
        _loc1_ = !!Boolean(this._vipIcon) ? int(int(this._vipName.width + this._vipIcon.width + 8)) : int(int(this._vipName.width + 8));
        this._spName.x = (this.playerWitdh - (this._vipIcon.width + this._vipName.width)) / 2 - this.playerWitdh / 2;
      }
      this._spName.graphics.drawRoundRect(-4, 0, _loc1_, 22, 5, 5);
      this._spName.graphics.endFill();
      this.addChild(this._spName);
    }
    else {
      if (this._spName) {
        ObjectUtils.disposeObject(this._spName);
      }
      this._spName = null;
      if (this._vipName) {
        ObjectUtils.disposeObject(this._vipName);
      }
      this._vipName = null;
      if (this._lblName) {
        ObjectUtils.disposeObject(this._lblName);
      }
      this._lblName = null;
      if (this._vipIcon) {
        ObjectUtils.disposeObject(this._vipIcon);
      }
      this._vipIcon = null;
    }
  }

  setEvent$HotSpringPlayer(): void {
    this.addEventListener(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, $m(this, "characterDirectionChange"));
    this._playerVO.addEventListener(HotSpringRoomPlayerEvent.PLAYER_POS_CHANGE, $m(this, "__onplayerPosChangeImp"));
    ChatManager.Instance.model.addEventListener(ChatEvent.ADD_CHAT, $m(this, "__getChat"));
    ChatManager.Instance.addEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    this._playerVO.playerInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeHandler"));
  }

  __changeHandler(param1: PlayerPropertyEvent): void {
    if (!this._playerVO) {
      return;
    }
    this.initPlayerName();
  }

  __onplayerPosChangeImp(param1: HotSpringRoomPlayerEvent): void {
    this.playerPoint = this._playerVO.playerPos;
  }

  characterDirectionChange(param1: SceneCharacterEvent): void {
    this._playerVO.scenePlayerDirection = this.sceneCharacterDirection;
    if (Boolean(param1.data)) {
      if (this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) {
        if (this.sceneCharacterStateType == "natural") {
          this.sceneCharacterActionType = "naturalWalkBack";
        }
        else {
          this.sceneCharacterActionType = "waterBack";
        }
      }
      else if (this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) {
        if (this.sceneCharacterStateType == "natural") {
          this.sceneCharacterActionType = "naturalWalkFront";
        }
        else {
          this.sceneCharacterActionType = "waterFront";
        }
      }
    }
    else if (this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) {
      if (this.sceneCharacterStateType == "natural") {
        this.sceneCharacterActionType = "naturalStandBack";
      }
      else {
        this.sceneCharacterActionType = "waterStandBack";
      }
    }
    else if (this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) {
      if (this.sceneCharacterStateType == "natural") {
        this.sceneCharacterActionType = "naturalStandFront";
      }
      else {
        this.sceneCharacterActionType = "waterFrontEyes";
      }
    }
  }

  set setSceneCharacterDirectionDefault(param1: SceneCharacterDirection) {
    if (param1 == SceneCharacterDirection.LT || param1 == SceneCharacterDirection.RT) {
      if (this.sceneCharacterStateType == "natural") {
        this.sceneCharacterActionType = "naturalStandBack";
      }
      else {
        this.sceneCharacterActionType = "waterStandBack";
      }
    }
    else if (param1 == SceneCharacterDirection.LB || param1 == SceneCharacterDirection.RB) {
      if (this.sceneCharacterStateType == "natural") {
        this.sceneCharacterActionType = "naturalStandFront";
      }
      else {
        this.sceneCharacterActionType = "waterFrontEyes";
      }
    }
  }

  updatePlayer(): void {
    this.areaTest();
    this.characterMirror();
    this.setPlayer();
    this.playerWalkPath();
    this.update();
  }

  characterMirror(): void {
    if (this.character) {
      this.character.scaleX = !!this.sceneCharacterDirection.isMirror ? Number(Number(-1)) : Number(Number(1));
      this.character.x = !!this.sceneCharacterDirection.isMirror ? Number(Number(this.playerWitdh / 2)) : Number(Number(-this.playerWitdh / 2));
      this.character.y = this._playerVO.currentlyArea == 1 ? Number(Number(-this.playerHeight + 12)) : Number(Number(-this.playerHeight + 63));
    }
  }

  playerWalkPath(): void {
    if (this._walkPath != null && this._walkPath.length > 0 && this._playerVO.walkPath.length > 0 && this._walkPath != this._playerVO.walkPath) {
      this.fixPlayerPath();
    }
    if (this._playerVO && this._playerVO.walkPath && this._playerVO.walkPath.length <= 0 && !this._tween.isPlaying) {
      return;
    }
    if (this._playerVO) {
      this.playerWalk(this._playerVO.walkPath);
    }
  }

  playerWalk(param1: any[]): void {
    var _loc2_: number = NaN;
    if (this._walkPath != null && this._tween.isPlaying && this._walkPath == this._playerVO.walkPath) {
      return;
    }
    this._walkPath = this._playerVO.walkPath;
    if (this._walkPath.length > 0) {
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

  setPlayer(): void {
    if (this._playerVO) {
      if (this._playerVO.currentlyArea == 2) {
        if (!this._wavePlayerAsset) {
          this._wavePlayerAsset = ComponentFactory.Instance.creat("hotSpring.room.wavePlayerAsset");
          this._wavePlayerAsset.setFrame(this._wavePlayerAsset.getFrame + 1);
          this._wavePlayerAsset.y = -this.playerHeight + 103;
        }
        if (!this._wavePlayerAsset.parent) {
          this.addChild(this._wavePlayerAsset);
        }
        if (this._wavePlayerAsset.getFrame >= this._wavePlayerAsset.totalFrames) {
          this._wavePlayerAsset.setFrame(1);
        }
        this._wavePlayerAsset.setFrame(this._wavePlayerAsset.getFrame + 1);
        if (this.sceneCharacterDirection.isMirror) {
          this._wavePlayerAsset.scaleX = !!this._playerVO.playerInfo.Sex ? Number(Number(-1.1)) : Number(Number(-1));
          if (this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) {
            this._wavePlayerAsset.x = !!this._playerVO.playerInfo.Sex ? Number(Number(this.playerWitdh / 2 + 4)) : Number(Number(this.playerWitdh / 2 - 2));
          }
          else {
            this._wavePlayerAsset.x = !!this._playerVO.playerInfo.Sex ? Number(Number(this.playerWitdh / 2 + 4)) : Number(Number(this.playerWitdh / 2));
          }
        }
        else {
          this._wavePlayerAsset.scaleX = !!this._playerVO.playerInfo.Sex ? Number(Number(1.1)) : Number(Number(1));
          if (this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) {
            this._wavePlayerAsset.x = !!this._playerVO.playerInfo.Sex ? Number(Number(-this.playerWitdh / 2 - 4)) : Number(Number(-this.playerWitdh / 2 + 2));
          }
          else {
            this._wavePlayerAsset.x = !!this._playerVO.playerInfo.Sex ? Number(Number(-this.playerWitdh / 2 - 4)) : Number(Number(-this.playerWitdh / 2));
          }
        }
        if (this._inWaterShowAsset) {
          this._inWaterShowAsset.y = -this.playerHeight + 63;
        }
        if (this._spName) {
          this._spName.y = -this.playerHeight + 63;
        }
        if (this._face) {
          this._face.y = -38;
        }
        if (this._chatBallView) {
          this._chatBallView.y = -this.playerHeight + 90;
        }
        this.addChildAt(this._chatBallView, this.numChildren);
      }
      else {
        if (this._wavePlayerAsset) {
          if (this._wavePlayerAsset.parent) {
            this._wavePlayerAsset.parent.removeChild(this._wavePlayerAsset);
          }
          this._wavePlayerAsset.setFrame(1);
        }
        if (this._inWaterShowAsset) {
          this._inWaterShowAsset.y = -this.playerHeight;
        }
        if (this._spName) {
          this._spName.y = -this.playerHeight + 10;
        }
        if (this._face) {
          this._face.y = -90;
        }
        if (this._chatBallView) {
          this._chatBallView.y = -this.playerHeight + 40;
        }
        this.addChildAt(this._chatBallView, this.numChildren);
      }
    }
  }

  areaTest(): void {
    if (!HotSpringRoomView || !this._playerVO) {
      return;
    }
    var _loc1_: number = HotSpringRoomView.getCurrentAreaType(this.x, this.y);
    if (_loc1_ != this._playerVO.currentlyArea) {
      this.playChangeStateMovie();
    }
    else {
      this.checkHidePlayerStageChangeMovie();
    }
    this._playerVO.currentlyArea = _loc1_;
    this.refreshCharacterState();
  }

  playChangeStateMovie(): void {
    if (this._inWaterShowAsset) {
      ObjectUtils.disposeObject(this._inWaterShowAsset);
      this._inWaterShowAsset = null;
    }
    this.character.visible = false;
    if (this._spName) {
      this._spName.visible = false;
    }
    this._face.visible = false;
    if (this._chatBallView && this._chatBallView.parent) {
      this._chatBallView.parent.removeChild(this._chatBallView);
    }
    this._inWaterShowAsset = ComponentFactory.Instance.creat("hotSpring.room.inWaterAsset");
    this._inWaterShowAsset.x = -(this.playerWitdh / 2);
    this._inWaterShowAsset.y = -this.playerHeight;
    this.addChild(this._inWaterShowAsset);
  }

  checkHidePlayerStageChangeMovie(): void {
    if (this._inWaterShowAsset) {
      this._inWaterShowAsset.setFrame(this._inWaterShowAsset.getFrame + 1);
      if (this._inWaterShowAsset.getFrame >= this._inWaterShowAsset.totalFrames) {
        this.showPlayer();
        ObjectUtils.disposeObject(this._inWaterShowAsset);
        this._inWaterShowAsset = null;
      }
    }
  }

  refreshCharacterState(): void {
    if (this._playerVO.currentlyArea == 1) {
      this.sceneCharacterStateType = "natural";
      if ((this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) && this._tween.isPlaying) {
        this.sceneCharacterActionType = "naturalWalkBack";
      }
      else if ((this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) && this._tween.isPlaying) {
        this.sceneCharacterActionType = "naturalWalkFront";
      }
    }
    else {
      this.sceneCharacterStateType = "water";
      if ((this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) && this._tween.isPlaying) {
        this.sceneCharacterActionType = "waterBack";
      }
      else if ((this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) && this._tween.isPlaying) {
        this.sceneCharacterActionType = "waterFront";
      }
    }
    this.moveSpeed = this._playerVO.playerMoveSpeed;
  }

  showPlayer(): void {
    if (this._playerVO.playerInfo.ID == PlayerManager.Instance.Self.ID) {
      this.character.visible = true;
    }
    else {
      this.character.visible = this._isShowPlayer;
    }
    this.initPlayerName();
    this._face.visible = true;
    if (this._isChatBall) {
      this.addChildAt(this._chatBallView, 0);
    }
    else if (this._chatBallView && this._chatBallView.parent) {
      this._chatBallView.parent.removeChild(this._chatBallView);
    }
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
    this.initPlayerName();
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
      this.addChildAt(this._chatBallView, 0);
    }
    else if (this._chatBallView && this._chatBallView.parent) {
      this._chatBallView.parent.removeChild(this._chatBallView);
    }
  }

  get isShowPlayer(): boolean {
    return this._isShowPlayer;
  }

  set isShowPlayer(param1: boolean) {
    this._isShowPlayer = param1;
    this.visible = this._isShowPlayer;
  }

  get sceneScene(): SceneScene {
    return this._sceneScene;
  }

  set sceneScene(param1: SceneScene) {
    this._sceneScene = param1;
  }

  dispose(): void {
    this.removeEventListener(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, $m(this, "characterDirectionChange"));
    ChatManager.Instance.model.removeEventListener(ChatEvent.ADD_CHAT, $m(this, "__getChat"));
    ChatManager.Instance.removeEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    if (this._playerVO) {
      this._playerVO.removeEventListener(HotSpringRoomPlayerEvent.PLAYER_POS_CHANGE, $m(this, "__onplayerPosChangeImp"));
    }
    if (this._playerVO && this._playerVO.playerInfo) {
      this._playerVO.playerInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeHandler"));
    }
    this._sceneScene = null;
    ObjectUtils.disposeObject(this._inWaterShowAsset);
    this._inWaterShowAsset = null;
    ObjectUtils.disposeObject(this._wavePlayerAsset);
    this._wavePlayerAsset = null;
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
    ObjectUtils.disposeObject(this._lblName);
    this._lblName = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    if (this._spName && this._spName.parent) {
      this._spName.parent.removeChild(this._spName);
    }
    this._spName = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(HotSpringPlayer, "hotSpring.player.HotSpringPlayer", {
  fields(this: HotSpringPlayer) {
    this._playerVO ??= null;
    this._wavePlayerAsset ??= null;
    this._inWaterShowAsset ??= null;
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
    this._currentWalkStartPoint ??= null;
    this._currentWalkStartPoint = this._playerVO.playerPos;
  },
  describe: "a:setSceneCharacterDirectionDefault:ddt.view.sceneCharacter::SceneCharacterDirection:writeonly;a:currentWalkStartPoint:flash.geom::Point:readonly;a:playerVO:hotSpring.vo::PlayerVO:readwrite;a:isShowName:Boolean:readwrite;a:isChatBall:Boolean:readwrite;a:isShowPlayer:Boolean:readwrite;a:sceneScene:ddt.view.scenePathSearcher::SceneScene:readwrite",
});
