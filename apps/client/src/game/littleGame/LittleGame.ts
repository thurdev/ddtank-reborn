// Gerado de `littleGame/LittleGame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { GameScene } from "./view/GameScene";
import { Scenario } from "./model/Scenario";
import { LittleScoreBar } from "./view/LittleScoreBar";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { SharedManager } from "../ddt/manager/SharedManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { CharacterSoundManager } from "../CharacterSoundManager";
import { StageReferance } from "../com/pickgliss/toplevel/StageReferance";
import { ChatManager } from "../ddt/manager/ChatManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { LittleGameSocketEvent } from "./events/LittleGameSocketEvent";
import { LittleGameEvent } from "./events/LittleGameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LittleGameManager } from "./LittleGameManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { InviteManager } from "../ddt/manager/InviteManager";
import { CacheSysManager } from "../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../ddt/constants/CacheConsts";
import { KeyboardShortcutsManager } from "../ddt/manager/KeyboardShortcutsManager";
import { StateType } from "../ddt/states/StateType";
import { CharacterFactory } from "../CharacterFactory";
import type { ChatView } from "../ddt/view/chat/ChatView";
import type { LittleMenuBar } from "./menu/LittleMenuBar";
import type { LittleSoundButton } from "./view/LittleSoundButton";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Event } from "@ddt/flash/events/Event";
import type { LittleLiving } from "./model/LittleLiving";

export class LittleGame extends BaseStateView {
  declare _scene: GameScene;
  declare _game: Scenario;
  declare _chatField: ChatView;
  declare _menu: LittleMenuBar;
  declare _scoreBar: LittleScoreBar;
  declare _soundButton: LittleSoundButton;
  declare _inhaleNote: DisplayObject;

  constructor() {
    super();
  }

  configUI(): void {
    this._scene = new GameScene(this._game);
    this.addChild(this._scene);
    this._menu = ComponentFactory.Instance.creatCustomObject("LittleMenuBar");
    this.addChild(this._menu);
    this._scoreBar = new LittleScoreBar(PlayerManager.Instance.Self);
    this._scoreBar.x = 706;
    this._scoreBar.y = -2;
    this.addChild(this._scoreBar);
    this._soundButton = ComponentFactory.Instance.creatCustomObject("LittleSoundButton");
    this.addChild(this._soundButton);
    if (SharedManager.Instance.allowMusic || SharedManager.Instance.allowSound) {
      this._game.soundEnabled = true;
    }
    else {
      this._game.soundEnabled = false;
    }
    SoundManager.instance.allowSound = CharacterSoundManager.instance.allowSound = !!this._game.soundEnabled ? Boolean(Boolean(SharedManager.Instance.allowSound)) : Boolean(Boolean(false));
    SoundManager.instance.allowMusic = CharacterSoundManager.instance.allowMusic = !!this._game.soundEnabled ? Boolean(Boolean(SharedManager.Instance.allowMusic)) : Boolean(Boolean(false));
    this._soundButton.state = !!this._game.soundEnabled ? int(int(1)) : int(int(2));
    this._inhaleNote = ComponentFactory.Instance.creat("asset.littleGame.InhaleNote");
    this._inhaleNote.x = StageReferance.stageWidth - this._inhaleNote.width >> 1;
    this.addChild(this._inhaleNote);
    ChatManager.Instance.state = ChatManager.CHAT_LITTLEGAME;
    this._chatField = ChatManager.Instance.view;
    this._chatField.output.isLock = true;
    this.addChild(this._chatField);
  }

