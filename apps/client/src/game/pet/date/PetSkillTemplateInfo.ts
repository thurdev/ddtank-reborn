// Gerado de `pet/date/PetSkillTemplateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class PetSkillTemplateInfo extends EventDispatcher {
  declare ID: number;
  declare Name: string;
  declare ElementIDs: any[];
  declare Description: string;
  declare _ballType: number;
  declare NewBallID: number;
  declare CostMP: number;
  declare Pic: string;
  declare Action: string;
  declare _effectPic: string;
  declare Delay: number;
  declare ColdDown: number;
  declare GameType: number;
  declare Probability: number;

  static readonly BALL_TYPE_0: number = 0;
  static readonly BALL_TYPE_1: number = 1;
  static readonly BALL_TYPE_2: number = 2;
  static readonly BALL_TYPE_3: number = 3;

  constructor() {
    super();
    $init(this);
  }

  get BallType(): number {
    return this._ballType;
  }

  set BallType(param1: number) {
    param1 |= 0;
    this._ballType = param1;
  }

  get EffectPic(): string {
    return this._effectPic;
  }

  get EffectClassLink(): string {
    return "asset.game.skill.effect." + this._effectPic;
  }

  set EffectPic(param1: string) {
    this._effectPic = param1;
  }

  get isActiveSkill(): boolean {
    return this.Probability == -1;
  }

}
$class(PetSkillTemplateInfo, "pet.date.PetSkillTemplateInfo", {
  fields(this: PetSkillTemplateInfo) {
    this.ID ??= 0;
    this.Name ??= null;
    this.ElementIDs ??= null;
    this.Description ??= null;
    this._ballType ??= 0;
    this.NewBallID ??= 0;
    this.CostMP ??= 0;
    this.Pic ??= null;
    this.Action ??= null;
    this._effectPic ??= null;
    this.Delay ??= 0;
    this.ColdDown ??= 0;
    this.GameType ??= 0;
    this.Probability ??= 0;
  },
  describe: "v:ID:int;v:Name:String;v:ElementIDs:Array;v:Description:String;v:NewBallID:int;v:CostMP:int;v:Pic:String;v:Action:String;v:Delay:int;v:ColdDown:int;v:GameType:int;v:Probability:int;a:BallType:int:readwrite;a:EffectPic:String:readwrite;a:EffectClassLink:String:readonly;a:isActiveSkill:Boolean:readonly",
});
