// Gerado de `pet/date/PetInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PetTemplateInfo } from "./PetTemplateInfo";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { Event } from "@ddt/flash/events/Event";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import type { PetSkill } from "./PetSkill";

export class PetInfo extends PetTemplateInfo {
  declare ID: number;
  declare UserID: number;
  declare equipList: DictionaryData;
  declare _skills: DictionaryData;
  declare _equipedSkills: DictionaryData;
  declare Attack: number;
  declare Defence: number;
  declare Luck: number;
  declare Agility: number;
  declare Blood: number;
  declare Damage: number;
  declare Guard: number;
  declare AttackGrow: number;
  declare DefenceGrow: number;
  declare LuckGrow: number;
  declare AgilityGrow: number;
  declare BloodGrow: number;
  declare DamageGrow: number;
  declare GuardGrow: number;
  declare currentStarExp: number;
  declare Level: number;
  declare _gp: number;
  declare MaxGP: number;
  declare _hunger: number;
  declare MaxActiveSkillCount: number;
  declare MaxStaticSkillCount: number;
  declare MaxSkillCount: number;
  declare PaySkillCount: number;
  declare Place: number;
  declare FightPower: number;
  declare IsEquip: boolean;
  declare PetHappyStar: number;

  static readonly HUNGER_CHANGED: string = "hunger";
  static readonly GP_CHANGED: string = "gp";
  static readonly FULL_MAX_VALUE: number = 10000;

  constructor() {
    super();
    this.equipList = new DictionaryData();
    this._skills = new DictionaryData();
    this._equipedSkills = new DictionaryData();
  }

  get equipdSkills(): DictionaryData {
    return this._equipedSkills;
  }

  set GP(param1: number) {
    param1 |= 0;
    if (this._gp == param1) {
      return;
    }
    this._gp = param1;
    this.dispatchEvent(new Event(PetInfo.GP_CHANGED));
  }

  get GP(): number {
    return this._gp;
  }

  set Hunger(param1: number) {
    param1 |= 0;
    if (param1 == this._hunger) {
      return;
    }
    this._hunger = param1;
    this.dispatchEvent(new Event(PetInfo.HUNGER_CHANGED));
  }

  get Hunger(): number {
    return this._hunger;
  }

  get skills(): any[] {
    return this._skills.list.concat();
  }

  addSkill(param1: PetSkill): void {
    this._skills.add(param1.ID, param1);
  }

  clearSkills(): void {
    this._skills.clear();
  }

  clearEquipedSkills(): void {
    this._equipedSkills.clear();
  }

  removeSkillByID(param1: number): void {
    param1 |= 0;
    this._skills.remove(param1);
  }

  hasSkill(param1: number): boolean {
    param1 |= 0;
    return Boolean(this._skills.get(param1));
  }

  get actionMovieName(): string {
    return "pet.asset.game." + this.GameAssetUrl;
  }

  get assetReady(): boolean {
    return ModuleLoader.hasDefinition(this.actionMovieName);
  }

}
$class(PetInfo, "pet.date.PetInfo", {
  fields(this: PetInfo) {
    this.ID ??= 0;
    this.UserID ??= 0;
    this.equipList ??= null;
    this._skills ??= null;
    this._equipedSkills ??= null;
    this.Attack ??= 0;
    this.Defence ??= 0;
    this.Luck ??= 0;
    this.Agility ??= 0;
    this.Blood ??= 0;
    this.Damage ??= 0;
    this.Guard ??= 0;
    this.AttackGrow ??= 0;
    this.DefenceGrow ??= 0;
    this.LuckGrow ??= 0;
    this.AgilityGrow ??= 0;
    this.BloodGrow ??= 0;
    this.DamageGrow ??= 0;
    this.GuardGrow ??= 0;
    this.currentStarExp ??= 0;
    this.Level ??= 0;
    this._gp ??= 0;
    this.MaxGP ??= 0;
    this._hunger ??= 0;
    this.MaxActiveSkillCount ??= 0;
    this.MaxStaticSkillCount ??= 0;
    this.MaxSkillCount ??= 0;
    this.PaySkillCount ??= 0;
    this.Place ??= 0;
    this.FightPower = 100;
    this.IsEquip ??= false;
    this.PetHappyStar ??= 0;
  },
  describe: "v:ID:int;v:UserID:int;v:equipList:road7th.data::DictionaryData;v:Attack:int;v:Defence:int;v:Luck:int;v:Agility:int;v:Blood:int;v:Damage:int;v:Guard:int;v:AttackGrow:int;v:DefenceGrow:int;v:LuckGrow:int;v:AgilityGrow:int;v:BloodGrow:int;v:DamageGrow:int;v:GuardGrow:int;v:currentStarExp:int;v:Level:int;v:MaxGP:int;v:MaxActiveSkillCount:int;v:MaxStaticSkillCount:int;v:MaxSkillCount:int;v:PaySkillCount:int;v:Place:int;v:FightPower:int;v:IsEquip:Boolean;v:PetHappyStar:int;a:equipdSkills:road7th.data::DictionaryData:readonly;a:GP:int:readwrite;a:Hunger:int:readwrite;a:skills:Array:readonly;a:actionMovieName:String:readonly;a:assetReady:Boolean:readonly",
});
