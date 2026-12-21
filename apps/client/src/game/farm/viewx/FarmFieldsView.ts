// Gerado de `farm/viewx/FarmFieldsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { FarmFieldBlock } from "./FarmFieldBlock";
import { FarmModelController } from "../FarmModelController";
import { FarmEvent } from "../event/FarmEvent";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { SelectComposeItemEvent } from "../view/compose/event/SelectComposeItemEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { FieldVO } from "../modelx/FieldVO";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { PetFarmGuildeTaskType } from "../../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../../trainer/data/ArrowType";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { EquipType } from "../../ddt/data/EquipType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ConfirmKillCropAlertFrame } from "./ConfirmKillCropAlertFrame";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class FarmFieldsView extends Sprite {
  declare _fields: FarmFieldBlock[];
  declare _configmPnl: ConfirmKillCropAlertFrame;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initEvent(): void {
    FarmModelController.instance.addEventListener(FarmEvent.FIELDS_INFO_READY, $m(this, "__fieldInfoReady"));
    FarmModelController.instance.addEventListener(FarmEvent.HAS_SEEDING, $m(this, "__hasSeeding"));
    FarmModelController.instance.addEventListener(FarmEvent.FRUSH_FIELD, $m(this, "__frushField"));
    FarmModelController.instance.addEventListener(FarmEvent.GAIN_FIELD, $m(this, "__gainField"));
    FarmModelController.instance.addEventListener(FarmEvent.ACCELERATE_FIELD, $m(this, "__accelerateField"));
    FarmModelController.instance.addEventListener(FarmEvent.HELPER_SWITCH_FIELD, $m(this, "__helperSwitchHandler"));
    FarmModelController.instance.addEventListener(FarmEvent.HELPER_KEY_FIELD, $m(this, "__helperKeyHandler"));
    FarmModelController.instance.addEventListener(FarmEvent.KILLCROP_FIELD, $m(this, "__onKillcropField"));
    FarmModelController.instance.addEventListener(FarmEvent.BEGIN_HELPER, $m(this, "__setFields"));
    FarmModelController.instance.addEventListener(FarmEvent.STOP_HELPER, $m(this, "__frushField"));
  }

  remvoeEvent(): void {
    FarmModelController.instance.removeEventListener(FarmEvent.FIELDS_INFO_READY, $m(this, "__fieldInfoReady"));
    FarmModelController.instance.removeEventListener(FarmEvent.HAS_SEEDING, $m(this, "__hasSeeding"));
    FarmModelController.instance.removeEventListener(FarmEvent.FRUSH_FIELD, $m(this, "__frushField"));
    FarmModelController.instance.removeEventListener(FarmEvent.GAIN_FIELD, $m(this, "__gainField"));
    FarmModelController.instance.removeEventListener(FarmEvent.ACCELERATE_FIELD, $m(this, "__accelerateField"));
    FarmModelController.instance.removeEventListener(FarmEvent.HELPER_SWITCH_FIELD, $m(this, "__helperSwitchHandler"));
    FarmModelController.instance.removeEventListener(FarmEvent.HELPER_KEY_FIELD, $m(this, "__helperKeyHandler"));
    FarmModelController.instance.removeEventListener(FarmEvent.KILLCROP_FIELD, $m(this, "__onKillcropField"));
    FarmModelController.instance.removeEventListener(FarmEvent.BEGIN_HELPER, $m(this, "__setFields"));
    FarmModelController.instance.removeEventListener(FarmEvent.STOP_HELPER, $m(this, "__frushField"));
  }

  initView(): void {
    var _loc2_: FarmFieldBlock = null;
    this._fields = $vector(16, null);
    var _loc1_: number = 0;
    while (_loc1_ < 16) {
      _loc2_ = new FarmFieldBlock(_loc1_);
      PositionUtils.setPos(_loc2_, "farm.fieldsView.fieldPos" + _loc1_);
      _loc2_.addEventListener(SelectComposeItemEvent.KILLCROP_SHOW, $m(this, "__showComfigKillCrop"));
      this.addChild(_loc2_);
      this._fields[_loc1_] = _loc2_;
      _loc1_++;
    }
    this.__fieldInfoReady(null);
  }

  __setFields(param1: FarmEvent): void {
    this.setFieldByHelper();
  }

  setFieldByHelper(): void {
    var _loc3_: number = 0;
    if (PlayerManager.Instance.Self.ID != FarmModelController.instance.model.currentFarmerId) {
      return;
    }
    if (!PlayerManager.Instance.Self.isFarmHelper) {
      return;
    }
    var _loc1_: FieldVO[] = FarmModelController.instance.model.fieldsInfo;
    var _loc2_: number = 0;
    while (_loc2_ < FarmModelController.instance.model.fieldsInfo.length) {
      _loc3_ = int((new Date().getTime() - _loc1_[_loc2_].payTime.getTime()) / (1000 * 60 * 60));
      if (_loc1_[_loc2_].fieldValidDate > _loc3_ || _loc1_[_loc2_].fieldValidDate == -1) {
        this._fields[_loc2_].setBeginHelper(FarmModelController.instance.model.helperArray[1]);
      }
      _loc2_++;
    }
  }

  __fieldInfoReady(param1: FarmEvent): void {
    this.upFields();
    this.upFlagPlace();
    this.setFieldByHelper();
  }

  __hasSeeding(param1: FarmEvent): void {
    var _loc2_: number = 0;
    while (_loc2_ < 16) {
      if (this._fields[_loc2_].info.fieldID == FarmModelController.instance.model.seedingFieldInfo.fieldID) {
        this._fields[_loc2_].info = FarmModelController.instance.model.seedingFieldInfo;
        if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK4)) {
          PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.SEEDING);
        }
        break;
      }
      _loc2_++;
    }
    this.autoHelperHandler(FarmModelController.instance.model.seedingFieldInfo);
  }

  __frushField(param1: FarmEvent): void {
    if (FarmModelController.instance.model.currentFarmerId == PlayerManager.Instance.Self.ID) {
      this.upFields();
      this.upFlagPlace();
      this.setFieldByHelper();
    }
  }

  __gainField(param1: FarmEvent): void {
    var _loc2_: FieldVO = FarmModelController.instance.model.getfieldInfoById(FarmModelController.instance.model.gainFieldId);
    var _loc3_: number = 0;
    while (_loc3_ < 16) {
      if (this._fields[_loc3_].info.fieldID == FarmModelController.instance.model.gainFieldId) {
        this._fields[_loc3_].info = _loc2_;
        this.upFlagPlace();
        break;
      }
      _loc3_++;
    }
    if (_loc2_.isAutomatic) {
      this.autoHelperHandler(_loc2_);
    }
  }

  __accelerateField(param1: FarmEvent): void {
    var _loc2_: FieldVO = FarmModelController.instance.model.getfieldInfoById(FarmModelController.instance.model.matureId);
    var _loc3_: number = 0;
    while (_loc3_ < 16) {
      if (this._fields[_loc3_].info.fieldID == FarmModelController.instance.model.matureId) {
        this._fields[_loc3_].info = _loc2_;
        break;
      }
      _loc3_++;
    }
    this.autoHelperHandler(_loc2_);
  }

  __helperSwitchHandler(param1: FarmEvent): void {
    var _loc2_: number = 0;
    while (_loc2_ < 16) {
      if (this._fields[_loc2_].info.fieldID == FarmModelController.instance.model.isAutoId) {
        this._fields[_loc2_].info = FarmModelController.instance.model.getfieldInfoById(FarmModelController.instance.model.isAutoId);
        return;
      }
      _loc2_++;
    }
  }

  __helperKeyHandler(param1: FarmEvent): void {
    var _loc3_: number = 0;
    var _loc2_: any[] = FarmModelController.instance.model.batchFieldIDArray;
    for (_loc3_ of $each(_loc2_)) {
      this._fields[_loc3_].info = FarmModelController.instance.model.getfieldInfoById(_loc3_);
    }
  }

  __onKillcropField(param1: FarmEvent): void {
    var _loc2_: FieldVO = FarmModelController.instance.model.getfieldInfoById(FarmModelController.instance.model.killCropId);
    var _loc3_: number = 0;
    while (_loc3_ < 16) {
      if (this._fields[_loc3_].info.fieldID == FarmModelController.instance.model.killCropId) {
        this._fields[_loc3_].info = _loc2_;
        return;
      }
      _loc3_++;
    }
  }

  upFields(): void {
    var _loc5_: number = 0;
    var _loc1_: any[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    var _loc2_: FieldVO[] = FarmModelController.instance.model.fieldsInfo;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc5_ = _loc2_[_loc3_].fieldID;
      if (this._fields[_loc5_]) {
        this._fields[_loc5_].info = _loc2_[_loc3_];
        this.autoHelperHandler(this._fields[_loc5_].info);
        _loc1_.splice(_loc1_.indexOf(_loc5_), 1);
      }
      _loc3_++;
    }
    var _loc4_: number = 0;
    while (_loc4_ < _loc1_.length) {
      this._fields[_loc1_[_loc4_]].info = null;
      _loc4_++;
    }
  }

  upFlagPlace(): void {
    var _loc2_: FieldVO[] = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc1_: any[] = [8, 9, 10, 11, 12, 13, 14, 15];
    if (FarmModelController.instance.model.currentFarmerId == PlayerManager.Instance.Self.ID) {
      _loc2_ = FarmModelController.instance.model.fieldsInfo;
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length) {
        if (_loc2_[_loc3_].fieldID >= 8 && (_loc2_[_loc3_].isDig || _loc2_[_loc3_].seedID != 0)) {
          _loc1_.splice(_loc1_.indexOf(_loc2_[_loc3_].fieldID), 1);
          this._fields[_loc2_[_loc3_].fieldID].flag = false;
        }
        _loc3_++;
      }
      _loc4_ = 0;
      while (_loc4_ < _loc1_.length) {
        if (_loc4_ == 0) {
          this._fields[_loc1_[_loc4_]].flag = true;
        }
        else {
          this._fields[_loc1_[_loc4_]].flag = false;
        }
        _loc4_++;
      }
    }
    else {
      _loc5_ = 0;
      while (_loc5_ < _loc1_.length) {
        this._fields[_loc1_[_loc5_]].flag = false;
        _loc5_++;
      }
    }
  }

  __showComfigKillCrop(param1: SelectComposeItemEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: FieldVO = $as(param1.data, FieldVO);
    this._configmPnl = ComponentFactory.Instance.creatComponentByStylename("farm.confirmKillCropAlertFrame");
    this._configmPnl.cropName(ItemManager.Instance.getTemplateById(_loc2_.seedID).Name, _loc2_.isAutomatic);
    this._configmPnl.fieldId = _loc2_.fieldID;
    this._configmPnl.addEventListener(SelectComposeItemEvent.KILLCROP_CLICK, $m(this, "__killCropClick"));
    LayerManager.Instance.addToLayer(this._configmPnl, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __killCropClick(param1: SelectComposeItemEvent): void {
    var _loc2_: number = $as(param1.data, "int");
    if (_loc2_ != -1) {
      FarmModelController.instance.killCrop(_loc2_);
    }
    if (this._configmPnl) {
      this._configmPnl.removeEventListener(SelectComposeItemEvent.KILLCROP_CLICK, $m(this, "__killCropClick"));
    }
    this.dispatchEvent(new SelectComposeItemEvent(SelectComposeItemEvent.KILLCROP_ICON));
  }

  autoHelperHandler(param1: FieldVO): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: number = 0;
    var _loc4_: InventoryItemInfo = null;
    if (FarmModelController.instance.model.currentFarmerId == PlayerManager.Instance.Self.ID && param1 && param1.isAutomatic) {
      if (param1.seedID == 0 && param1.isDig && param1.autoSeedID != 0) {
        _loc2_ = FarmModelController.instance.model.findItemInfo(EquipType.SEED, param1.autoSeedID);
        if (_loc2_) {
          if (_loc2_.CategoryID == EquipType.SEED && _loc2_.Count > 0) {
            if (_loc2_.Count == 1) {
              return;
            }
          }
        }
      }
      if (param1.seedID != 0 && param1.autoFertilizerID != 0 && param1.AccelerateTime == 0) {
        _loc3_ = 1;
        _loc4_ = FarmModelController.instance.model.findItemInfo(EquipType.MANURE, param1.autoFertilizerID);
        if (_loc4_) {
          if (_loc4_.CategoryID == EquipType.MANURE && _loc4_.Count > 0) {
            FarmModelController.instance.accelerateField(_loc3_, param1.fieldID, param1.autoFertilizerID);
            if (_loc4_.Count == 1) {
              return;
            }
          }
        }
      }
      if (param1.plantGrownPhase == 2) {
        FarmModelController.instance.getHarvest(param1.fieldID);
      }
    }
  }

  dispose(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 16) {
      if (this._fields[_loc1_]) {
        this._fields[_loc1_].removeEventListener(SelectComposeItemEvent.KILLCROP_SHOW, $m(this, "__showComfigKillCrop"));
        ObjectUtils.disposeObject(this._fields[_loc1_]);
        this._fields[_loc1_] = null;
      }
      _loc1_++;
    }
    this.remvoeEvent();
    this._fields = null;
    if (this._configmPnl) {
      ObjectUtils.disposeObject(this._configmPnl);
    }
    this._configmPnl = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get fields(): FarmFieldBlock[] {
    return this._fields;
  }

}
$class(FarmFieldsView, "farm.viewx.FarmFieldsView", {
  implements: [Disposeable],
  fields(this: FarmFieldsView) {
    this._fields ??= null;
    this._configmPnl ??= null;
  },
  describe: "a:fields:__AS3__.vec::Vector.<farm.viewx::FarmFieldBlock>:readonly",
});