  addEvent(): void {
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.ADD_SPRITE, $m(this, "__addSprite"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.REMOVE_SPRITE, $m(this, "__removeSprite"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.MOVE, $m(this, "__livingMove"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.UPDATE_POS, $m(this, "__updatePos"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.UPDATELIVINGSPROPERTY, $m(this, "__updateLivingProperty"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.DOMOVIE, $m(this, "__doMovie"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.DOACTION, $m(this, "__doAction"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.ADD_OBJECT, $m(this, "__addObject"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.REMOVE_OBJECT, $m(this, "__removeObject"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.INVOKE_OBJECT, $m(this, "__invokeObject"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.GETSCORE, $m(this, "__selfGetScore"));
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.KICK_PLAYE, $m(this, "__kickPlaye"));
    this._game.addEventListener(LittleGameEvent.SelfInhaleChanged, $m(this, "__inhaledChanged"));
    this._soundButton.addEventListener(MouseEvent.CLICK, $m(this, "__soundClick"));
  }

  __kickPlaye(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.kickPlayer(event.pkg);
  }

  __invokeObject(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.invokeObject(this._game, event.pkg);
  }

  __soundClick(event: MouseEvent): void {
    if (SharedManager.Instance.allowMusic || SharedManager.Instance.allowSound) {
      this._game.soundEnabled = !this._game.soundEnabled;
      SoundManager.instance.allowSound = CharacterSoundManager.instance.allowSound = !!this._game.soundEnabled ? Boolean(Boolean(SharedManager.Instance.allowSound)) : Boolean(Boolean(false));
      SoundManager.instance.allowMusic = CharacterSoundManager.instance.allowMusic = !!this._game.soundEnabled ? Boolean(Boolean(SharedManager.Instance.allowMusic)) : Boolean(Boolean(false));
      this._soundButton.state = !!this._game.soundEnabled ? int(int(1)) : int(int(2));
      SoundManager.instance.play("015");
    }
  }

  __inhaledChanged(event: Event): void {
    if (this._game.selfInhaled) {
      this._game.removeEventListener(LittleGameEvent.SelfInhaleChanged, $m(this, "__inhaledChanged"));
      if (this._inhaleNote) {
        ObjectUtils.disposeObject(this._inhaleNote);
      }
      this._inhaleNote = null;
    }
  }

  __netDelay(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.setNetDelay(this._game, event.pkg);
  }

  __pong(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.pong(this._game, event.pkg);
  }

  __setClock(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.setClock(this._game, event.pkg);
  }

  __selfGetScore(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.getScore(this._game, event.pkg);
  }

  __doAction(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.doAction(this._game, event.pkg);
  }

  __doMovie(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.doMovie(this._game, event.pkg);
  }

  __removeObject(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.removeObject(this._game, event.pkg);
  }

  __addObject(event: LittleGameSocketEvent): void {
    var type: string = event.pkg.readUTF();
    LittleGameManager.Instance.addObject(this._game, type, event.pkg);
  }

  __updateLivingProperty(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.updateLivingProperty(this._game, event.pkg);
  }

  __updatePos(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.updatePos(this._game, event.pkg);
  }

  __livingMove(event: LittleGameSocketEvent): void {
    var living: LittleLiving = LittleGameManager.Instance.livingMove(this._game, event.pkg);
  }

  __addSprite(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.addLiving(this._game, event.pkg);
  }

  __removeSprite(event: LittleGameSocketEvent): void {
    LittleGameManager.Instance.removeLiving(this._game, event.pkg);
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.ADD_SPRITE, $m(this, "__addSprite"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.REMOVE_SPRITE, $m(this, "__removeSprite"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.MOVE, $m(this, "__livingMove"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.UPDATE_POS, $m(this, "__updatePos"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.UPDATELIVINGSPROPERTY, $m(this, "__updateLivingProperty"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.DOMOVIE, $m(this, "__doMovie"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.DOACTION, $m(this, "__doAction"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.ADD_OBJECT, $m(this, "__addObject"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.REMOVE_OBJECT, $m(this, "__removeObject"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.INVOKE_OBJECT, $m(this, "__invokeObject"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.GETSCORE, $m(this, "__selfGetScore"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.SETCLOCK, $m(this, "__setClock"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.NET_DELAY, $m(this, "__netDelay"));
    SocketManager.Instance.removeEventListener(LittleGameSocketEvent.KICK_PLAYE, $m(this, "__kickPlaye"));
    this._game.removeEventListener(LittleGameEvent.SelfInhaleChanged, $m(this, "__inhaledChanged"));
    this._soundButton.removeEventListener(MouseEvent.CLICK, $m(this, "__soundClick"));
  }

  enter(prev: BaseStateView, data: any = null): void {
    InviteManager.Instance.enabled = false;
    CacheSysManager.lock(CacheConsts.ALERT_IN_FIGHT);
    this._game = $as(data, Scenario);
    KeyboardShortcutsManager.Instance.forbiddenFull();
    LittleGameManager.Instance.setMainStage(this);
    this.configUI();
    LittleGameManager.Instance.setGameScene(this._scene);
    this.addEvent();
    super.enter(prev, data);
    this._game.startup();
    SoundManager.instance.playMusic(this._game.music);
  }

  getType(): string {
    return StateType.LITTLEGAME;
  }

  leaving(next: BaseStateView): void {
    InviteManager.Instance.enabled = true;
    CacheSysManager.unlock(CacheConsts.ALERT_IN_FIGHT);
    CacheSysManager.getInstance().release(CacheConsts.ALERT_IN_FIGHT);
    this.removeEvent();
    KeyboardShortcutsManager.Instance.cancelForbidden();
    ObjectUtils.disposeObject(this._soundButton);
    this._soundButton = null;
    ObjectUtils.disposeObject(this._menu);
    this._menu = null;
    ObjectUtils.disposeObject(this._scene);
    this._scene = null;
    ObjectUtils.disposeObject(this._game);
    this._game = null;
    ObjectUtils.disposeObject(this._inhaleNote);
    this._inhaleNote = null;
    this._chatField = null;
    SoundManager.instance.allowSound = SharedManager.Instance.allowSound;
    SoundManager.instance.allowMusic = SharedManager.Instance.allowMusic;
    SoundManager.instance.playMusic("062", true, false);
    CharacterSoundManager.instance.allowSound = false;
    CharacterSoundManager.instance.allowMusic = false;
    CharacterFactory.Instance.releaseResource();
    super.leaving(next);
  }

}
$class(LittleGame, "littleGame.LittleGame", {
  fields(this: LittleGame) {
    this._scene ??= null;
    this._game ??= null;
    this._chatField ??= null;
    this._menu ??= null;
    this._scoreBar ??= null;
    this._soundButton ??= null;
    this._inhaleNote ??= null;
  },
});
