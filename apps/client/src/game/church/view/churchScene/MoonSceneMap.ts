// Gerado de `church/view/churchScene/MoonSceneMap.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre, Class, uint } from "@ddt/flash/as3";
import { SceneMap } from "./SceneMap";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Timer } from "@ddt/flash/utils/Timer";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import type { ChurchRoomModel } from "../../model/ChurchRoomModel";
import type { SceneScene } from "../../../ddt/view/scenePathSearcher/SceneScene";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { SceneCharacterEvent } from "../../../ddt/events/SceneCharacterEvent";
import type { Point } from "@ddt/flash/geom/Point";

export class MoonSceneMap extends SceneMap {
  declare _model$MoonSceneMap: ChurchRoomModel;
  declare saluteContainer: Sprite;
  declare saluteMask: MovieClip;
  declare _isSaluteFiring: boolean;
  declare saluteQueue: any[];
  declare timer: Timer;

  static readonly GAME_WIDTH: number = 1000;
  static readonly GAME_HEIGHT: number = 600;
  static readonly YF_OFSET: number = 230;
  static readonly FIRE_TEMPLETEID: number = 22001;

  constructor(param1: ChurchRoomModel, param2: SceneScene, param3: DictionaryData, param4: Sprite, param5: Sprite, param6: Sprite = null, param7: Sprite = null) {
    var $pre__model: ChurchRoomModel = null;
    $pre__model = param1;
    super(...$pre(new.target, { "_model$MoonSceneMap": $pre__model }, [$pre__model, param2, param3, param4, param5, param6, param7]) as [any, any, any, any, any, any, any]);
    SoundManager.instance.playMusic("3003");
    this.initSaulte();
  }

  get isSaluteFiring(): boolean {
    return this._isSaluteFiring;
  }

  set isSaluteFiring(param1: boolean) {
    if (this._isSaluteFiring == param1) {
      return;
    }
    this._isSaluteFiring = param1;
    if (this._isSaluteFiring) {
      this.playSaluteSound();
    }
    else {
      this.stopSaluteSound();
    }
  }

  setCenter(param1: SceneCharacterEvent = null): void {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    if (this.reference) {
      _loc2_ = -(this.reference.x - MoonSceneMap.GAME_WIDTH / 2);
      _loc3_ = -(this.reference.y - MoonSceneMap.GAME_HEIGHT / 2) + MoonSceneMap.YF_OFSET;
    }
    else {
      _loc2_ = -(this.sceneMapVO.defaultPos.x - MoonSceneMap.GAME_WIDTH / 2);
      _loc3_ = -(this.sceneMapVO.defaultPos.y - MoonSceneMap.GAME_HEIGHT / 2) + MoonSceneMap.YF_OFSET;
    }
    if (_loc2_ > 0) {
      _loc2_ = 0;
    }
    if (_loc2_ < MoonSceneMap.GAME_WIDTH - this.sceneMapVO.mapW) {
      _loc2_ = MoonSceneMap.GAME_WIDTH - this.sceneMapVO.mapW;
    }
    if (_loc3_ > 0) {
      _loc3_ = 0;
    }
    if (_loc3_ < MoonSceneMap.GAME_HEIGHT - this.sceneMapVO.mapH) {
      _loc3_ = MoonSceneMap.GAME_HEIGHT - this.sceneMapVO.mapH;
    }
    this.x = _loc2_;
    this.y = _loc3_;
  }

  initSaulte(): void {
    var _loc1_: number = this.getChildIndex(this.articleLayer);
    this.saluteContainer = new Sprite();
    this.addChildAt(this.saluteContainer, _loc1_);
    this.saluteMask = $as(new (($as(ClassUtils.uiSourceDomain.getDefinition("asset.church.room.FireMaskOfMoonSceneAsset"), "Class")))(), MovieClip);
    this.addChild(this.saluteMask);
    this.saluteContainer.mask = this.saluteMask;
    this.saluteQueue = [];
    this.nameVisible();
    this.chatBallVisible();
    this.fireVisible();
  }

