// Gerado de `ddt/data/HotSpringRoomInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class HotSpringRoomInfo {
  declare _roomID: number;
  declare _roomNumber: number;
  declare _roomType: number;
  declare _roomName: string;
  declare _playerID: number;
  declare _playerName: string;
  declare _roomIsPassword: boolean;
  declare _roomPassword: string;
  declare _effectiveTime: number;
  declare _maxCount: number;
  declare _curCount: number;
  declare _mapIndex: number;
  declare _startTime: Date;
  declare _breakTime: Date;
  declare _roomIntroduction: string;
  declare _serverID: number;

  constructor() {
    $init(this);
  }

  get roomID(): number {
    return this._roomID;
  }

  set roomID(param1: number) {
    param1 |= 0;
    this._roomID = param1;
  }

  get roomType(): number {
    return this._roomType;
  }

  set roomType(param1: number) {
    param1 |= 0;
    this._roomType = param1;
  }

  get roomName(): string {
    return this._roomName;
  }

  set roomName(param1: string) {
    this._roomName = param1;
  }

  get playerID(): number {
    return this._playerID;
  }

  set playerID(param1: number) {
    param1 |= 0;
    this._playerID = param1;
  }

  get playerName(): string {
    return this._playerName;
  }

  set playerName(param1: string) {
    this._playerName = param1;
  }

  get roomIsPassword(): boolean {
    return this._roomIsPassword;
  }

  set roomIsPassword(param1: boolean) {
    this._roomIsPassword = param1;
  }

  get roomPassword(): string {
    return this._roomPassword;
  }

  set roomPassword(param1: string) {
    this._roomPassword = param1;
    this._roomIsPassword = this._roomPassword && this._roomPassword != "" && this._roomPassword.length > 0;
  }

  get effectiveTime(): number {
    return this._effectiveTime;
  }

  set effectiveTime(param1: number) {
    param1 |= 0;
    this._effectiveTime = param1;
  }

  get maxCount(): number {
    return this._maxCount;
  }

  set maxCount(param1: number) {
    param1 |= 0;
    this._maxCount = param1;
  }

  get curCount(): number {
    return this._curCount;
  }

  set curCount(param1: number) {
    param1 |= 0;
    this._curCount = param1;
  }

  get startTime(): Date {
    return this._startTime;
  }

  set startTime(param1: Date) {
    this._startTime = param1;
  }

  get breakTime(): Date {
    return this._breakTime;
  }

  set breakTime(param1: Date) {
    this._breakTime = param1;
  }

  get roomIntroduction(): string {
    return this._roomIntroduction;
  }

  set roomIntroduction(param1: string) {
    this._roomIntroduction = param1;
  }

  get serverID(): number {
    return this._serverID;
  }

  set serverID(param1: number) {
    param1 |= 0;
    this._serverID = param1;
  }

  get roomNumber(): number {
    return this._roomNumber;
  }

  set roomNumber(param1: number) {
    param1 |= 0;
    this._roomNumber = param1;
  }

}
$class(HotSpringRoomInfo, "ddt.data.HotSpringRoomInfo", {
  fields(this: HotSpringRoomInfo) {
    this._roomID ??= 0;
    this._roomNumber ??= 0;
    this._roomType ??= 0;
    this._roomName ??= null;
    this._playerID ??= 0;
    this._playerName ??= null;
    this._roomIsPassword ??= false;
    this._roomPassword ??= null;
    this._effectiveTime ??= 0;
    this._maxCount ??= 0;
    this._curCount ??= 0;
    this._mapIndex ??= 0;
    this._startTime ??= null;
    this._breakTime ??= null;
    this._roomIntroduction ??= null;
    this._serverID ??= 0;
  },
  describe: "a:roomID:int:readwrite;a:roomType:int:readwrite;a:roomName:String:readwrite;a:playerID:int:readwrite;a:playerName:String:readwrite;a:roomIsPassword:Boolean:readwrite;a:roomPassword:String:readwrite;a:effectiveTime:int:readwrite;a:maxCount:int:readwrite;a:curCount:int:readwrite;a:startTime:Date:readwrite;a:breakTime:Date:readwrite;a:roomIntroduction:String:readwrite;a:serverID:int:readwrite;a:roomNumber:int:readwrite",
});
