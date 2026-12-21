// Gerado de `farm/viewx/ManureOrSeedSelectedView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { FarmCell } from "./FarmCell";
import { PetBagController } from "../../petsBag/controller/PetBagController";
import { PetFarmGuildeTaskType } from "../../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../../trainer/data/ArrowType";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { BagEvent } from "../../ddt/events/BagEvent";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ShopBuyManager } from "../../shop/manager/ShopBuyManager";
import { EquipType } from "../../ddt/data/EquipType";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ManureOrSeedSelectedView extends Sprite {
  declare manureVec: any[];
  declare _manureSelectViewBg: ScaleBitmapImage;
  declare _title: ScaleFrameImage;
  declare _preBtn: BaseButton;
  declare _nextBtn: BaseButton;
  declare _closeBtn: SimpleBitmapButton;
  declare _hBox: HBox;
  declare _cells: FarmCell[];
  declare _type: number;
  declare _cellInfos: any[];
  declare _currentPage: number;
  declare _totlePage: number;
  declare _currentCell: FarmCell;
  declare _currentImg: Bitmap;

  static readonly SEED: number = 1;
  static readonly MANURE: number = 2;
  static readonly manureIdArr: any[] = [333101, 333102, 333103, 333104];

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  set viewType(param1: number) {
    param1 |= 0;
    this._type = param1;
    this.cellInfos();
    this.upCells(0);
    this.visible = true;
    this._title.setFrame(this._type);
    if (this._type == ManureOrSeedSelectedView.SEED) {
      if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK4)) {
        PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CLICK_SEEDING_BTN);
        PetBagController.instance().showPetFarmGuildArrow(ArrowType.CHOOSE_SEED, 0, "farmTrainer.selectSeedArrowPos", "asset.farmTrainer.selectSeed", "farmTrainer.selectSeedTipPos", this);
      }
    }
  }

  initEvent(): void {
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onClose"));
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
    PlayerManager.Instance.Self.getBag(BagInfo.FARM).addEventListener(BagEvent.UPDATE, $m(this, "__bagUpdate"));
  }

  removeEvent(): void {
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClose"));
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onPageBtnClick"));
    PlayerManager.Instance.Self.getBag(BagInfo.FARM).removeEventListener(BagEvent.UPDATE, $m(this, "__bagUpdate"));
  }

  initView(): void {
    var _loc3_: InventoryItemInfo = null;
    this._manureSelectViewBg = ComponentFactory.Instance.creatComponentByStylename("farm.manureselectViewBg");
    this._title = ComponentFactory.Instance.creatComponentByStylename("farm.selectedView.title");
    this._title.setFrame(this._type);
    this._preBtn = ComponentFactory.Instance.creat("farm.btnPrePage1");
    this._nextBtn = ComponentFactory.Instance.creat("farm.btnNextPage1");
    this._closeBtn = ComponentFactory.Instance.creat("farm.seedselectcloseBtn");
    this._hBox = ComponentFactory.Instance.creat("farm.cropBox");
    this.addChild(this._manureSelectViewBg);
    this.addChild(this._title);
    this.addChild(this._preBtn);
    this.addChild(this._nextBtn);
    this.addChild(this._closeBtn);
    this.addChild(this._hBox);
    this._cells = $vector(4, null);
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      this._cells[_loc1_] = new FarmCell();
      this._cells[_loc1_].addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
      this._hBox.addChild(this._cells[_loc1_]);
      _loc1_++;
    }
    this.manureVec = new Array();
    var _loc2_: number = 0;
    while (_loc2_ < ManureOrSeedSelectedView.manureIdArr.length) {
      _loc3_ = new InventoryItemInfo();
      _loc3_.TemplateID = int(ManureOrSeedSelectedView.manureIdArr[_loc2_]);
      ObjectUtils.copyProperties(_loc3_, ItemManager.Instance.getTemplateById(_loc3_.TemplateID));
      this.manureVec.push(_loc3_);
      _loc2_++;
    }
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.visible = false;
    this._currentCell = $as(param1.currentTarget, FarmCell);
    if (this._currentCell.itemInfo.Count != 0) {
      this._currentCell.dragStart();
      if (this._type == ManureOrSeedSelectedView.SEED) {
        if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK4)) {
          PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CHOOSE_SEED);
          PetBagController.instance().showPetFarmGuildArrow(ArrowType.SEEDING, -150, "farmTrainer.seedFieldArrowPos", "asset.farmTrainer.seedField", "farmTrainer.seedFieldTipPos");
        }
      }
      else if (this._type == ManureOrSeedSelectedView.MANURE) {
        if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK4)) {
          PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CHOOSE_FERTILLZER);
          PetBagController.instance().showPetFarmGuildArrow(ArrowType.USE_FERTILLZER, -150, "farmTrainer.useFertilizerArrowPos", "asset.farmTrainer.useFertilizer", "farmTrainer.useFertilizerTipPos");
        }
      }
    }
    else {
      ShopBuyManager.Instance.buyFarmShop(this._currentCell.itemInfo.TemplateID);
    }
  }

  __bagUpdate(param1: BagEvent): void {
    this.cellInfos();
    this.upCells(this._currentPage);
  }

  __onClose(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.visible = false;
    PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CHOOSE_SEED);
    PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CHOOSE_FERTILLZER);
  }

  __onPageBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._preBtn:
        this._currentPage = this._currentPage - 1 < 0 ? int(int(0)) : int(int(this._currentPage - 1));
        break;
      case this._nextBtn:
        this._currentPage = this._currentPage + 1 > this._totlePage ? int(int(this._totlePage)) : int(int(this._currentPage + 1));
    }
    this.upCells(this._currentPage);
  }

  cellInfos(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc1_: any[] = this._type == ManureOrSeedSelectedView.SEED ? PlayerManager.Instance.Self.getBag(BagInfo.FARM).findItems(EquipType.SEED) : PlayerManager.Instance.Self.getBag(BagInfo.FARM).findItems(EquipType.MANURE);
    if (this._type == ManureOrSeedSelectedView.MANURE) {
      _loc2_ = 0;
      while (_loc2_ < this.manureVec.length) {
        this.manureVec[_loc2_].Count = 0;
        _loc3_ = 0;
        while (_loc3_ < _loc1_.length) {
          if (_loc1_[_loc3_].TemplateID == this.manureVec[_loc2_].TemplateID) {
            ObjectUtils.copyProperties(this.manureVec[_loc2_], _loc1_[_loc3_]);
            break;
          }
          _loc3_++;
        }
        _loc2_++;
      }
      this._cellInfos = this.manureVec;
    }
    else {
      _loc1_.sortOn("TemplateID", Array.NUMERIC);
      this._cellInfos = _loc1_;
    }
    this._totlePage = this._cellInfos.length % 4 == 0 ? int(int(this._cellInfos.length / 4 - 1)) : int(int(this._cellInfos.length / 4));
  }

  upCells(param1: number = 0): void {
    param1 |= 0;
    this._currentPage = param1;
    var _loc2_: number = param1 * 4;
    var _loc3_: number = 0;
    while (_loc3_ < 4) {
      if (this._cellInfos[_loc3_ + _loc2_]) {
        this._cells[_loc3_].itemInfo = this._cellInfos[_loc3_ + _loc2_];
        if (this._cells[_loc3_].itemInfo.Count > 0) {
          this._cells[_loc3_].visible = true;
        }
        else {
          this._cells[_loc3_].visible = false;
        }
      }
      else {
        this._cells[_loc3_].visible = false;
      }
      _loc3_++;
    }
  }

  compareFun(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    if (param1 < param2) {
      return 1;
    }
    if (param1 > param2) {
      return -1;
    }
    return 0;
  }

  dispose(): void {
    this.removeEvent();
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      if (this._cells[_loc1_]) {
        ObjectUtils.disposeObject(this._cells[_loc1_]);
        this._cells[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
      }
      this._cells[_loc1_] = null;
      _loc1_++;
    }
    this._cells = null;
    if (this._manureSelectViewBg) {
      ObjectUtils.disposeObject(this._manureSelectViewBg);
    }
    this._manureSelectViewBg = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._preBtn) {
      ObjectUtils.disposeObject(this._preBtn);
    }
    this._preBtn = null;
    if (this._nextBtn) {
      ObjectUtils.disposeObject(this._nextBtn);
    }
    this._nextBtn = null;
    if (this._closeBtn) {
      ObjectUtils.disposeObject(this._closeBtn);
    }
    this._closeBtn = null;
    if (this._hBox) {
      ObjectUtils.disposeObject(this._hBox);
    }
    this._hBox = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ManureOrSeedSelectedView, "farm.viewx.ManureOrSeedSelectedView", {
  implements: [Disposeable],
  fields(this: ManureOrSeedSelectedView) {
    this.manureVec ??= null;
    this._manureSelectViewBg ??= null;
    this._title ??= null;
    this._preBtn ??= null;
    this._nextBtn ??= null;
    this._closeBtn ??= null;
    this._hBox ??= null;
    this._cells ??= null;
    this._type ??= 0;
    this._cellInfos ??= null;
    this._currentPage ??= 0;
    this._totlePage ??= 0;
    this._currentCell ??= null;
    this._currentImg ??= null;
  },
  describe: "a:viewType:int:writeonly",
});
