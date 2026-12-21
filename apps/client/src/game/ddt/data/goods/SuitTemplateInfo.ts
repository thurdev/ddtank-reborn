// Gerado de `ddt/data/goods/SuitTemplateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class SuitTemplateInfo extends EventDispatcher {
  declare SuitId: string;
  declare SuitName: string;
  declare ContainEquip: string;
  declare EqipCount1: string;
  declare EqipCount2: string;
  declare EqipCount3: string;
  declare EqipCount4: string;
  declare EqipCount5: string;
  declare SkillDescribe1: string;
  declare SkillDescribe2: string;
  declare SkillDescribe3: string;
  declare SkillDescribe4: string;
  declare SkillDescribe5: string;
  declare Skill1: string;
  declare Skill2: string;
  declare Skill3: string;
  declare Skill4: string;
  declare Skill5: string;

  constructor() {
    super();
    $init(this);
  }

}
$class(SuitTemplateInfo, "ddt.data.goods.SuitTemplateInfo", {
  fields(this: SuitTemplateInfo) {
    this.SuitId ??= null;
    this.SuitName ??= null;
    this.ContainEquip ??= null;
    this.EqipCount1 ??= null;
    this.EqipCount2 ??= null;
    this.EqipCount3 ??= null;
    this.EqipCount4 ??= null;
    this.EqipCount5 ??= null;
    this.SkillDescribe1 ??= null;
    this.SkillDescribe2 ??= null;
    this.SkillDescribe3 ??= null;
    this.SkillDescribe4 ??= null;
    this.SkillDescribe5 ??= null;
    this.Skill1 ??= null;
    this.Skill2 ??= null;
    this.Skill3 ??= null;
    this.Skill4 ??= null;
    this.Skill5 ??= null;
  },
  describe: "v:SuitId:String;v:SuitName:String;v:ContainEquip:String;v:EqipCount1:String;v:EqipCount2:String;v:EqipCount3:String;v:EqipCount4:String;v:EqipCount5:String;v:SkillDescribe1:String;v:SkillDescribe2:String;v:SkillDescribe3:String;v:SkillDescribe4:String;v:SkillDescribe5:String;v:Skill1:String;v:Skill2:String;v:Skill3:String;v:Skill4:String;v:Skill5:String",
});