  setSalute(param1: number): void {
    param1 |= 0;
    var _loc4_: Point = null;
    var _loc3_: MovieClip = null;
    _loc4_ = null;
    if (this.isSaluteFiring && param1 == PlayerManager.Instance.Self.ID) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("church.churchScene.scene.MoonSceneMap.lipao"));
      return;
    }
    if (param1 == PlayerManager.Instance.Self.ID) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      SocketManager.Instance.out.sendGunSalute(param1, MoonSceneMap.FIRE_TEMPLETEID);
    }
    var _loc2_: any = $as(ClassUtils.uiSourceDomain.getDefinition("tank.church.fireAcect.Salute"), "Class");
    _loc3_ = new _loc2_();
    _loc4_ = ComponentFactory.Instance.creatCustomObject("church.MoonSceneMap.saluteFirePos");
    _loc3_.x = _loc4_.x;
    _loc3_.y = _loc4_.y;
    if (this.isSaluteFiring) {
      this.saluteQueue.push(_loc3_);
    }
    else {
      this.isSaluteFiring = true;
      _loc3_.addEventListener(Event.ENTER_FRAME, $m(this, "saluteFireFrameHandler"));
      _loc3_.gotoAndPlay(1);
      this.saluteContainer.addChild(_loc3_);
    }
  }

  saluteFireFrameHandler(param1: Event): void {
    var _loc3_: MovieClip = null;
    var _loc2_: MovieClip = $as(param1.currentTarget, MovieClip);
    if (_loc2_.currentFrame == _loc2_.totalFrames) {
      this.isSaluteFiring = false;
      this.clearnSaluteFire();
      _loc3_ = this.saluteQueue.shift();
      if (_loc3_) {
        this.isSaluteFiring = true;
        _loc3_.addEventListener(Event.ENTER_FRAME, $m(this, "saluteFireFrameHandler"));
        _loc3_.gotoAndPlay(1);
        this.saluteContainer.addChild(_loc3_);
      }
    }
  }

  clearnSaluteFire(): void {
    while (this.saluteContainer.numChildren > 0) {
      this.saluteContainer.getChildAt(0).removeEventListener(Event.ENTER_FRAME, $m(this, "saluteFireFrameHandler"));
      this.saluteContainer.removeChildAt(0);
    }
  }

  playSaluteSound(): void {
    this.timer = new Timer(100);
    this.timer.addEventListener(TimerEvent.TIMER, $m(this, "__timer"));
    this.timer.start();
  }

  __timer(param1: TimerEvent): void {
    var _loc2_: number = 0;
    var _loc3_: boolean = false;
    _loc2_ = uint(Math.round(Math.random() * 15));
    if (_loc2_ < 6) {
      _loc3_ = !(Math.round(Math.random() * 9) % 3) ? Boolean(Boolean(true)) : Boolean(Boolean(false));
      if (_loc3_) {
        SoundManager.instance.play("118");
      }
    }
  }

  stopSaluteSound(): void {
    if (this.timer) {
      this.timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timer"));
      this.timer = null;
    }
  }

  dispose(): void {
    super.dispose();
    if (this.timer) {
      this.timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timer"));
    }
    this.timer = null;
    if (this.saluteMask && this.saluteMask.parent) {
      this.saluteMask.parent.removeChild(this.saluteMask);
    }
    this.saluteMask = null;
    this.clearnSaluteFire();
    this.stopSaluteSound();
    if (this.saluteContainer && this.saluteContainer.parent) {
      this.saluteContainer.parent.removeChild(this.saluteContainer);
    }
    this.saluteContainer = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(MoonSceneMap, "church.view.churchScene.MoonSceneMap", {
  fields(this: MoonSceneMap) {
    this._model$MoonSceneMap ??= null;
    this.saluteContainer ??= null;
    this.saluteMask ??= null;
    this._isSaluteFiring ??= false;
    this.saluteQueue ??= null;
    this.timer ??= null;
  },
});
