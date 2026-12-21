// Gerado de `totem/data/TotemDataVo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TotemDataVo {
  declare ID: number;
  declare ConsumeExp: number;
  declare DiscountMoney: number;
  declare ConsumeHonor: number;
  declare AddAttack: number;
  declare AddDefence: number;
  declare AddAgility: number;
  declare AddLuck: number;
  declare AddBlood: number;
  declare AddDamage: number;
  declare AddGuard: number;
  declare Random: number;
  declare Page: number;
  declare Layers: number;
  declare Location: number;
  declare Point: number;

  constructor() {
    $init(this);
  }

  get addValue(): number {
    return this.AddAttack + this.AddDefence + this.AddAgility + this.AddLuck + this.AddBlood + this.AddDamage + this.AddGuard;
  }

}
$class(TotemDataVo, "totem.data.TotemDataVo", {
  fields(this: TotemDataVo) {
    this.ID ??= 0;
    this.ConsumeExp ??= 0;
    this.DiscountMoney ??= 0;
    this.ConsumeHonor ??= 0;
    this.AddAttack ??= 0;
    this.AddDefence ??= 0;
    this.AddAgility ??= 0;
    this.AddLuck ??= 0;
    this.AddBlood ??= 0;
    this.AddDamage ??= 0;
    this.AddGuard ??= 0;
    this.Random ??= 0;
    this.Page ??= 0;
    this.Layers ??= 0;
    this.Location ??= 0;
    this.Point ??= 0;
  },
  describe: "v:ID:int;v:ConsumeExp:int;v:DiscountMoney:int;v:ConsumeHonor:int;v:AddAttack:int;v:AddDefence:int;v:AddAgility:int;v:AddLuck:int;v:AddBlood:int;v:AddDamage:int;v:AddGuard:int;v:Random:int;v:Page:int;v:Layers:int;v:Location:int;v:Point:int;a:addValue:int:readonly",
});
