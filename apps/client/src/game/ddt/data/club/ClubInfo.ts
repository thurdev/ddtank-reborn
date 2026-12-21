// Gerado de `ddt/data/club/ClubInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";

export class ClubInfo extends EventDispatcher {
  declare ConsortiaID: number;
  declare ConsortiaName: string;
  declare CreatorID: number;
  declare CreatorName: string;
  declare ChairmanID: number;
  declare ChairmanName: string;
  declare Level: number;
  declare MaxCount: number;
  declare CelebCount: number;
  declare BuildDate: string;
  declare IP: string;
  declare Port: number;
  declare Count: number;
  declare Repute: number;
  declare IsApply: boolean;
  declare State: number;
  declare DeductDate: string;
  declare Honor: number;
  declare LastDayRiches: number;
  declare OpenApply: boolean;
  declare FightPower: number;
  declare _storeLevel: number;
  declare SmithLevel: number;
  declare ShopLevel: number;
  declare _riches: number;
  declare _description: string;
  declare _placard: string;

  static readonly DESCRIPTION_CHANGE: string = "descriptionchange";
  static readonly PLACARD_CHANGE: string = "placardchange";
  static readonly RICHES_CHANGE: string = "richeschange";

  constructor() {
    super();
    $init(this);
  }

  set StoreLevel(param1: number) {
    param1 |= 0;
    this._storeLevel = param1;
    this.dispatchEvent(new Event(ClubInfo.RICHES_CHANGE, true));
  }

  get StoreLevel(): number {
    return this._storeLevel;
  }

  set Riches(param1: number) {
    param1 |= 0;
    this._riches = param1;
    this.dispatchEvent(new Event(ClubInfo.RICHES_CHANGE, true));
  }

  get Riches(): number {
    return this._riches;
  }

  get Description(): string {
    return this._description;
  }

  set Description(param1: string) {
    if (this._description == param1) {
      return;
    }
    this._description = param1;
    this.dispatchEvent(new Event(ClubInfo.DESCRIPTION_CHANGE));
  }

  get Placard(): string {
    return this._placard;
  }

  set Placard(param1: string) {
    if (this._placard == param1) {
      return;
    }
    this._placard = param1;
    this.dispatchEvent(new Event(ClubInfo.PLACARD_CHANGE));
  }

}
$class(ClubInfo, "ddt.data.club.ClubInfo", {
  fields(this: ClubInfo) {
    this.ConsortiaID ??= 0;
    this.ConsortiaName = "";
    this.CreatorID ??= 0;
    this.CreatorName = "";
    this.ChairmanID ??= 0;
    this.ChairmanName = "";
    this.Level ??= 0;
    this.MaxCount ??= 0;
    this.CelebCount ??= 0;
    this.BuildDate = "";
    this.IP ??= null;
    this.Port ??= 0;
    this.Count ??= 0;
    this.Repute ??= 0;
    this.IsApply ??= false;
    this.State ??= 0;
    this.DeductDate ??= null;
    this.Honor ??= 0;
    this.LastDayRiches ??= 0;
    this.OpenApply ??= false;
    this.FightPower ??= 0;
    this._storeLevel ??= 0;
    this.SmithLevel ??= 0;
    this.ShopLevel ??= 0;
    this._riches ??= 0;
    this._description ??= null;
    this._placard = "";
  },
  describe: "v:ConsortiaID:int;v:ConsortiaName:String;v:CreatorID:int;v:CreatorName:String;v:ChairmanID:int;v:ChairmanName:String;v:Level:int;v:MaxCount:int;v:CelebCount:int;v:BuildDate:String;v:IP:String;v:Port:int;v:Count:int;v:Repute:int;v:IsApply:Boolean;v:State:int;v:DeductDate:String;v:Honor:int;v:LastDayRiches:int;v:OpenApply:Boolean;v:FightPower:int;v:SmithLevel:int;v:ShopLevel:int;a:StoreLevel:int:readwrite;a:Riches:int:readwrite;a:Description:String:readwrite;a:Placard:String:readwrite",
});
