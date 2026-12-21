// Gerado de `farm/player/FarmPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre, int } from "@ddt/flash/as3";
import { FarmPlayerBase } from "./FarmPlayerBase";
import { Point } from "@ddt/flash/geom/Point";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ChatBallPlayer } from "../../ddt/view/chat/chatBall/ChatBallPlayer";
import { Timer } from "@ddt/flash/utils/Timer";
import { GiftPacksTips } from "./vo/GiftPacksTips";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { VipController } from "../../vip/VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SceneCharacterEvent } from "../../ddt/events/SceneCharacterEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { SceneCharacterDirection } from "../../ddt/view/sceneCharacter/SceneCharacterDirection";
import type { PlayerVO } from "./vo/PlayerVO";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { SceneScene } from "../../ddt/view/scenePathSearcher/SceneScene";

export class FarmPlayer extends FarmPlayerBase {
  declare _playerVO: PlayerVO;
  declare _currentWalkStartPoint: Point;
  declare _isShowName: boolean;
  declare _isChatBall: boolean;
  declare _spName: Sprite;
  declare _lblName: FilterFrameText;
  declare _vipName: GradientText;
  declare _vipIcon: VipLevelIcon;
  declare _sceneScene: SceneScene;
  declare _chatBallView: ChatBallPlayer;
  declare _chatTimer: Timer;
  declare _giftPacks: GiftPacksTips;
  declare _clickFlag: boolean;

  constructor(param1: PlayerVO, param2: Function = null) {
    var $pre__playerVO: PlayerVO = null;
    $pre__playerVO = param1;
    super(...$pre(new.target, { "_playerVO": $pre__playerVO }, [param1.playerInfo, param2]) as [any, any]);
    this.initialize$FarmPlayer();
  }

