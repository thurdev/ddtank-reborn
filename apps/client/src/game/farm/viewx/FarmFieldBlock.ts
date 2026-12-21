// Gerado de `farm/viewx/FarmFieldBlock.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IAcceptDrag } from "../../ddt/interfaces/IAcceptDrag";
import { CountdownView } from "./CountdownView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { FarmEvent } from "../event/FarmEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FarmModelController } from "../FarmModelController";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PNGHitAreaFactory } from "../../com/pickgliss/utils/PNGHitAreaFactory";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { PetFarmGuildeTaskType } from "../../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../../trainer/data/ArrowType";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { FarmKillCropCell } from "./FarmKillCropCell";
import { SelectComposeItemEvent } from "../view/compose/event/SelectComposeItemEvent";
import { DragManager } from "../../ddt/manager/DragManager";
import { EquipType } from "../../ddt/data/EquipType";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import type { FieldVO } from "../modelx/FieldVO";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayLoader } from "../../com/pickgliss/loader/DisplayLoader";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Event } from "@ddt/flash/events/Event";
import type { DragEffect } from "../../bagAndInfo/cell/DragEffect";

export class FarmFieldBlock extends Sprite {
  declare _fieldId: number;
  declare _info: FieldVO;
  declare _picPath: string;
  declare _field: ScaleFrameImage;
  declare _flag: SimpleBitmapButton;
  declare _hitArea: Sprite;
  declare _loadingasset: MovieClip;
  declare _loader: DisplayLoader;
  declare _type: number;
  declare _plant: BaseButton;
  declare _countdown: CountdownView;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._fieldId = param1;
    this.initView();
    this.initEvent();
  }

  set flag(param1: boolean) {
    if (param1) {
      if (this._flag == null) {
        this._flag = ComponentFactory.Instance.creatComponentByStylename("farm.flag");
        this._flag.addEventListener(MouseEvent.CLICK, $m(this, "__flagClickHandler"));
        this.addChild(this._flag);
      }
    }
    else {
      if (this._flag) {
        ObjectUtils.disposeObject(this._flag);
      }
      this._flag = null;
    }
  }

  get info(): FieldVO {
    return this._info;
  }

  set info(param1: FieldVO) {
    if (this._info != param1) {
      this._type = -1;
    }
    this._info = param1;
    if (this._info) {
      if (this._info.isDig) {
        this._field.setFrame(1);
        this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
        this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
        this.addEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
        if (this._flag) {
          ObjectUtils.disposeObject(this._flag);
        }
        this._flag = null;
      }
      else {
        this._field.setFrame(2);
      }
      if (this._info.seedID != 0) {
        this.removeEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
        this._picPath = ItemManager.Instance.getTemplateById(this._info.seedID).Pic;
        this.loadIcon(this._info.plantGrownPhase);
        this.upTips();
      }
      else {
        this._type = -1;
        if (this._plant) {
          this._plant.visible = false;
        }
      }
    }
    else {
      this._type = -1;
      this._field.setFrame(2);
      if (this._flag) {
        ObjectUtils.disposeObject(this._flag);
      }
      this._flag = null;
      this._plant.visible = false;
    }
  }

  __onMouseClick(param1: MouseEvent): void {
    this.dispatchEvent(new FarmEvent(FarmEvent.FIELDBLOCK_CLICK));
  }

  upTips(): void {
    var _loc1_: string = null;
    var _loc2_: string = null;
    if (this._info && this._info.seedID != 0) {
      _loc1_ = ItemManager.Instance.getTemplateById(this.info.seedID).Name;
      _loc2_ = "";
      if (this._info.plantGrownPhase == 2) {
        _loc2_ = LanguageMgr.GetTranslation("ddt.farm.goods.grown", this._info.gainCount, ItemManager.Instance.getTemplateById(this._info.seedID).Property2);
      }
      else if (this._info.realNeedTime > 0) {
        if (this._info.realNeedTime / 60 == 0) {
          _loc2_ = LanguageMgr.GetTranslation("ddt.farm.goods.mini", this._info.realNeedTime % 60);
        }
        else {
          _loc2_ = LanguageMgr.GetTranslation("ddt.farm.goods.houer", int(this._info.realNeedTime / 60), this._info.realNeedTime % 60);
        }
        this._countdown.setCountdown(this._info.fieldID);
      }
      else {
        _loc2_ = LanguageMgr.GetTranslation("ddt.farm.goods.houer", 0, 0);
      }
      if (FarmModelController.instance.model.currentFarmerId == PlayerManager.Instance.Self.ID && this._info.realNeedTime > 0) {
        this._countdown.setFastBtnEnable(true);
      }
      else {
        this._countdown.setFastBtnEnable(false);
      }
      this._plant.tipData = LanguageMgr.GetTranslation("ddt.farm.goods.name", _loc1_, _loc2_);
    }
  }

  initEvent(): void {
  }

  setBeginHelper(param1: number): void {
    param1 |= 0;
    this._picPath = ItemManager.Instance.getTemplateById(param1).Pic;
    this.loadIcon(0);
    this._plant.tipData = LanguageMgr.GetTranslation("ddt.farms.fieldBlockSeedTips");
  }

  __onMouseOver(param1: MouseEvent): void {
    if (this._info) {
      this.filters = ComponentFactory.Instance.creatFilters("lightFilter");
    }
  }

  __onMouseOut(param1: MouseEvent): void {
    this.filters = [];
  }

  initView(): void {
    this._field = ComponentFactory.Instance.creatComponentByStylename("farm.fieldbg");
    this.addChild(this._field);
    this._hitArea = PNGHitAreaFactory.drawHitArea(DisplayUtils.getDisplayBitmapData(this._field));
    this.hitArea = this._hitArea;
    this._hitArea.alpha = 0;
    this.addChild(this._hitArea);
    this._plant = ComponentFactory.Instance.creatComponentByStylename("farm.plant");
    this.addChild(this._plant);
    this._plant.visible = false;
    this._plant.addEventListener(MouseEvent.CLICK, $m(this, "__plantClickHandler"));
    FarmModelController.instance.addEventListener(FarmEvent.FRUSH_FIELD, $m(this, "__frush"));
    FarmModelController.instance.addEventListener(FarmEvent.ACCELERATE_FIELD, $m(this, "__accelerate"));
    this._countdown = new CountdownView();
    PositionUtils.setPos(this._countdown, "assets.farm.countdownPos");
    this.addChild(this._countdown);
    this._countdown.visible = false;
  }

  __accelerate(param1: Event): void {
    if (FarmModelController.instance.model.matureId == this._fieldId) {
      this.upTips();
    }
  }

  __frush(param1: Event): void {
    this.upTips();
  }

  __plantClickHandler(param1: MouseEvent): void {
    if (PlayerManager.Instance.Self.isFarmHelper && PlayerManager.Instance.Self.ID == FarmModelController.instance.model.currentFarmerId) {
      return;
    }
    if (this._info.plantGrownPhase == 2) {
      if (PlayerManager.Instance.Self.bagLocked) {
        BaglockedManager.Instance.show();
        return;
      }
      FarmModelController.instance.getHarvest(this._info.fieldID);
      this.petFarmGuilde();
      FarmModelController.instance.updateFriendListStolen();
    }
    else {
      param1.stopImmediatePropagation();
      this._countdown.visible = true;
      this.stage.addEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  __onClick(param1: MouseEvent): void {
    if (this._countdown) {
      SoundManager.instance.play("008");
      this._countdown.visible = false;
      this.stage.removeEventListener(MouseEvent.CLICK, $m(this, "__onClick"));
    }
  }

  petFarmGuilde(): void {
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK5)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.GAINS);
    }
  }

  loadIcon(param1: number): void {
    param1 |= 0;
    if (this._type == param1) {
      return;
    }
    this._type = param1;
    this._loadingasset = ComponentFactory.Instance.creat("bagAndInfo.cell.BaseCellLoadingAsset");
    PositionUtils.setPos(this._loadingasset, "farm.farmFieldBlock.pos");
    this.addChild(this._loadingasset);
    if (this._loader) {
      this._loader = null;
    }
    if (this._plant) {
      ObjectUtils.disposeObject(this._plant);
      this._plant = null;
    }
    if (!this._plant) {
      this._plant = ComponentFactory.Instance.creatComponentByStylename("farm.plant");
      this.addChildAt(this._plant, this.numChildren - 2);
      this._plant.addEventListener(MouseEvent.CLICK, $m(this, "__plantClickHandler"));
    }
    this._loader = LoaderManager.Instance.creatLoader(PathManager.solveFieldPlantPath(this._picPath, param1), BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  __complete(param1: LoaderEvent): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__complete"));
    if (this._loader.isSuccess) {
      this._plant.backgound = $as(this._loader.content, Bitmap);
      this._plant.visible = true;
      if (this._loadingasset) {
        ObjectUtils.disposeObject(this._loadingasset);
      }
      this._loadingasset = null;
    }
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: number = 0;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if ($is(param1.source, FarmKillCropCell)) {
      if (this._info && this._info.seedID != 0) {
        this.dispatchEvent(new SelectComposeItemEvent(SelectComposeItemEvent.KILLCROP_SHOW, this._info));
      }
      else {
        DragManager.acceptDrag(this);
      }
    }
    else {
      _loc2_ = $as(param1.data, InventoryItemInfo);
      if (_loc2_) {
        if (this._info && this._info.seedID == 0 && this._info.isDig && _loc2_.CategoryID == EquipType.SEED && _loc2_.Count > 0) {
          FarmModelController.instance.sowSeed(this._fieldId, _loc2_.TemplateID);
          if (_loc2_.Count == 1) {
            return;
          }
        }
        else if (this._info && this._info.seedID != 0 && _loc2_.CategoryID == EquipType.MANURE && _loc2_.Count > 0) {
          _loc3_ = 0;
          FarmModelController.instance.accelerateField(_loc3_, this._fieldId, _loc2_.TemplateID);
          if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK4)) {
            PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.USE_FERTILLZER);
          }
          if (_loc2_.Count == 1) {
            return;
          }
        }
        DragManager.acceptDrag(this);
      }
    }
  }

  __flagClickHandler(param1: MouseEvent): void {
    if (PlayerManager.Instance.Self.isFarmHelper) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.farms.fieldBlockSeedTips"));
      return;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    FarmModelController.instance.openPayFieldFrame(this._fieldId);
  }

  dispose(): void {
    if (this._info && this._info.isDig) {
      this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onMouseOver"));
    }
    if (this._info && this._info.isDig) {
      this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__onMouseOut"));
    }
    if (this._info && this._info.isDig) {
      this.removeEventListener(MouseEvent.CLICK, $m(this, "__onMouseClick"));
    }
    this._info = null;
    this._loader = null;
    FarmModelController.instance.removeEventListener(FarmEvent.FRUSH_FIELD, $m(this, "__frush"));
    FarmModelController.instance.removeEventListener(FarmEvent.ACCELERATE_FIELD, $m(this, "__accelerate"));
    if (this._flag) {
      this._flag.removeEventListener(MouseEvent.CLICK, $m(this, "__flagClickHandler"));
    }
    this._plant.removeEventListener(MouseEvent.CLICK, $m(this, "__plantClickHandler"));
    if (this._plant) {
      ObjectUtils.disposeObject(this._plant);
    }
    this._plant = null;
    if (this._field) {
      ObjectUtils.disposeObject(this._field);
    }
    this._field = null;
    if (this._flag) {
      ObjectUtils.disposeObject(this._flag);
    }
    this._flag = null;
    if (this._hitArea) {
      ObjectUtils.disposeObject(this._hitArea);
    }
    this._hitArea = null;
    if (this._loadingasset) {
      ObjectUtils.disposeObject(this._loadingasset);
    }
    this._loadingasset = null;
    if (this._countdown) {
      this._countdown.dispose();
      this._countdown = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmFieldBlock, "farm.viewx.FarmFieldBlock", {
  implements: [Disposeable, IAcceptDrag],
  fields(this: FarmFieldBlock) {
    this._fieldId ??= 0;
    this._info ??= null;
    this._picPath ??= null;
    this._field ??= null;
    this._flag ??= null;
    this._hitArea ??= null;
    this._loadingasset ??= null;
    this._loader ??= null;
    this._type = -1;
    this._plant ??= null;
    this._countdown ??= null;
  },
  describe: "a:flag:Boolean:writeonly;a:info:farm.modelx::FieldVO:readwrite",
});
