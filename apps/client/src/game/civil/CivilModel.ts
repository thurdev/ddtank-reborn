// Gerado de `civil/CivilModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { CivilPlayerInfo } from "../ddt/data/player/CivilPlayerInfo";
import { CivilEvent } from "./CivilEvent";
import { PlayerManager } from "../ddt/manager/PlayerManager";

export class CivilModel extends EventDispatcher {
  declare _civilPlayers: any[];
  declare _currentcivilItemInfo: CivilPlayerInfo;
  declare _totalPage: number;
  declare _currentLeafSex: boolean;
  declare _register: boolean;
  declare _IsFirst: boolean;

  constructor(param1: boolean) {
    super();
    $init(this);
    this._IsFirst = param1;
  }

  set currentcivilItemInfo(param1: CivilPlayerInfo) {
    this._currentcivilItemInfo = param1;
    this.dispatchEvent(new CivilEvent(CivilEvent.SELECTED_CHANGE));
  }

  get currentcivilItemInfo(): CivilPlayerInfo {
    return this._currentcivilItemInfo;
  }

  upSelfPublishEquit(param1: boolean): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._civilPlayers.length) {
      if (PlayerManager.Instance.Self.ID == this._civilPlayers[_loc2_].UserId) {
        ($as(this._civilPlayers[_loc2_], CivilPlayerInfo)).IsPublishEquip = param1;
        break;
      }
      _loc2_++;
    }
  }

  upSelfIntroduction(param1: string): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._civilPlayers.length) {
      if (PlayerManager.Instance.Self.ID == this._civilPlayers[_loc2_].UserId) {
        ($as(this._civilPlayers[_loc2_], CivilPlayerInfo)).Introduction = param1;
        break;
      }
      _loc2_++;
    }
  }

  set civilPlayers(param1: any[]) {
    this._civilPlayers = param1;
    var _loc2_: number = this._civilPlayers.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      if (PlayerManager.Instance.Self.ID == this._civilPlayers[_loc3_].UserId && PlayerManager.Instance.Self.Introduction == "") {
        PlayerManager.Instance.Self.Introduction = ($as(this._civilPlayers[_loc3_], CivilPlayerInfo)).Introduction;
        break;
      }
      _loc3_++;
    }
    this.dispatchEvent(new CivilEvent(CivilEvent.CIVIL_PLAYERINFO_ARRAY_CHANGE));
  }

  update(): void {
  }

  updateBtn(): void {
    this.dispatchEvent(new CivilEvent(CivilEvent.CIVIL_UPDATE_BTN));
  }

  get civilPlayers(): any[] {
    return this._civilPlayers;
  }

  set TotalPage(param1: number) {
    param1 |= 0;
    this._totalPage = param1;
  }

  get TotalPage(): number {
    return this._totalPage;
  }

  get sex(): boolean {
    return this._currentLeafSex;
  }

  set sex(param1: boolean) {
    this._currentLeafSex = param1;
  }

  get registed(): boolean {
    return this._register;
  }

  set registed(param1: boolean) {
    this._register = param1;
    this.dispatchEvent(new CivilEvent(CivilEvent.REGISTER_CHANGE));
  }

  get IsFirst(): boolean {
    return this._IsFirst;
  }

  dispose(): void {
    this._civilPlayers = null;
    this.currentcivilItemInfo = null;
  }

}
$class(CivilModel, "civil.CivilModel", {
  fields(this: CivilModel) {
    this._civilPlayers ??= null;
    this._currentcivilItemInfo ??= null;
    this._totalPage ??= 0;
    this._currentLeafSex = true;
    this._register = false;
    this._IsFirst = false;
  },
  describe: "a:currentcivilItemInfo:ddt.data.player::CivilPlayerInfo:readwrite;a:civilPlayers:Array:readwrite;a:TotalPage:int:readwrite;a:sex:Boolean:readwrite;a:registed:Boolean:readwrite;a:IsFirst:Boolean:readonly",
});
