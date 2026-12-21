// Gerado de `store/forge/wishBead/WishChangeInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class WishChangeInfo {
  declare ID: number;
  declare OldTemplateId: number;
  declare NewTemplateId: number;
  declare CategoryID: number;
  declare Strengthen: number;
  declare Attack: number;
  declare Defence: number;
  declare Agility: number;
  declare Luck: number;
  declare Damage: number;
  declare Guard: number;
  declare Boold: number;
  declare BlessID: number;
  declare Pic: string;

  constructor() {
    $init(this);
  }

}
$class(WishChangeInfo, "store.forge.wishBead.WishChangeInfo", {
  fields(this: WishChangeInfo) {
    this.ID ??= 0;
    this.OldTemplateId ??= 0;
    this.NewTemplateId ??= 0;
    this.CategoryID ??= 0;
    this.Strengthen ??= 0;
    this.Attack ??= 0;
    this.Defence ??= 0;
    this.Agility ??= 0;
    this.Luck ??= 0;
    this.Damage ??= 0;
    this.Guard ??= 0;
    this.Boold ??= 0;
    this.BlessID ??= 0;
    this.Pic ??= null;
  },
  describe: "v:ID:int;v:OldTemplateId:int;v:NewTemplateId:int;v:CategoryID:int;v:Strengthen:int;v:Attack:int;v:Defence:int;v:Agility:int;v:Luck:int;v:Damage:int;v:Guard:int;v:Boold:int;v:BlessID:int;v:Pic:String",
});
