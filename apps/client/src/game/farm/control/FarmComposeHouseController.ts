// Gerado de `farm/control/FarmComposeHouseController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ComposeHouseModel } from "../view/compose/model/ComposeHouseModel";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TimeManager } from "../../ddt/manager/TimeManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { PetconfigAnalyzer } from "../../ddt/data/analyze/PetconfigAnalyzer";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { FoodComposeListAnalyzer } from "../analyzer/FoodComposeListAnalyzer";
import type { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { FoodComposeListTemplateInfo } from "../view/compose/vo/FoodComposeListTemplateInfo";
import type { PetTemplateInfo } from "../../pet/date/PetTemplateInfo";

export class FarmComposeHouseController extends EventDispatcher {
  declare composeHouseModel: ComposeHouseModel;

  static _instance: FarmComposeHouseController = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static instance(): FarmComposeHouseController {
    if (!FarmComposeHouseController._instance) {
      FarmComposeHouseController._instance = new FarmComposeHouseController();
    }
    return FarmComposeHouseController._instance;
  }

  setup(): void {
    this.composeHouseModel = new ComposeHouseModel();
  }

  getResultPages(param1: number = 10): number {
    param1 |= 0;
    var _loc2_: InventoryItemInfo[] = this.getAllItems();
    var _loc3_: number = int(Math.ceil(_loc2_.length / param1));
    return int(_loc3_ == 0 ? int(1) : int(_loc3_));
  }

  getAllItems(): InventoryItemInfo[] {
    var _loc2_: InventoryItemInfo = null;
    var _loc1_: InventoryItemInfo[] = [];
    for (_loc2_ of $each(this.composeHouseModel.items)) {
      _loc1_.push(_loc2_);
    }
    return _loc1_;
  }

  getItemsByPage(param1: number, param2: number = 10): InventoryItemInfo[] {
    param1 |= 0; param2 |= 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc3_: InventoryItemInfo[] = [];
    var _loc4_: InventoryItemInfo[] = this.getAllItems();
    var _loc5_: number = int(Math.ceil(_loc4_.length / param2));
    if (param1 > 0 && param1 <= _loc5_) {
      _loc6_ = 0 + param2 * (param1 - 1);
      _loc7_ = int(Math.min(_loc4_.length - _loc6_, param2));
      _loc8_ = 0;
      while (_loc8_ < _loc7_) {
        _loc3_.push(_loc4_[_loc6_ + _loc8_]);
        _loc8_++;
      }
    }
    return _loc3_;
  }

  setupFoodComposeList(param1: FoodComposeListAnalyzer): void {
    this.composeHouseModel.foodComposeList = param1.list;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      if (param1.loader.analyzer.message != null) {
        _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
      }
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), _loc2_, LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm"), "", false, false, false, 0, null, "farmSimpleAlert");
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  getComposeDetailByID(param1: number): FoodComposeListTemplateInfo[] {
    param1 |= 0;
    return this.composeHouseModel.foodComposeList.get(param1);
  }

  getNextUpdatePetTimes(): string {
    var _loc1_: Date = TimeManager.Instance.Now();
    var _loc2_: number = 24 - _loc1_.getHours();
    var _loc3_: number = 0;
    if (_loc1_.getMinutes() > 0) {
      _loc2_--;
      _loc3_ = 60 - _loc1_.getMinutes();
    }
    return String(_loc2_) + LanguageMgr.GetTranslation("hour") + String(_loc3_) + LanguageMgr.GetTranslation("minute") + LanguageMgr.GetTranslation("ddt.farms.refreshPetsLastTimes");
  }

  isFourStarPet(param1: any[]): boolean {
    var _loc3_: PetTemplateInfo = null;
    var _loc2_: boolean = false;
    for (_loc3_ of $each(param1)) {
      if (_loc3_.StarLevel == 4) {
        _loc2_ = true;
        break;
      }
    }
    return _loc2_;
  }

  refreshVolume(): string {
    return String(PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(PetconfigAnalyzer.PetCofnig.FreeRefereshID));
  }

}
$class(FarmComposeHouseController, "farm.control.FarmComposeHouseController", {
  fields(this: FarmComposeHouseController) {
    this.composeHouseModel ??= null;
  },
  describe: "v:composeHouseModel:farm.view.compose.model::ComposeHouseModel",
});
