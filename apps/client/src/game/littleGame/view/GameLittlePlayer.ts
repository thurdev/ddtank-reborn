// Gerado de `littleGame/view/GameLittlePlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { GameLittleLiving } from "./GameLittleLiving";
import { FaceContainer } from "../../ddt/view/FaceContainer";
import { LittlePlayer } from "../model/LittlePlayer";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { ChatEvent } from "../../ddt/view/chat/ChatEvent";
import { LittleLivingEvent } from "../events/LittleLivingEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LittleGameCharacter } from "../character/LittleGameCharacter";
import type { PlayerNameField } from "./PlayerNameField";

export class GameLittlePlayer extends GameLittleLiving {
  declare _facecontainer: FaceContainer;
  declare _nameField: PlayerNameField;

  constructor(player: LittlePlayer) {
    super(player);
    this.mouseChildren = false;
    this.mouseEnabled = false;
  }

  addEvent(): void {
    super.addEvent();
    ChatManager.Instance.addEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    this._living.addEventListener(LittleLivingEvent.HeadChanged, $m(this, "__headChanged"));
  }

  removeEvent(): void {
    super.removeEvent();
    ChatManager.Instance.removeEventListener(ChatEvent.SHOW_FACE, $m(this, "__getFace"));
    if (this._facecontainer) {
      this._facecontainer.removeEventListener(Event.COMPLETE, $m(this, "onFaceComplete"));
    }
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeObject(this._nameField);
    this._nameField = null;
    ObjectUtils.disposeObject(this._facecontainer);
    this._facecontainer = null;
  }

  __getFace(evt: ChatEvent): void {
    var id: number = 0;
    var delay: number = 0;
    var data: any = evt.data;
    if (data["playerid"] == this.player.playerInfo.ID) {
      id = int(data["faceid"]);
      delay = int(data["delay"]);
      this.showFace(id);
    }
  }

  onFaceComplete(event: Event): void {
    if (this._facecontainer && this.contains(this._facecontainer)) {
      this.removeChild(this._facecontainer);
    }
  }

  showFace(id: number): void {
    id |= 0;
    if (this._facecontainer == null) {
      this._facecontainer = new FaceContainer();
      this._facecontainer.addEventListener(Event.COMPLETE, $m(this, "onFaceComplete"));
      this._facecontainer.y = -100;
    }
    this.addChild(this._facecontainer);
    this._facecontainer.scaleX = 1;
    this._facecontainer.setFace(id);
  }

  configUI(): void {
    super.configUI();
    this._nameField = ComponentFactory.Instance.creatCustomObject("littleGame.PlayerName", [this.player.playerInfo]);
    this._nameField.x = -this._nameField.width >> 1;
    this.addChild(this._nameField);
  }

  createBody(): void {
    var ch: LittleGameCharacter = new LittleGameCharacter(this.player.playerInfo);
    ch.soundEnabled = false;
    ch.addEventListener(Event.COMPLETE, $m(this, "onComplete"));
    this._body = this.addChild(ch);
    this.__directionChanged(null);
    if (this._living.currentAction) {
      (this._body as LittleGameCharacter).doAction(this._living.currentAction);
    }
    else {
      (this._body as LittleGameCharacter).doAction("stand");
    }
  }

  onComplete(event: Event): void {
    var ch: LittleGameCharacter = null;
    ch = null;
    ch = $as(event.currentTarget, LittleGameCharacter);
    ch.removeEventListener(Event.COMPLETE, $m(this, "onComplete"));
    ch.x = -ch.registerPoint.x;
    ch.y = -ch.registerPoint.y;
    this.__directionChanged(null);
  }

  centerBody(): void {
    var ch: LittleGameCharacter = $as(this._body, LittleGameCharacter);
    if (this._body && ch) {
      this._body.x = this._body.scaleX == 1 ? Number(Number(-ch.registerPoint.x)) : Number(Number(ch.registerPoint.x));
    }
  }

  __doAction(event: LittleLivingEvent): void {
    if (this._body) {
      (this._body as LittleGameCharacter).doAction(this._living.currentAction);
    }
  }

  __headChanged(event: LittleLivingEvent): void {
    (this._body as LittleGameCharacter).setFunnyHead(int(event.paras[0]));
  }

  get player(): LittlePlayer {
    return $as(this._living, LittlePlayer);
  }

}
$class(GameLittlePlayer, "littleGame.view.GameLittlePlayer", {
  fields(this: GameLittlePlayer) {
    this._facecontainer ??= null;
    this._nameField ??= null;
  },
});
