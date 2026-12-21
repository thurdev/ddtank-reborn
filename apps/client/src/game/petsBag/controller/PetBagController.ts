// Gerado de `petsBag/controller/PetBagController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PetBagModel } from "../model/PetBagModel";
import { Timer } from "@ddt/flash/utils/Timer";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { PetEquipData } from "../../pet/date/PetEquipData";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { UIModuleEvent } from "../../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../../ddt/data/UIModuleTypes";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { NewHandContainer } from "../../trainer/view/NewHandContainer";
import { TaskManager } from "../../ddt/manager/TaskManager";
import { ArrowType } from "../../trainer/data/ArrowType";
import type { PetsBagOutView } from "../view/PetsBagOutView";
import type { PetInfo } from "../../pet/date/PetInfo";
import type { PetTemplateInfo } from "../../pet/date/PetTemplateInfo";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { PetFarmGuildeInfo } from "../data/PetFarmGuildeInfo";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class PetBagController extends EventDispatcher {
  declare isOtherPetViewOpen: boolean;
  declare petModel: PetBagModel;
  declare isEquip: boolean;
  declare _view: PetsBagOutView;
  declare _newPetInfo: PetInfo;
  declare _popuMsg: any[];
  declare _timer: Timer;

  static _instance: PetBagController = null;

  constructor() {
    super();
    $init(this);
  }

  static instance(): PetBagController {
    if (!PetBagController._instance) {
      PetBagController._instance = new PetBagController();
    }
    return PetBagController._instance;
  }

  set newPetInfo(param1: PetInfo) {
    this._newPetInfo = param1;
  }

  get newPetInfo(): PetInfo {
    return this._newPetInfo;
  }

  get view(): PetsBagOutView {
    return this._view;
  }

  set view(param1: PetsBagOutView) {
    this._view = param1;
  }

  setup(): void {
    this.petModel = new PetBagModel();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.OPTION_CHANGE, $m(this, "__petGuildOptionChange"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.DEL_PET_EQUIP, $m(this, "delPetEquipHander"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.ADD_PET_EQUIP, $m(this, "addPetEquipHander"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PET_EAT, $m(this, "_eatPetsInfoHandler"));
  }

  _eatPetsInfoHandler(param1: CrazyTankSocketEvent): void {
    var _loc2_: DictionaryData = new DictionaryData();
    _loc2_.add("weaponExp", param1.pkg.readInt());
    _loc2_.add("weaponLevel", param1.pkg.readInt());
    _loc2_.add("clothesExp", param1.pkg.readInt());
    _loc2_.add("clothesLevel", param1.pkg.readInt());
    _loc2_.add("hatExp", param1.pkg.readInt());
    _loc2_.add("hatLevel", param1.pkg.readInt());
    if (this.petModel.eatPetsInfo.length == 0) {
      this.petModel.eatPetsLevelUp = false;
    }
    else if (_loc2_.weaponLevel > this.petModel.eatPetsInfo.weaponLevel || _loc2_.clothesLevel > this.petModel.eatPetsInfo.clothesLevel || _loc2_.hatLevel > this.petModel.eatPetsInfo.hatLevel) {
      this.petModel.eatPetsLevelUp = true;
    }
    else {
      this.petModel.eatPetsLevelUp = false;
    }
    this.petModel.eatPetsInfo = _loc2_;
  }

  addPetEquipHander(param1: CrazyTankSocketEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: string = null;
    var _loc7_: number = 0;
    var _loc8_: PetEquipData = null;
    var _loc9_: InventoryItemInfo = null;
    var _loc10_: InventoryItemInfo = null;
    var _loc2_: boolean = param1.pkg.readBoolean();
    if (_loc2_) {
      _loc3_ = param1.pkg.readInt();
      _loc4_ = param1.pkg.readInt();
      _loc5_ = param1.pkg.readInt();
      _loc6_ = param1.pkg.readDateString();
      _loc7_ = param1.pkg.readInt();
      _loc8_ = new PetEquipData();
      _loc8_.eqTemplateID = _loc5_;
      _loc8_.eqType = _loc4_;
      _loc8_.startTime = _loc6_;
      _loc8_.ValidDate = _loc7_;
      _loc9_ = new InventoryItemInfo();
      _loc9_.TemplateID = _loc8_.eqTemplateID;
      _loc9_.ValidDate = _loc8_.ValidDate;
      _loc9_.BeginDate = _loc8_.startTime;
      _loc9_.IsBinds = true;
      _loc9_.IsUsed = true;
      _loc9_.Place = _loc8_.eqType;
      _loc10_ = $as(ItemManager.fill(_loc9_), InventoryItemInfo);
      if (this.petModel.currentPetInfo.equipList.get(_loc4_)) {
        this.petModel.currentPetInfo.equipList.set(_loc4_, _loc10_);
      }
      else {
        this.petModel.currentPetInfo.equipList.add(_loc4_, _loc10_);
      }
      if (this._view && this._view.parent && _loc3_ == this.petModel.currentPetInfo.Place) {
        this._view.addPetEquip(_loc10_);
      }
    }
  }

  delPetEquipHander(param1: CrazyTankSocketEvent): void {
    var _loc2_: boolean = param1.pkg.readBoolean();
    var _loc3_: number = param1.pkg.readInt();
    var _loc4_: number = param1.pkg.readInt();
    if (_loc2_) {
      if (!this.petModel.currentPetInfo) {
        return;
      }
      if (this.petModel.currentPetInfo.equipList.get(_loc4_)) {
        this.petModel.currentPetInfo.equipList.remove(_loc4_);
      }
      if (this._view && this._view.parent && _loc3_ == this.petModel.currentPetInfo.Place) {
        this._view.delPetEquip(_loc3_, _loc4_);
      }
    }
  }

  pushMsg(param1: string): void {
    this._popuMsg.push(param1);
    if (!this._timer) {
      this._timer = new Timer(2000);
      this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__popu"));
      this._timer.start();
    }
  }

  __popu(param1: TimerEvent): void {
    var _loc2_: string = "";
    if (this._popuMsg.length > 0) {
      _loc2_ = this._popuMsg.shift();
      MessageTipManager.getInstance().show(_loc2_);
      ChatManager.Instance.sysChatYellow(_loc2_);
    }
    else {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__popu"));
      this._timer = null;
      this._popuMsg = [];
    }
  }

  getEquipdSkillIndex(): number {
    return this.view.getUnLockItemIndex();
  }

  getPetPic(param1: PetTemplateInfo, param2: number): string {
    param2 |= 0;
    var _loc3_: string = "";
    if (param2 < 30) {
      _loc3_ = param1.Pic + "/icon1";
    }
    else if (30 <= param2 && param2 < 50) {
      _loc3_ = param1.Pic + "/icon2";
    }
    else if (50 <= param2) {
      _loc3_ = param1.Pic + "/icon3";
    }
    return _loc3_;
  }

  getPicStrByLv(param1: PetInfo): string {
    var _loc2_: string = "";
    if (param1.Level < 30) {
      _loc2_ = param1.Pic + "/icon1";
    }
    else if (30 <= param1.Level && param1.Level < 50) {
      _loc2_ = param1.Pic + "/icon2";
    }
    else if (50 <= param1.Level) {
      _loc2_ = param1.Pic + "/icon3";
    }
    return _loc2_;
  }

  loadPetsGuildeUI(param1: Function): void {
    var __Finish: Function = null;
    __Finish = null;
    var callBack: Function = param1;
    __Finish = (param1: UIModuleEvent): void => {
      if (param1.module == UIModuleTypes.FARM_PET_TRAINER_UI) {
        UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, __Finish);
        this.petModel.isLoadPetTrainer = true;
        if (this.petModel.CurrentPetFarmGuildeArrow) {
          callBack(this.petModel.CurrentPetFarmGuildeArrow);
        }
      }
    };
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.FARM_PET_TRAINER_UI);
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, __Finish);
  }

  showLoadedArrow(param1: any): void {
    if (param1.id != 94 && param1.id != 119 && param1.id != 100) {
      NewHandContainer.Instance.showArrow(param1.id, param1.rotation, param1.arrowPos, param1.tip, param1.tipPos, param1.con, 0, true);
    }
  }

  showPetFarmGuildArrow(param1: number, param2: number, param3: string, param4: string = "", param5: string = "", param6: DisplayObjectContainer = null, param7: number = 0): void {
    param1 |= 0; param2 |= 0; param7 |= 0;
    if (this.petModel.isLoadPetTrainer) {
      if (this.petModel.preShowArrowID != 0) {
        if (param1 != this.petModel.nextShowArrowID) {
          return;
        }
      }
      this.setAvailableArrow(param1);
      if (param1 != 94) {
        NewHandContainer.Instance.showArrow(param1, param2, param3, param4, param5, param6, 0, true);
      }
    }
    else {
      this.petModel.CurrentPetFarmGuildeArrow = new Object();
      this.petModel.CurrentPetFarmGuildeArrow.id = param1;
      this.petModel.CurrentPetFarmGuildeArrow.rotation = param2;
      this.petModel.CurrentPetFarmGuildeArrow.arrowPos = param3;
      this.petModel.CurrentPetFarmGuildeArrow.tip = param4;
      this.petModel.CurrentPetFarmGuildeArrow.tipPos = param5;
      this.petModel.CurrentPetFarmGuildeArrow.con = param6;
      this.loadPetsGuildeUI($m(this, "showLoadedArrow"));
    }
  }

  setAvailableArrow(param1: number): boolean {
    param1 |= 0;
    var _loc2_: PetFarmGuildeInfo[] = null;
    var _loc3_: PetFarmGuildeInfo = null;
    for (_loc2_ of $each(this.petModel.petGuilde)) {
      for (_loc3_ of $each(_loc2_)) {
        if (_loc3_.arrowID == param1) {
          _loc3_.isFinish = true;
          this.petModel.nextShowArrowID = _loc3_.NextArrowID;
          this.petModel.preShowArrowID = _loc3_.PreArrowID;
          return true;
        }
      }
    }
    return false;
  }

  clearCurrentPetFarmGuildeArrow(param1: number): void {
    param1 |= 0;
    NewHandContainer.Instance.clearArrowByID(param1);
  }

  haveTaskOrderByID(param1: number): boolean {
    param1 |= 0;
    return TaskManager.instance.isAvailable(TaskManager.getQuestByID(param1));
  }

  isPetFarmGuildeTask(param1: number): boolean {
    param1 |= 0;
    return this.petModel.petGuilde.get(param1);
  }

  finishTask(): void {
    this.petModel.preShowArrowID = 0;
    this.petModel.nextShowArrowID = 0;
  }

  __petGuildOptionChange(param1: CrazyTankSocketEvent): void {
    var _loc4_: PackageIn = null;
    var _loc2_: number = 8;
    var _loc3_: boolean = true;
    if (param1) {
      _loc4_ = param1.pkg;
      _loc3_ = _loc4_.readBoolean();
      _loc2_ = _loc4_.readInt();
    }
    switch (_loc2_) {
      case 8:
        this.petModel.petGuildeOptionOnOff.add(ArrowType.CHOOSE_PET_SKILL, _loc2_);
        break;
      case 16:
        this.petModel.petGuildeOptionOnOff.add(ArrowType.USE_PET_SKILL, _loc2_);
    }
  }

}
$class(PetBagController, "petsBag.controller.PetBagController", {
  fields(this: PetBagController) {
    this.isOtherPetViewOpen = false;
    this.petModel ??= null;
    this.isEquip = false;
    this._view ??= null;
    this._newPetInfo ??= null;
    this._popuMsg ??= null;
    this._timer ??= null;
    this._popuMsg = [];
  },
  describe: "v:isOtherPetViewOpen:Boolean;v:petModel:petsBag.model::PetBagModel;v:isEquip:Boolean;a:newPetInfo:pet.date::PetInfo:readwrite;a:view:petsBag.view::PetsBagOutView:readwrite",
});
