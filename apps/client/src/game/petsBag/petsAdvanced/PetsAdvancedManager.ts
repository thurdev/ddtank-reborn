// Gerado de `petsBag/petsAdvanced/PetsAdvancedManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { PetStarExpData } from "../data/PetStarExpData";
import type { PetFightPropertyData } from "../data/PetFightPropertyData";
import type { PetsFormData } from "../data/PetsFormData";
import type { PetsAdvancedFrame } from "./PetsAdvancedFrame";
import type { PetMoePropertyInfo } from "../data/PetMoePropertyInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { PetsRisingStarDataAnalyzer } from "./PetsRisingStarDataAnalyzer";
import type { PetsEvolutionDataAnalyzer } from "./PetsEvolutionDataAnalyzer";
import type { PetsFormDataAnalyzer } from "./PetsFormDataAnalyzer";
import type { PetMoePropertyAnalyzer } from "../../ddt/data/analyze/PetMoePropertyAnalyzer";

export class PetsAdvancedManager extends EventDispatcher {
  declare currentViewType: number;
  declare risingStarDataList: PetStarExpData[];
  declare evolutionDataList: PetFightPropertyData[];
  declare formDataList: PetsFormData[];
  declare isAllMovieComplete: boolean;
  declare isPetsAdvancedViewShow: boolean;
  declare frame: PetsAdvancedFrame;
  declare petMoePropertyList: PetMoePropertyInfo[];

  static _instance: PetsAdvancedManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get Instance(): PetsAdvancedManager {
    if (PetsAdvancedManager._instance == null) {
      PetsAdvancedManager._instance = new PetsAdvancedManager();
    }
    return PetsAdvancedManager._instance;
  }

  risingStarDataComplete(param1: PetsRisingStarDataAnalyzer): void {
    this.risingStarDataList = param1.list;
  }

  evolutionDataComplete(param1: PetsEvolutionDataAnalyzer): void {
    this.evolutionDataList = param1.list;
  }

  formDataComplete(param1: PetsFormDataAnalyzer): void {
    this.formDataList = param1.list;
  }

  moePropertyComplete(param1: PetMoePropertyAnalyzer): void {
    this.petMoePropertyList = param1.list;
  }

  showPetsAdvancedFrame(): void {
    this.frame = ComponentFactory.Instance.creatCustomObject("petsBag.PetsAdvancedFrame");
    this.frame.titleText = LanguageMgr.GetTranslation("ddt.pets.advancedTxt");
    LayerManager.Instance.addToLayer(this.frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  getFormDataIndexByTempId(param1: number): number {
    param1 |= 0;
    var _loc2_: number = -1;
    var _loc3_: number = 0;
    while (_loc3_ < this.formDataList.length) {
      if (param1 == this.formDataList[_loc3_].TemplateID) {
        _loc2_ = _loc3_;
        break;
      }
      _loc3_++;
    }
    return _loc2_;
  }

}
$class(PetsAdvancedManager, "petsBag.petsAdvanced.PetsAdvancedManager", {
  fields(this: PetsAdvancedManager) {
    this.currentViewType ??= 0;
    this.risingStarDataList ??= null;
    this.evolutionDataList ??= null;
    this.formDataList ??= null;
    this.isAllMovieComplete = true;
    this.isPetsAdvancedViewShow ??= false;
    this.frame ??= null;
    this.petMoePropertyList ??= null;
  },
  describe: "v:currentViewType:int;v:risingStarDataList:__AS3__.vec::Vector.<petsBag.data::PetStarExpData>;v:evolutionDataList:__AS3__.vec::Vector.<petsBag.data::PetFightPropertyData>;v:formDataList:__AS3__.vec::Vector.<petsBag.data::PetsFormData>;v:isAllMovieComplete:Boolean;v:isPetsAdvancedViewShow:Boolean;v:frame:petsBag.petsAdvanced::PetsAdvancedFrame;v:petMoePropertyList:__AS3__.vec::Vector.<petsBag.data::PetMoePropertyInfo>",
});
