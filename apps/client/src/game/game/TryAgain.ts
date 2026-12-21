// Gerado de `game/TryAgain.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $keys, $m, $pre, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Shape } from "@ddt/flash/display/Shape";
import { GameEvent } from "../ddt/events/GameEvent";
import { RoomManager } from "../room/RoomManager";
import { GameManager } from "./GameManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { RoomInfo } from "../room/model/RoomInfo";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { SoundManager } from "../ddt/manager/SoundManager";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { BaseButton } from "../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { MissionAgainInfo } from "./model/MissionAgainInfo";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class TryAgain extends Sprite {
  declare _back: DisplayObject;
  declare _tryagain: BaseButton;
  declare _giveup: BaseButton;
  declare _titleField: FilterFrameText;
  declare _valueField: FilterFrameText;
  declare _valueBack: DisplayObject;
  declare _timer: Timer;
  declare _numDic: Dictionary;
  declare _markshape: Shape;
  declare _container: Sprite;
  declare _info: MissionAgainInfo;
  declare _buffNote: DisplayObject;
  declare _isShowNum: boolean;

  constructor(param1: MissionAgainInfo, param2: boolean = true) {
    var $pre__info: MissionAgainInfo = null;
    $pre__info = param1;
    var $pre__isShowNum: boolean = false;
    $pre__isShowNum = param2;
    super(...$pre(new.target, { "_info": $pre__info, "_isShowNum": $pre__isShowNum }, []) as []);
    $init(this);
    this._timer = new Timer(1000, 10);
    if (this._isShowNum) {
      this.creatNums();
    }
    this.configUI();
    this.addEvent();
  }

  tryagain(param1: boolean = true): void {
    this.dispatchEvent(new GameEvent(GameEvent.TRYAGAIN, param1));
  }

  show(): void {
    if (!RoomManager.Instance.current) {
      return;
    }
    if (RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      switch (GameManager.Instance.TryAgain) {
        case GameManager.MissionAgain:
          this.tryagain(false);
          break;
        case GameManager.MissionGiveup:
          this.__giveup(null);
          break;
        case GameManager.MissionTimeout:
          this.timeOut();
      }
    }
    else {
      this._timer.start();
    }
  }

  configUI(): void {
    this.drawBlack();
    this._container = new Sprite();
    this.addChild(this._container);
    this._back = ComponentFactory.Instance.creatBitmap("asset.game.tryagain.back");
    this._container.addChild(this._back);
    this._tryagain = ComponentFactory.Instance.creatComponentByStylename("GameTryAgain");
    if (RoomManager.Instance.current) {
      this._tryagain.enable = RoomManager.Instance.current.selfRoomPlayer.isHost;
    }
    this._container.addChild(this._tryagain);
    this._giveup = ComponentFactory.Instance.creatComponentByStylename("GameGiveUp");
    if (RoomManager.Instance.current) {
      this._giveup.enable = RoomManager.Instance.current.selfRoomPlayer.isHost;
    }
    this._container.addChild(this._giveup);
    this._titleField = ComponentFactory.Instance.creatComponentByStylename("GameTryAgainTitle");
    this._container.addChild(this._titleField);
    this._titleField.htmlText = LanguageMgr.GetTranslation("tnak.game.tryagain.title", this._info.host);
    if (RoomManager.Instance.current && RoomManager.Instance.current.type == RoomInfo.LANBYRINTH_ROOM) {
      this._titleField.htmlText = LanguageMgr.GetTranslation("tnak.game.tryagain.titleII", this._info.host);
    }
    this._valueBack = ComponentFactory.Instance.creatBitmap("asset.game.tryagain.text");
    this._container.addChild(this._valueBack);
    this._valueField = ComponentFactory.Instance.creatComponentByStylename("GameTryAgainValue");
    this._container.addChild(this._valueField);
    this._markshape = new Shape();
    this._markshape.y = 80;
    if (this._isShowNum && RoomManager.Instance.current && !RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      this.drawMark(this._timer.repeatCount);
    }
    this._container.addChild(this._markshape);
    this._container.x = StageReferance.stageWidth - this._container.width >> 1;
    this._container.y = StageReferance.stageHeight - this._container.height >> 1;
    if (RoomManager.Instance.current && RoomManager.Instance.current.selfRoomPlayer.isHost && this._info.hasLevelAgain) {
      this.drawLevelAgainBuff();
      this._valueField.htmlText = LanguageMgr.GetTranslation("tnak.game.tryagain.value", 0);
    }
    else {
      this._valueField.htmlText = LanguageMgr.GetTranslation("tnak.game.tryagain.value", this._info.value);
    }
  }

  drawLevelAgainBuff(): void {
    this._buffNote = this.addChild(ComponentFactory.Instance.creat("asset.core.payBuffAsset72.note"));
  }

  drawBlack(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.beginFill(0, 0.4);
    _loc1_.drawRect(0, 0, 2000, 1000);
    _loc1_.endFill();
  }

  creatNums(): void {
    var _loc1_: BitmapData = null;
    var _loc2_: number = 0;
    while (_loc2_ < 10) {
      _loc1_ = ComponentFactory.Instance.creatBitmapData("asset.game.mark.Blue" + _loc2_);
      this._numDic.set("Blue" + _loc2_, _loc1_);
      _loc2_++;
    }
  }

  addEvent(): void {
    this._tryagain.addEventListener(MouseEvent.CLICK, $m(this, "__tryagainClick"));
    this._giveup.addEventListener(MouseEvent.CLICK, $m(this, "__giveup"));
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__mark"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timeComplete"));
    GameManager.Instance.addEventListener(GameEvent.MISSIONAGAIN, $m(this, "__missionAgain"));
  }

  __missionAgain(param1: GameEvent): void {
    var _loc2_: number = int(param1.data);
    switch (_loc2_) {
      case GameManager.MissionAgain:
        this.tryagain(false);
        break;
      case GameManager.MissionGiveup:
        this.__giveup(null);
        break;
      case GameManager.MissionTimeout:
        this.timeOut();
    }
  }

  timeOut(): void {
    this.dispatchEvent(new GameEvent(GameEvent.TIMEOUT, null));
  }

  __timeComplete(param1: TimerEvent): void {
    switch (GameManager.Instance.TryAgain) {
      case GameManager.MissionAgain:
        this.tryagain(false);
        break;
      case GameManager.MissionGiveup:
        this.__giveup(null);
        break;
      case GameManager.MissionTimeout:
        this.timeOut();
    }
  }

  drawMark(param1: number): void {
    param1 |= 0;
    var _loc3_: BitmapData = null;
    var _loc5_: string = null;
    var _loc6_: number = 0;
    var _loc2_: Graphics = this._markshape.graphics;
    _loc2_.clear();
    var _loc4_: string = param1.toString();
    if (param1 == 10) {
      _loc6_ = 0;
      while (_loc6_ < _loc4_.length) {
        _loc5_ = "Blue" + _loc4_.substr(_loc6_, 1);
        _loc3_ = this._numDic.get(_loc5_);
        _loc2_.beginBitmapFill(_loc3_, new Matrix(1, 0, 0, 1, this._markshape.width));
        _loc2_.drawRect(this._markshape.width, 0, _loc3_.width, _loc3_.height);
        _loc2_.endFill();
        _loc6_++;
      }
      this._markshape.x = (this._back.width - _loc3_.width >> 1) - 20;
    }
    else {
      _loc3_ = this._numDic.get("Blue" + _loc4_);
      _loc2_.beginBitmapFill(_loc3_);
      _loc2_.drawRect(0, 0, _loc3_.width, _loc3_.height);
      _loc2_.endFill();
      this._markshape.x = this._back.width - _loc3_.width >> 1;
    }
  }

  __mark(param1: TimerEvent): void {
    SoundManager.instance.play("014");
    if (this._isShowNum) {
      this.drawMark(this._timer.repeatCount - this._timer.currentCount);
    }
  }

  __tryagainClick(param1: MouseEvent): void {
    if (param1) {
      SoundManager.instance.play("008");
    }
    if (RoomManager.Instance.current.selfRoomPlayer.isHost) {
      GameInSocketOut.sendMissionTryAgain(1, true);
    }
  }

  checkMoney(param1: number): boolean {
    param1 |= 0;
    if (PlayerManager.Instance.Self.Money < param1) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  __giveup(param1: MouseEvent): void {
    if (param1) {
      SoundManager.instance.play("008");
    }
    this.dispatchEvent(new GameEvent(GameEvent.GIVEUP, null));
  }

  removeEvent(): void {
    this._tryagain.removeEventListener(MouseEvent.CLICK, $m(this, "__tryagainClick"));
    this._giveup.removeEventListener(MouseEvent.CLICK, $m(this, "__giveup"));
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__mark"));
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timeComplete"));
    GameManager.Instance.removeEventListener(GameEvent.MISSIONAGAIN, $m(this, "__missionAgain"));
  }

  setLabyrinthTryAgain(): void {
    this._titleField.htmlText = LanguageMgr.GetTranslation("tnak.game.tryagain.titleII", this._info.host);
  }

  dispose(): void {
    var _loc1_: any = null;
    this.removeEvent();
    for (_loc1_ of $keys(this._numDic)) {
      ObjectUtils.disposeObject(this._numDic.get(_loc1_));
      this._numDic.delete(_loc1_);
    }
    ObjectUtils.disposeObject(this._buffNote);
    this._buffNote = null;
    ObjectUtils.disposeObject(this._markshape);
    this._markshape = null;
    ObjectUtils.disposeObject(this._valueField);
    this._valueField = null;
    ObjectUtils.disposeObject(this._valueBack);
    this._valueBack = null;
    ObjectUtils.disposeObject(this._titleField);
    this._titleField = null;
    ObjectUtils.disposeObject(this._giveup);
    this._giveup = null;
    ObjectUtils.disposeObject(this._tryagain);
    this._tryagain = null;
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TryAgain, "game.TryAgain", {
  implements: [Disposeable],
  fields(this: TryAgain) {
    this._back ??= null;
    this._tryagain ??= null;
    this._giveup ??= null;
    this._titleField ??= null;
    this._valueField ??= null;
    this._valueBack ??= null;
    this._timer ??= null;
    this._numDic ??= null;
    this._markshape ??= null;
    this._container ??= null;
    this._info ??= null;
    this._buffNote ??= null;
    this._isShowNum ??= false;
    this._numDic = new Dictionary();
  },
});
