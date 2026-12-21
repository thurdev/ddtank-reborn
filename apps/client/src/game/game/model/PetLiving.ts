// Gerado de `game/model/PetLiving.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Living } from "./Living";
import { StringUtils } from "../../com/pickgliss/utils/StringUtils";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { PetSkillManager } from "../../ddt/manager/PetSkillManager";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { Player } from "./Player";
import type { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";

export class PetLiving extends Living {
  declare _petinfo: PetInfo;
  declare _master: Player;
  declare _usedSkill: any[];
  declare _mp: number;
  declare _maxMp: number;

  constructor(param1: PetInfo, param2: Player, param3: number, param4: number, param5: number) {
    param3 |= 0; param4 |= 0; param5 |= 0;
    super(-1, param4, param5);
    this._petinfo = param1;
    this._master = param2;
    this._mp = 0;
    this._maxMp = param1.MP;
    this._usedSkill = [];
  }

  get skills(): any[] {
    return this._petinfo.skills;
  }

  get equipedSkillIDs(): any[] {
    return this._petinfo.equipdSkills.list;
  }

  get master(): Player {
    return this._master;
  }

  get name(): string {
    return this._petinfo.Name;
  }

  get actionMovieName(): string {
    return "pet.asset.game." + StringUtils.trim(this._petinfo.GameAssetUrl);
  }

  get assetUrl(): string {
    return StringUtils.trim(this._petinfo.GameAssetUrl);
  }

  get assetReady(): boolean {
    return ModuleLoader.hasDefinition(this.actionMovieName);
  }

  get MP(): number {
    return this._mp;
  }

  set MP(param1: number) {
    param1 |= 0;
    if (this._mp == param1) {
      return;
    }
    this._mp = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.PET_MP_CHANGE));
  }

  set MaxMP(param1: number) {
    param1 |= 0;
    this._maxMp = param1;
  }

  get MaxMP(): number {
    return this._maxMp;
  }

  get livingPetInfo(): PetInfo {
    return this._petinfo;
  }

  useSkill(param1: number, param2: boolean): void {
    param1 |= 0;
    var _loc3_: PetSkillTemplateInfo = PetSkillManager.getSkillByID(param1);
    if (_loc3_ && param2) {
      this.MP -= _loc3_.CostMP;
    }
    this.dispatchEvent(new LivingEvent(LivingEvent.USE_PET_SKILL, param1, 0, param2));
  }

  set name(value: any) { super.name = value; }
  set actionMovieName(value: any) { super.actionMovieName = value; }
}
$class(PetLiving, "game.model.PetLiving", {
  fields(this: PetLiving) {
    this._petinfo ??= null;
    this._master ??= null;
    this._usedSkill ??= null;
    this._mp ??= 0;
    this._maxMp ??= 0;
  },
  describe: "a:skills:Array:readonly;a:equipedSkillIDs:Array:readonly;a:master:game.model::Player:readonly;a:name:String:readonly;a:actionMovieName:String:readonly;a:assetUrl:String:readonly;a:assetReady:Boolean:readonly;a:MP:int:readwrite;a:MaxMP:int:readwrite;a:livingPetInfo:pet.date::PetInfo:readonly",
});
