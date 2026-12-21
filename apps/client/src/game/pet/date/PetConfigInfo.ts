// Gerado de `pet/date/PetConfigInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class PetConfigInfo extends EventDispatcher {
  declare FreeRefereshID: number;
  declare AdoptRefereshCost: number;
  declare AddSkillLevel: string;
  declare RecycleCost: number;
  declare ChangeNameCost: number;
  declare PropertiesRate: number;
  declare MaxHunger: number;
  declare NotRemoveStar: number;
  declare HighRemoveStar: number;
  declare HighRemoveStarCost: number;
  declare NewPetDescribe: string;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  get skillOpenLevel(): any[] {
    return this.AddSkillLevel.split(",");
  }

}
$class(PetConfigInfo, "pet.date.PetConfigInfo", {
  fields(this: PetConfigInfo) {
    this.FreeRefereshID ??= 0;
    this.AdoptRefereshCost = 50;
    this.AddSkillLevel ??= null;
    this.RecycleCost = 0;
    this.ChangeNameCost = 50;
    this.PropertiesRate ??= 0;
    this.MaxHunger ??= 0;
    this.NotRemoveStar ??= 0;
    this.HighRemoveStar ??= 0;
    this.HighRemoveStarCost ??= 0;
    this.NewPetDescribe ??= null;
  },
  describe: "v:FreeRefereshID:int;v:AdoptRefereshCost:int;v:AddSkillLevel:String;v:RecycleCost:int;v:ChangeNameCost:int;v:PropertiesRate:int;v:MaxHunger:int;v:NotRemoveStar:int;v:HighRemoveStar:int;v:HighRemoveStarCost:int;v:NewPetDescribe:String;a:skillOpenLevel:Array:readonly",
});
