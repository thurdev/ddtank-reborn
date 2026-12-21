// Gerado de `petsBag/model/PetBagModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { PetsAdvancedEvent } from "../event/PetsAdvancedEvent";
import { Event } from "@ddt/flash/events/Event";
import { ArrowType } from "../../trainer/data/ArrowType";
import { PetFarmGuildeInfo } from "../data/PetFarmGuildeInfo";
import { PetFarmGuildeTaskType } from "../data/PetFarmGuildeTaskType";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class PetBagModel extends EventDispatcher {
  declare _currentPetInfo: PetInfo;
  declare _currentPlayerInfo: PlayerInfo;
  declare _adoptPets: DictionaryData;
  declare _eatPetsInfo: DictionaryData;
  declare eatPetsLevelUp: boolean;
  declare _adoptItems: DictionaryData;
  declare isLoadPetTrainer: boolean;
  declare CurrentPetFarmGuildeArrow: any;
  declare IsFinishTask5: boolean;
  declare _petGuildeOptionOnOff: DictionaryData;
  declare _petGuilde: DictionaryData;
  declare nextShowArrowID: number;
  declare preShowArrowID: number;

  constructor() {
    super();
    $init(this);
  }

  get eatPetsInfo(): DictionaryData {
    if (this._eatPetsInfo == null) {
      this._eatPetsInfo = new DictionaryData();
    }
    return this._eatPetsInfo;
  }

  set eatPetsInfo(param1: DictionaryData) {
    this._eatPetsInfo = param1;
    this.dispatchEvent(new PetsAdvancedEvent(PetsAdvancedEvent.EAT_PETS_COMPLETE));
  }

  get adoptPets(): DictionaryData {
    if (this._adoptPets == null) {
      this._adoptPets = new DictionaryData();
    }
    return this._adoptPets;
  }

  get adoptItems(): DictionaryData {
    if (this._adoptItems == null) {
      this._adoptItems = new DictionaryData();
    }
    return this._adoptItems;
  }

  get currentPlayerInfo(): PlayerInfo {
    return this._currentPlayerInfo;
  }

  set currentPlayerInfo(param1: PlayerInfo) {
    this._currentPlayerInfo = param1;
  }

  get currentPetInfo(): PetInfo {
    return this._currentPetInfo;
  }

  set currentPetInfo(param1: PetInfo) {
    if (param1 == this._currentPetInfo) {
      return;
    }
    this._currentPetInfo = param1;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get petGuildeOptionOnOff(): DictionaryData {
    if (!this._petGuildeOptionOnOff) {
      this._petGuildeOptionOnOff = new DictionaryData();
      this._petGuildeOptionOnOff.add(ArrowType.CHOOSE_PET_SKILL, 0);
      this._petGuildeOptionOnOff.add(ArrowType.USE_PET_SKILL, 0);
    }
    return this._petGuildeOptionOnOff;
  }

  get petGuilde(): DictionaryData {
    if (this._petGuilde == null) {
      this._petGuilde = new DictionaryData();
      this.initPetGuilde(this._petGuilde);
    }
    return this._petGuilde;
  }

  initPetGuilde(param1: DictionaryData): void {
    var _loc2_: PetFarmGuildeInfo = null;
    var _loc3_: PetFarmGuildeInfo[] = null;
    _loc3_ = [];
    _loc2_ = new PetFarmGuildeInfo();
    _loc2_.arrowID = ArrowType.OPEN_PET_BAG;
    _loc2_.PreArrowID = 0;
    _loc2_.NextArrowID = ArrowType.OPEN_PET_LABEL;
    _loc3_.push(_loc2_);
    _loc2_ = new PetFarmGuildeInfo();
    _loc2_.arrowID = ArrowType.OPEN_PET_LABEL;
    _loc2_.PreArrowID = ArrowType.OPEN_PET_BAG;
    _loc2_.NextArrowID = ArrowType.FEED_PET;
    _loc3_.push(_loc2_);
    _loc2_ = new PetFarmGuildeInfo();
    _loc2_.arrowID = ArrowType.FEED_PET;
    _loc2_.PreArrowID = ArrowType.OPEN_PET_LABEL;
    _loc2_.NextArrowID = 0;
    _loc3_.push(_loc2_);
    this._petGuilde.add(PetFarmGuildeTaskType.PET_TASK2, _loc3_);
    _loc2_ = new PetFarmGuildeInfo();
    _loc2_.arrowID = ArrowType.JOIN_GAME;
    _loc2_.PreArrowID = 0;
    _loc2_.NextArrowID = 0;
    _loc3_.push(_loc2_);
    this._petGuilde.add(PetFarmGuildeTaskType.PET_TASK3, _loc3_);
  }

}
$class(PetBagModel, "petsBag.model.PetBagModel", {
  fields(this: PetBagModel) {
    this._currentPetInfo ??= null;
    this._currentPlayerInfo ??= null;
    this._adoptPets ??= null;
    this._eatPetsInfo ??= null;
    this.eatPetsLevelUp ??= false;
    this._adoptItems ??= null;
    this.isLoadPetTrainer ??= false;
    this.CurrentPetFarmGuildeArrow ??= null;
    this.IsFinishTask5 = false;
    this._petGuildeOptionOnOff ??= null;
    this._petGuilde ??= null;
    this.nextShowArrowID = 0;
    this.preShowArrowID = 0;
  },
  describe: "v:eatPetsLevelUp:Boolean;v:isLoadPetTrainer:Boolean;v:CurrentPetFarmGuildeArrow:Object;v:IsFinishTask5:Boolean;v:nextShowArrowID:int;v:preShowArrowID:int;a:eatPetsInfo:road7th.data::DictionaryData:readwrite;a:adoptPets:road7th.data::DictionaryData:readonly;a:adoptItems:road7th.data::DictionaryData:readonly;a:currentPlayerInfo:ddt.data.player::PlayerInfo:readwrite;a:currentPetInfo:pet.date::PetInfo:readwrite;a:petGuildeOptionOnOff:road7th.data::DictionaryData:readonly;a:petGuilde:road7th.data::DictionaryData:readonly",
});