  initialize$FarmPlayer(): void {
    var _loc1_: number = 0;
    this.moveSpeed = this._playerVO.playerMoveSpeed;
    if (this._isShowName) {
      if (!this._lblName) {
        this._lblName = ComponentFactory.Instance.creat("farm.playerInfo.lblName");
      }
      this._lblName.mouseEnabled = false;
      this._lblName.text = this.playerVO && this.playerVO.playerInfo && this.playerVO.playerInfo.NickName ? this.playerVO.playerInfo.NickName : "";
      this._lblName.textColor = 6029065;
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
        this._vipIcon = ComponentFactory.Instance.creatCustomObject("asset.farm.VipIcon");
        if (this.playerVO.playerInfo.typeVIP >= 2) {
          this._vipIcon.y -= 5;
        }
        this._vipIcon.setInfo(this.playerVO.playerInfo, false);
      }
      if (this._vipIcon) {
        this._spName.addChild(this._vipIcon);
        this._lblName.x = this._vipIcon.x + this._vipIcon.width;
        if (this._vipName) {
          this._vipName.x = this._lblName.x;
        }
      }
      this._spName.x = (this.playerWitdh - this._spName.width) / 2 - this.playerWitdh / 2;
      this._spName.y = -this.playerHeight;
      this._spName.graphics.beginFill(0, 0.5);
      _loc1_ = !!Boolean(this._vipIcon) ? int(int(this._lblName.textWidth + this._vipIcon.width)) : int(int(this._lblName.textWidth + 8));
      if (this.playerVO.playerInfo.IsVIP) {
        _loc1_ = !!Boolean(this._vipIcon) ? int(int(this._vipName.width + this._vipIcon.width + 8)) : int(int(this._vipName.width + 8));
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
    this.initEvent();
  }

  set isChatBall(param1: boolean) {
    if (param1) {
      this._isChatBall = param1;
      if (!this._chatTimer) {
        this._chatTimer = new Timer(8000);
      }
      this.__onTimerHandle(null);
      this._chatTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onTimerHandle"));
      this._chatTimer.start();
      this.addGiftPacks();
    }
    else {
      this.deleteChatTimer();
    }
  }

  deleteChatTimer(): void {
    if (this._chatTimer) {
      this._chatTimer.stop();
      this._chatTimer.reset();
      this._chatTimer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimerHandle"));
      this._chatTimer = null;
    }
  }

  get isChatBall(): boolean {
    return this._isChatBall;
  }

  addGiftPacks(): void {
    this.deleteGiftPacks();
    this._giftPacks = new GiftPacksTips();
    PositionUtils.setPos(this._giftPacks, "farm.player.getPacks");
    LayerManager.Instance.addToLayer(this._giftPacks, LayerManager.GAME_DYNAMIC_LAYER);
    this._giftPacks.visible = false;
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
  }

  __onTimerHandle(param1: TimerEvent): void {
    this.deleteChatBallView();
    this._chatBallView = new ChatBallPlayer();
    this._chatBallView.x = (this.playerWitdh - this._chatBallView.width) / 2 - this.playerWitdh / 2;
    this._chatBallView.y = -this.playerHeight + 40;
    this.addChildAt(this._chatBallView, this.getChildIndex(this.character) + 1);
    this._chatBallView.setText(LanguageMgr.GetTranslation("ddt.farms.playerSpeakInfo"), this._playerVO.playerInfo.paopaoType);
  }

  initEvent(): void {
    this.addEventListener(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, $m(this, "characterDirectionChange"));
  }

  __onClick(param1: MouseEvent): void {
    if (this._giftPacks) {
      SoundManager.instance.play("008");
      param1.stopImmediatePropagation();
      this._giftPacks.visible = true;
      this._giftPacks.addEventListener(MouseEvent.CLICK, $m(this, "__onGiftPacksClick"));
      this.stage.addEventListener(MouseEvent.CLICK, $m(this, "__clearGiftPacks"));
    }
  }

  __clearGiftPacks(param1: MouseEvent): void {
    this._giftPacks.visible = false;
  }

  __onGiftPacksClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._giftPacks.removeEventListener(MouseEvent.CLICK, $m(this, "__onGiftPacksClick"));
    this._giftPacks.visible = false;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.farms.playerGiftPacksText"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      SocketManager.Instance.out.giftPacks(this._playerVO.playerInfo.ID);
    }
  }

  characterDirectionChange(param1: SceneCharacterEvent): void {
    SoundManager.instance.play("008");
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
    else if (this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) {
      if (this.sceneCharacterStateType == "natural") {
        this.sceneCharacterActionType = "naturalStandBack";
      }
    }
    else if (this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) {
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

  refreshCharacterState(): void {
    if ((this.sceneCharacterDirection == SceneCharacterDirection.LT || this.sceneCharacterDirection == SceneCharacterDirection.RT) && this._tween.isPlaying) {
      this.sceneCharacterActionType = "naturalWalkBack";
    }
    else if ((this.sceneCharacterDirection == SceneCharacterDirection.LB || this.sceneCharacterDirection == SceneCharacterDirection.RB) && this._tween.isPlaying) {
      this.sceneCharacterActionType = "naturalWalkFront";
    }
    this.moveSpeed = this._playerVO.playerMoveSpeed;
  }

  characterMirror(): void {
    if (!this.isDefaultCharacter) {
      this.character.scaleX = !!this.sceneCharacterDirection.isMirror ? Number(Number(-1)) : Number(Number(1));
      this.character.x = !!this.sceneCharacterDirection.isMirror ? Number(Number(this.playerWitdh / 2)) : Number(Number(-this.playerWitdh / 2));
    }
    else {
      this.character.scaleX = 1;
      this.character.x = -this.playerWitdh / 2;
    }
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

  deleteChatBallView(): void {
    if (this._chatBallView) {
      this._chatBallView.clear();
      if (this._chatBallView.parent) {
        this._chatBallView.parent.removeChild(this._chatBallView);
      }
      this._chatBallView.dispose();
    }
    this._chatBallView = null;
  }

  deleteGiftPacks(): void {
    if (this._giftPacks) {
      if (this._giftPacks.parent) {
        this._giftPacks.parent.removeChild(this._giftPacks);
      }
      this._giftPacks.dispose();
    }
    this._giftPacks = null;
  }

  removeEvent$FarmPlayer(): void {
    this.removeEventListener(SceneCharacterEvent.CHARACTER_DIRECTION_CHANGE, $m(this, "characterDirectionChange"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    if (this._giftPacks) {
      this._giftPacks.removeEventListener(MouseEvent.CLICK, $m(this, "__onGiftPacksClick"));
    }
    this.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__clearGiftPacks"));
  }

  get currentWalkStartPoint(): Point {
    return this._currentWalkStartPoint;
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

  get playerVO(): PlayerVO {
    return this._playerVO;
  }

  set playerVO(param1: PlayerVO) {
    this._playerVO = param1;
  }

  get sceneScene(): SceneScene {
    return this._sceneScene;
  }

  set sceneScene(param1: SceneScene) {
    this._sceneScene = param1;
  }

  dispose(): void {
    this.removeEvent$FarmPlayer();
    this.isChatBall = false;
    if (this._playerVO) {
      this._playerVO = null;
    }
    if (this._currentWalkStartPoint) {
      this._currentWalkStartPoint = null;
    }
    if (this._spName) {
      ObjectUtils.disposeObject(this._spName);
      this._spName = null;
    }
    if (this._lblName) {
      this._lblName.dispose();
      this._lblName = null;
    }
    if (this._vipName) {
      this._vipName.dispose();
      this._vipName = null;
    }
    if (this._vipIcon) {
      this._vipIcon.dispose();
      this._vipIcon = null;
    }
    if (this._sceneScene) {
      this._sceneScene.dispose();
      this._sceneScene = null;
    }
    this.deleteChatBallView();
    this.deleteGiftPacks();
    this.deleteChatTimer();
    super.dispose();
  }

  get giftPacks(): GiftPacksTips {
    return this._giftPacks;
  }

}
$class(FarmPlayer, "farm.player.FarmPlayer", {
  fields(this: FarmPlayer) {
    this._playerVO ??= null;
    this._currentWalkStartPoint ??= null;
    this._isShowName = true;
    this._isChatBall = false;
    this._spName ??= null;
    this._lblName ??= null;
    this._vipName ??= null;
    this._vipIcon ??= null;
    this._sceneScene ??= null;
    this._chatBallView ??= null;
    this._chatTimer ??= null;
    this._giftPacks ??= null;
    this._clickFlag ??= false;
    this._currentWalkStartPoint = this._playerVO.playerPos;
  },
  describe: "a:isChatBall:Boolean:readwrite;a:setSceneCharacterDirectionDefault:ddt.view.sceneCharacter::SceneCharacterDirection:writeonly;a:currentWalkStartPoint:flash.geom::Point:readonly;a:isShowName:Boolean:readwrite;a:playerVO:farm.player.vo::PlayerVO:readwrite;a:sceneScene:ddt.view.scenePathSearcher::SceneScene:readwrite;a:giftPacks:farm.player.vo::GiftPacksTips:readonly",
});
