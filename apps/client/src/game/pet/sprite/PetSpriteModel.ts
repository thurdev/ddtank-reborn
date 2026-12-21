// Gerado de `pet/sprite/PetSpriteModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { SelfInfo } from "../../ddt/data/player/SelfInfo";
import { Event } from "@ddt/flash/events/Event";
import type { PetInfo } from "../date/PetInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class PetSpriteModel extends EventDispatcher {
  declare _currentPet: PetInfo;
  declare _petSwitcher: boolean;

  static readonly CURRENT_PET_CHANGED: string = "currentPetChanged";
  static readonly HUNGER_CHANGED: string = "hungerChanged";
  static readonly GP_CHANGED: string = "gpChanged";

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this.initEvents();
  }

  get petSwitcher(): boolean {
    return this._petSwitcher;
  }

  set petSwitcher(param1: boolean) {
    this._petSwitcher = param1;
  }

  initEvents(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__updatePet"));
  }

  __updatePet(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(SelfInfo.PET) != null) {
      return;
    }
    if (this._currentPet != PlayerManager.Instance.Self.currentPet) {
      this.currentPet = PlayerManager.Instance.Self.currentPet;
    }
  }

  set currentPet(param1: PetInfo) {
    if (param1 == this._currentPet) {
      return;
    }
    this._currentPet = param1;
    this.dispatchEvent(new Event(PetSpriteModel.CURRENT_PET_CHANGED));
  }

  __gpChanged(): void {
    this.dispatchEvent(new Event(PetSpriteModel.GP_CHANGED));
  }

  __hungerChanged(param1: Event): void {
    this.dispatchEvent(new Event(PetSpriteModel.HUNGER_CHANGED));
  }

  get currentPet(): PetInfo {
    return this._currentPet;
  }

}
$class(PetSpriteModel, "pet.sprite.PetSpriteModel", {
  fields(this: PetSpriteModel) {
    this._currentPet ??= null;
    this._petSwitcher = true;
  },
  describe: "a:petSwitcher:Boolean:readwrite;a:currentPet:pet.date::PetInfo:readwrite",
});
