// Gerado de `room/model/RoomPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { WebSpeedInfo } from "./WebSpeedInfo";
import { PlayerAdditionInfo } from "../../game/model/PlayerAdditionInfo";
import { ShowCharacter } from "../../ddt/view/character/ShowCharacter";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { RoomCharacter } from "../../ddt/view/character/RoomCharacter";
import { WebSpeedEvent } from "../../ddt/events/WebSpeedEvent";
import { SelfInfo } from "../../ddt/data/player/SelfInfo";
import { RoomPlayerEvent } from "../events/RoomPlayerEvent";
import { WeaponInfo } from "./WeaponInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { DeputyWeaponInfo } from "./DeputyWeaponInfo";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class RoomPlayer extends EventDispatcher {
  declare _playerInfo: PlayerInfo;
  declare _team: number;
  declare _place: number;
  declare _isHost: boolean;
  declare _isReady: boolean;
  declare _webSpeedInfo: WebSpeedInfo;
  declare _progress: number;
  declare _additionInfo: PlayerAdditionInfo;
  declare _isFirstIn: boolean;
  declare _character: ShowCharacter;
  declare _movie: GameCharacter;
  declare _roomCharater: RoomCharacter;

  static readonly BLUE_TEAM: number = 1;
  static readonly RED_TEAM: number = 2;

  constructor(param1: PlayerInfo) {
    super();
    $init(this);
    this._playerInfo = param1;
    this.initEvents();
    this._webSpeedInfo = new WebSpeedInfo(this._playerInfo.webSpeed);
    this._additionInfo = new PlayerAdditionInfo();
  }

  get isViewer(): boolean {
    return this._place >= 8;
  }

  initEvents(): void {
    this._playerInfo.addEventListener(WebSpeedEvent.STATE_CHANE, $m(this, "__webSpeedHandler"));
  }

  removeEvents(): void {
    if (this._playerInfo) {
      this._playerInfo.removeEventListener(WebSpeedEvent.STATE_CHANE, $m(this, "__webSpeedHandler"));
    }
  }

  __webSpeedHandler(param1: WebSpeedEvent): void {
    this._webSpeedInfo.delay = this._playerInfo.webSpeed;
  }

  get webSpeedInfo(): WebSpeedInfo {
    return this._webSpeedInfo;
  }

  hasDeputyWeapon(): boolean {
    return this._playerInfo.DeputyWeaponID > 0;
  }

  get team(): number {
    return this._team;
  }

  set team(param1: number) {
    param1 |= 0;
    this._team = param1;
  }

  get place(): number {
    return this._place;
  }

  set place(param1: number) {
    param1 |= 0;
    this._place = param1;
  }

  get isFirstIn(): boolean {
    return this._isFirstIn;
  }

  set isFirstIn(param1: boolean) {
    this._isFirstIn = param1;
  }

  get playerInfo(): PlayerInfo {
    return this._playerInfo;
  }

  get isSelf(): boolean {
    return $is(this.playerInfo, SelfInfo);
  }

  dispose(): void {
    this.removeEvents();
    this._playerInfo = null;
    this._webSpeedInfo = null;
    if (this._character) {
      this._character.dispose();
    }
    this._character = null;
    if (this._movie) {
      this._movie.dispose();
    }
    this._movie = null;
    if (this._roomCharater) {
      this._roomCharater.dispose();
    }
    this._roomCharater = null;
  }

  get isHost(): boolean {
    return this._isHost;
  }

  set isHost(param1: boolean) {
    this._isHost = param1;
    this.dispatchEvent(new RoomPlayerEvent(RoomPlayerEvent.IS_HOST_CHANGE));
  }

  get isReady(): boolean {
    return this._isReady;
  }

  set isReady(param1: boolean) {
    this._isReady = param1;
    this.dispatchEvent(new RoomPlayerEvent(RoomPlayerEvent.READY_CHANGE));
  }

  get progress(): number {
    return this._progress;
  }

  set progress(param1: number) {
    param1 = +param1;
    this._progress = param1;
    this.dispatchEvent(new RoomPlayerEvent(RoomPlayerEvent.PROGRESS_CHANGE));
  }

  get additionInfo(): PlayerAdditionInfo {
    return this._additionInfo;
  }

  get currentWeapInfo(): WeaponInfo {
    return new WeaponInfo(ItemManager.Instance.getTemplateById(this._playerInfo.WeaponID));
  }

  get currentDeputyWeaponInfo(): DeputyWeaponInfo {
    return new DeputyWeaponInfo(ItemManager.Instance.getTemplateById(this._playerInfo.DeputyWeaponID));
  }

  get character(): ShowCharacter {
    if (this._character == null) {
      this._character = $as(CharactoryFactory.createCharacter(this._playerInfo, CharactoryFactory.SHOW, true), ShowCharacter);
    }
    return this._character;
  }

  get movie(): GameCharacter {
    if (this._movie == null) {
      this._movie = $as(CharactoryFactory.createCharacter(this._playerInfo, CharactoryFactory.GAME), GameCharacter);
    }
    return this._movie;
  }

  get roomCharater(): RoomCharacter {
    if (this._roomCharater == null) {
      this._roomCharater = $as(CharactoryFactory.createCharacter(this._playerInfo, CharactoryFactory.ROOM), RoomCharacter);
    }
    this._roomCharater.showGun = true;
    return this._roomCharater;
  }

  resetCharacter(): void {
    if (this._character) {
      this._character.x = 0;
      this._character.y = 0;
      this._character.doAction(ShowCharacter.STAND);
    }
  }

}
$class(RoomPlayer, "room.model.RoomPlayer", {
  fields(this: RoomPlayer) {
    this._playerInfo ??= null;
    this._team ??= 0;
    this._place ??= 0;
    this._isHost ??= false;
    this._isReady ??= false;
    this._webSpeedInfo ??= null;
    this._progress ??= NaN;
    this._additionInfo ??= null;
    this._isFirstIn ??= false;
    this._character ??= null;
    this._movie ??= null;
    this._roomCharater ??= null;
  },
  describe: "a:isViewer:Boolean:readonly;a:webSpeedInfo:room.model::WebSpeedInfo:readonly;a:team:int:readwrite;a:place:int:readwrite;a:isFirstIn:Boolean:readwrite;a:playerInfo:ddt.data.player::PlayerInfo:readonly;a:isSelf:Boolean:readonly;a:isHost:Boolean:readwrite;a:isReady:Boolean:readwrite;a:progress:Number:readwrite;a:additionInfo:game.model::PlayerAdditionInfo:readonly;a:currentWeapInfo:room.model::WeaponInfo:readonly;a:currentDeputyWeaponInfo:room.model::DeputyWeaponInfo:readonly;a:character:ddt.view.character::ShowCharacter:readonly;a:movie:ddt.view.character::GameCharacter:readonly;a:roomCharater:ddt.view.character::RoomCharacter:readonly",
});
