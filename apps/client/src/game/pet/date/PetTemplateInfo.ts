// Gerado de `pet/date/PetTemplateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class PetTemplateInfo extends EventDispatcher {
  declare TemplateID: number;
  declare Name: string;
  declare KindID: number;
  declare Description: string;
  declare RareLevel: number;
  declare StarLevel: number;
  declare GameAssetUrl: string;
  declare Pic: string;
  declare MP: number;
  declare HighAttack: number;
  declare HighDefence: number;
  declare HighAgility: number;
  declare HighLuck: number;
  declare HighBlood: number;
  declare HighDamage: number;
  declare HighGuard: number;
  declare HighAttackGrow: number;
  declare HighDefenceGrow: number;
  declare HighAgilityGrow: number;
  declare HighLuckGrow: number;
  declare HighBloodGrow: number;
  declare HighDamageGrow: number;
  declare HighGuardGrow: number;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

}
$class(PetTemplateInfo, "pet.date.PetTemplateInfo", {
  fields(this: PetTemplateInfo) {
    this.TemplateID ??= 0;
    this.Name = "";
    this.KindID ??= 0;
    this.Description ??= null;
    this.RareLevel ??= 0;
    this.StarLevel ??= 0;
    this.GameAssetUrl ??= null;
    this.Pic ??= null;
    this.MP ??= 0;
    this.HighAttack ??= 0;
    this.HighDefence ??= 0;
    this.HighAgility ??= 0;
    this.HighLuck ??= 0;
    this.HighBlood ??= 0;
    this.HighDamage ??= 0;
    this.HighGuard ??= 0;
    this.HighAttackGrow ??= 0;
    this.HighDefenceGrow ??= 0;
    this.HighAgilityGrow ??= 0;
    this.HighLuckGrow ??= 0;
    this.HighBloodGrow ??= 0;
    this.HighDamageGrow ??= 0;
    this.HighGuardGrow ??= 0;
  },
  describe: "v:TemplateID:int;v:Name:String;v:KindID:int;v:Description:String;v:RareLevel:int;v:StarLevel:int;v:GameAssetUrl:String;v:Pic:String;v:MP:int;v:HighAttack:int;v:HighDefence:int;v:HighAgility:int;v:HighLuck:int;v:HighBlood:int;v:HighDamage:int;v:HighGuard:int;v:HighAttackGrow:int;v:HighDefenceGrow:int;v:HighAgilityGrow:int;v:HighLuckGrow:int;v:HighBloodGrow:int;v:HighDamageGrow:int;v:HighGuardGrow:int",
});
