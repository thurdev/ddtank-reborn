// Gerado de `ddt/data/ChurchRoomInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { WeddingRoomEvent } from "../../church/events/WeddingRoomEvent";

export class ChurchRoomInfo extends EventDispatcher {
  declare id: number;
  declare roomName: string;
  declare brideID: number;
  declare brideName: string;
  declare groomID: number;
  declare groomName: string;
  declare createID: number;
  declare createName: string;
  declare mapID: number;
  declare isLocked: boolean;
  declare password: string;
  declare discription: string;
  declare canInvite: boolean;
  declare isUsedSalute: boolean;
  declare creactTime: Date;
  declare _validTimes: number;
  declare maxNum: number;
  declare _status: string;
  declare _currentNum: number;
  declare _isStarted: boolean;

  static readonly WEDDING_NONE: string = "wedding_none";
  static readonly WEDDING_ING: string = "wedding_ing";

  constructor() {
    super();
    $init(this);
  }

  get isStarted(): boolean {
    return this._isStarted;
  }

  set isStarted(param1: boolean) {
    this._isStarted = param1;
  }

  get valideTimes(): number {
    return this._validTimes;
  }

  set valideTimes(param1: number) {
    param1 >>>= 0;
    this._validTimes = param1;
    this.dispatchEvent(new WeddingRoomEvent(WeddingRoomEvent.ROOM_VALIDETIME_CHANGE, this));
  }

  get currentNum(): number {
    return this._currentNum;
  }

  set currentNum(param1: number) {
    param1 >>>= 0;
    this._currentNum = param1;
  }

  get status(): string {
    return this._status;
  }

  set status(param1: string) {
    if (this._status == param1) {
      return;
    }
    this._status = param1;
    this.dispatchEvent(new WeddingRoomEvent(WeddingRoomEvent.WEDDING_STATUS_CHANGE, this));
  }

}
$class(ChurchRoomInfo, "ddt.data.ChurchRoomInfo", {
  fields(this: ChurchRoomInfo) {
    this.id ??= 0;
    this.roomName = "";
    this.brideID ??= 0;
    this.brideName ??= null;
    this.groomID ??= 0;
    this.groomName ??= null;
    this.createID ??= 0;
    this.createName ??= null;
    this.mapID ??= 0;
    this.isLocked ??= false;
    this.password = "";
    this.discription = "";
    this.canInvite ??= false;
    this.isUsedSalute ??= false;
    this.creactTime ??= null;
    this._validTimes ??= 0;
    this.maxNum = 200;
    this._status = "wedding_none";
    this._currentNum ??= 0;
    this._isStarted ??= false;
  },
  describe: "v:id:int;v:roomName:String;v:brideID:int;v:brideName:String;v:groomID:int;v:groomName:String;v:createID:int;v:createName:String;v:mapID:int;v:isLocked:Boolean;v:password:String;v:discription:String;v:canInvite:Boolean;v:isUsedSalute:Boolean;v:creactTime:Date;v:maxNum:uint;a:isStarted:Boolean:readwrite;a:valideTimes:uint:readwrite;a:currentNum:uint:readwrite;a:status:String:readwrite",
});
