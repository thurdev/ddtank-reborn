// Gerado de `game/model/Pet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import type { PetInfo } from "../../pet/date/PetInfo";

export class Pet extends EventDispatcher {
  declare _MP: number;
  declare _maxMP: number;
  declare _petInfo: PetInfo;
  declare _petBeatInfo: Dictionary;

  constructor(param1: PetInfo) {
    super();
    $init(this);
    this._petInfo = param1;
  }

  get petInfo(): PetInfo {
    return this._petInfo;
  }

  get MP(): number {
    return this._MP;
  }

  set MP(param1: number) {
    param1 |= 0;
    if (param1 == this._MP) {
      return;
    }
    this._MP = param1;
    this.dispatchEvent(new LivingEvent(LivingEvent.PET_MP_CHANGE));
  }

  get MaxMP(): number {
    return this._maxMP;
  }

  set MaxMP(param1: number) {
    param1 |= 0;
    this._maxMP = param1;
  }

  get equipedSkillIDs(): any[] {
    return this._petInfo.equipdSkills.list;
  }

  useSkill(param1: number, param2: boolean): void {
    param1 |= 0;
    this.dispatchEvent(new LivingEvent(LivingEvent.USE_PET_SKILL, param1));
  }

  get petBeatInfo(): Dictionary {
    return this._petBeatInfo;
  }

}
$class(Pet, "game.model.Pet", {
  fields(this: Pet) {
    this._MP ??= 0;
    this._maxMP = 100;
    this._petInfo ??= null;
    this._petBeatInfo ??= null;
    this._petBeatInfo = new Dictionary();
  },
  describe: "a:petInfo:pet.date::PetInfo:readonly;a:MP:int:readwrite;a:MaxMP:int:readwrite;a:equipedSkillIDs:Array:readonly;a:petBeatInfo:flash.utils::Dictionary:readonly",
});
