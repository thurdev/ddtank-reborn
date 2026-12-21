// Gerado de `worldboss/model/WorldBossInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { WorldBossBuffInfo } from "./WorldBossBuffInfo";
import type { PlayerVO } from "../player/PlayerVO";
import type { Point } from "@ddt/flash/geom/Point";

export class WorldBossInfo extends EventDispatcher {
  declare _total_Blood: number;
  declare _current_Blood: number;
  declare _isLiving: boolean;
  declare _begin_time: Date;
  declare _fight_time: number;
  declare _end_time: Date;
  declare _fightOver: boolean;
  declare _room_close: boolean;
  declare _currentState: number;
  declare _ticketID: number;
  declare _need_ticket_count: number;
  declare _cutValue: number;
  declare _name: string;
  declare _timeCD: number;
  declare _reviveMoney: number;
  declare _myPlayerVO: PlayerVO;
  declare _playerDefaultPos: Point;
  declare _buffArray: any[];

  constructor() {
    super();
    $init(this);
  }

  set total_Blood(param1: number) {
    param1 = +param1;
    this._total_Blood = param1;
  }

  get total_Blood(): number {
    return this._total_Blood;
  }

  set current_Blood(param1: number) {
    param1 = +param1;
    if (this._current_Blood == param1) {
      this._cutValue = -1;
      return;
    }
    this._cutValue = this._current_Blood - param1;
    this._current_Blood = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get current_Blood(): number {
    return this._current_Blood;
  }

  set isLiving(param1: boolean) {
    this._isLiving = param1;
    if (!this._isLiving) {
      this.current_Blood = 0;
    }
  }

  get isLiving(): boolean {
    return this._isLiving;
  }

  get begin_time(): Date {
    return this._begin_time;
  }

  set begin_time(param1: Date) {
    this._begin_time = param1;
  }

  get end_time(): Date {
    return this._end_time;
  }

  set end_time(param1: Date) {
    this._end_time = param1;
  }

  get fight_time(): number {
    return this._fight_time;
  }

  set fight_time(param1: number) {
    param1 |= 0;
    this._fight_time = param1;
  }

  getLeftTime(): number {
    var _loc1_: number = TimeManager.Instance.TotalSecondToNow(this.begin_time);
    if (_loc1_ > 0 && _loc1_ < this.fight_time * 60) {
      return int(this.fight_time * 60 - _loc1_);
    }
    return 0;
  }

  get fightOver(): boolean {
    return this._fightOver;
  }

  set fightOver(param1: boolean) {
    this._fightOver = param1;
  }

  get roomClose(): boolean {
    return this._room_close;
  }

  set roomClose(param1: boolean) {
    this._room_close = param1;
  }

  get currentState(): number {
    return this._currentState;
  }

  set currentState(param1: number) {
    param1 |= 0;
    this._currentState = param1;
  }

  set ticketID(param1: number) {
    param1 |= 0;
    this._ticketID = param1;
  }

  get ticketID(): number {
    return this._ticketID;
  }

  set need_ticket_count(param1: number) {
    param1 |= 0;
    this._need_ticket_count = param1;
  }

  get need_ticket_count(): number {
    return this._need_ticket_count;
  }

  get cutValue(): number {
    return this._cutValue;
  }

  set name(param1: string) {
    this._name = param1;
  }

  get name(): string {
    return this._name;
  }

  set timeCD(param1: number) {
    param1 |= 0;
    this._timeCD = param1;
  }

  get timeCD(): number {
    return this._timeCD;
  }

  set reviveMoney(param1: number) {
    param1 |= 0;
    this._reviveMoney = param1;
  }

  get reviveMoney(): number {
    return this._reviveMoney;
  }

  get buffArray(): any[] {
    return this._buffArray;
  }

  getbuffInfoByID(param1: number): WorldBossBuffInfo {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._buffArray.length) {
      if (param1 == ($as(this._buffArray[_loc2_], WorldBossBuffInfo)).ID) {
        return this._buffArray[_loc2_];
      }
      _loc2_++;
    }
    return new WorldBossBuffInfo();
  }

  set myPlayerVO(param1: PlayerVO) {
    this._myPlayerVO = param1;
  }

  get myPlayerVO(): PlayerVO {
    return this._myPlayerVO;
  }

  set playerDefaultPos(param1: Point) {
    this._playerDefaultPos = param1;
  }

  get playerDefaultPos(): Point {
    return this._playerDefaultPos;
  }

}
$class(WorldBossInfo, "worldboss.model.WorldBossInfo", {
  fields(this: WorldBossInfo) {
    this._total_Blood ??= NaN;
    this._current_Blood ??= NaN;
    this._isLiving ??= false;
    this._begin_time ??= null;
    this._fight_time ??= 0;
    this._end_time ??= null;
    this._fightOver ??= false;
    this._room_close ??= false;
    this._currentState = 0;
    this._ticketID ??= 0;
    this._need_ticket_count ??= 0;
    this._cutValue ??= NaN;
    this._name ??= null;
    this._timeCD ??= 0;
    this._reviveMoney ??= 0;
    this._myPlayerVO ??= null;
    this._playerDefaultPos ??= null;
    this._buffArray ??= null;
    this._buffArray = new Array();
  },
  describe: "a:total_Blood:Number:readwrite;a:current_Blood:Number:readwrite;a:isLiving:Boolean:readwrite;a:begin_time:Date:readwrite;a:end_time:Date:readwrite;a:fight_time:int:readwrite;a:fightOver:Boolean:readwrite;a:roomClose:Boolean:readwrite;a:currentState:int:readwrite;a:ticketID:int:readwrite;a:need_ticket_count:int:readwrite;a:cutValue:Number:readonly;a:name:String:readwrite;a:timeCD:int:readwrite;a:reviveMoney:int:readwrite;a:buffArray:Array:readonly;a:myPlayerVO:worldboss.player::PlayerVO:readwrite;a:playerDefaultPos:flash.geom::Point:readwrite",
});
