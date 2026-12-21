// Gerado de `bagAndInfo/BagAndInfoFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { BagView } from "./bag/BagView";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { CellEvent } from "../ddt/events/CellEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { BagAndInfoManager } from "./BagAndInfoManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BagAndGiftFrame } from "./BagAndGiftFrame";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { PetBagController } from "../petsBag/controller/PetBagController";
import { ItemTemplateInfo } from "../ddt/data/goods/ItemTemplateInfo";
import { EquipType } from "../ddt/data/EquipType";
import { CardInfo } from "../cardSystem/data/CardInfo";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { PlayerInfoView } from "./info/PlayerInfoView";
import type { TexpView } from "../texpSystem/view/TexpView";
import type { PetsBagOutView } from "../petsBag/view/PetsBagOutView";
import type { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class BagAndInfoFrame extends Sprite {
  declare _info: SelfInfo;
  declare _infoView: PlayerInfoView;
  declare _texpView: TexpView;
  declare _bagView: BagView;
  declare _petsView: PetsBagOutView;
  declare _bankBtn: SimpleBitmapButton;
  declare _visible: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._bagView = ComponentFactory.Instance.creatCustomObject("bagFrameBagView");
    this.addChild(this._bagView);
    this._infoView = ComponentFactory.Instance.creatCustomObject("bagAndInfoPersonalInfoView");
    this._infoView.showSelfOperation = true;
    this.addChild(this._infoView);
    this._bankBtn = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.selfBankBagBtn");
    this.addChild(this._bankBtn);
  }

  initEvents(): void {
    this._bagView.addEventListener(CellEvent.DRAGSTART, $m(this, "__startShine"));
    this._bagView.addEventListener(CellEvent.DRAGSTOP, $m(this, "__stopShine"));
    this._bagView.addEventListener(BagView.TABCHANGE, $m(this, "__changeHandler"));
    this._bankBtn.addEventListener("click", $m(this, "__onClickBank"));
  }

  removeEvents(): void {
    this._bagView.removeEventListener(CellEvent.DRAGSTART, $m(this, "__startShine"));
    this._bagView.removeEventListener(CellEvent.DRAGSTOP, $m(this, "__stopShine"));
    this._bagView.removeEventListener(BagView.TABCHANGE, $m(this, "__changeHandler"));
    this._bankBtn.addEventListener("click", $m(this, "__onClickBank"));
  }

  set isScreenFood(param1: boolean) {
    this._bagView.isScreenFood = param1;
  }

  __onClickBank(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener("close", $m(this, "__onClose"));
    UIModuleLoader.Instance.addEventListener("uiModuleComplete", $m(this, "__activeComplete"));
    UIModuleLoader.Instance.addEventListener("uiMoudleProgress", $m(this, "__activeProgress"));
    UIModuleLoader.Instance.addUIModuleImp("bank");
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener("close", $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener("uiModuleComplete", $m(this, "__activeComplete"));
    UIModuleLoader.Instance.removeEventListener("uiMoudleProgress", $m(this, "__activeProgress"));
  }

  __activeProgress(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
  }

  __activeComplete(param1: UIModuleEvent): void {
    var _loc2_: any = null;
    if (param1.module == "bank") {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener("close", $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener("uiMoudleProgress", $m(this, "__activeProgress"));
      UIModuleLoader.Instance.removeEventListener("uiModuleComplete", $m(this, "__activeComplete"));
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("BankFrame");
      LayerManager.Instance.addToLayer(_loc2_, 3, true, 1);
      BagAndInfoManager.Instance.hideBagAndInfo();
    }
  }

  switchShow(param1: number): void {
    param1 |= 0;
    this.info = PlayerManager.Instance.Self;
    if (param1 == BagAndGiftFrame.BAGANDINFO) {
      if (this._texpView) {
        this._texpView.visible = false;
      }
      if (this._petsView) {
        this._petsView.visible = false;
      }
      this.bagType = BagView.EQUIP;
      this._bagView.isNeedCard(true);
      this._bagView.sortBagEnable = true;
      this._bagView.breakBtnEnable = true;
      this._bagView.sortBagFilter = ComponentFactory.Instance.creatFilters("lightFilter");
      this._bagView.breakBtnFilter = ComponentFactory.Instance.creatFilters("lightFilter");
      this._infoView.visible = true;
    }
    else if (param1 == BagAndGiftFrame.TEXPVIEW) {
      this._infoView.visible = false;
      this._bagView.isNeedCard(false);
      this._bagView.sortBagEnable = false;
      this._bagView.breakBtnEnable = false;
      this._bagView.sortBagFilter = ComponentFactory.Instance.creatFilters("grayFilter");
      this._bagView.breakBtnFilter = ComponentFactory.Instance.creatFilters("grayFilter");
      this.showTexpView();
    }
    else if (param1 == BagAndGiftFrame.PETVIEW) {
      this._infoView.visible = false;
      this._bagView.isNeedCard(false);
      this._bagView.sortBagEnable = false;
      this._bagView.breakBtnEnable = false;
      this._bagView.sortBagFilter = ComponentFactory.Instance.creatFilters("grayFilter");
      this._bagView.breakBtnFilter = ComponentFactory.Instance.creatFilters("grayFilter");
      this.showPetsView();
    }
  }

  clearTexpInfo(): void {
    if (this._texpView) {
      this._texpView.clearInfo();
    }
    if (this._petsView) {
      this._petsView.clearInfo();
    }
  }

  showTexpView(): void {
    try {
      if (this._texpView == null) {
        this._texpView = ComponentFactory.Instance.creatCustomObject("texpSystem.main");
        this.addChild(this._texpView);
      }
      if (this._petsView) {
        this._petsView.visible = false;
      }
      this.bagType = BagView.PROP;
      this._texpView.visible = true;
      return;
    } catch (e: any) {
      UIModuleLoader.Instance.addUIModlue(UIModuleTypes.TEXP_SYSTEM);
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createTexp"));
      return;
    }
  }

  __createTexp(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.TEXP_SYSTEM) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createTexp"));
      this.showTexpView();
    }
  }

  showPetsView(): void {
    try {
      if (this._petsView == null) {
        this._petsView = ComponentFactory.Instance.creatCustomObject("petsBagOutPnl");
        this.addChild(this._petsView);
      }
      if (this._texpView) {
        this._texpView.visible = false;
      }
      this.bagType = BagView.PET;
      this._petsView.visible = true;
      this._petsView.infoPlayer = PlayerManager.Instance.Self;
      PetBagController.instance().view = this._petsView;
      return;
    } catch (e: any) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onPetsSmallLoadingClose"));
      UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.PETS_BAG);
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createPets"));
      UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onPetsUIProgress"));
      return;
    }
  }

  __createPets(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.PETS_BAG) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onPetsSmallLoadingClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createPets"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onPetsUIProgress"));
      this.showPetsView();
    }
  }

  __onPetsSmallLoadingClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onPetsSmallLoadingClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__createPets"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onPetsUIProgress"));
  }

  __onPetsUIProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.PETS_BAG) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  __changeHandler(param1: Event): void {
    this._infoView.switchShow(this._bagView.bagType == BagView.CARD);
  }

  __stopShine(param1: CellEvent): void {
    this._infoView.stopShine();
    if (this._texpView) {
      this._texpView.stopShine();
    }
    if (this._petsView) {
      this._petsView.stopShine();
      this._petsView.stopShined(0);
      this._petsView.stopShined(1);
      this._petsView.stopShined(2);
    }
  }

  __startShine(param1: CellEvent): void {
    if ($is(param1.data, ItemTemplateInfo)) {
      if (($as(param1.data, ItemTemplateInfo)).CategoryID == EquipType.TEXP) {
        if (this._texpView) {
          this._texpView.startShine();
        }
      }
      else if (($as(param1.data, ItemTemplateInfo)).CategoryID == EquipType.FOOD) {
        if (this._petsView) {
          this._petsView.startShine();
        }
      }
      else if (($as(param1.data, ItemTemplateInfo)).CategoryID == EquipType.PET_EQUIP_ARM) {
        if (this._petsView) {
          this._petsView.playShined(0);
        }
      }
      else if (($as(param1.data, ItemTemplateInfo)).CategoryID == EquipType.PET_EQUIP_CLOTH) {
        if (this._petsView) {
          this._petsView.playShined(2);
        }
      }
      else if (($as(param1.data, ItemTemplateInfo)).CategoryID == EquipType.PET_EQUIP_HEAD) {
        if (this._petsView) {
          this._petsView.playShined(1);
        }
      }
      else {
        this._infoView.startShine($as(param1.data, ItemTemplateInfo));
      }
    }
    else if ($is(param1.data, CardInfo)) {
      this._infoView.cardEquipShine($as(param1.data, CardInfo));
    }
  }

  dispose(): void {
    this.removeEvents();
    ObjectUtils.disposeObject(this._bankBtn);
    this._bankBtn = null;
    if (this._texpView) {
      this._texpView.dispose();
      this._texpView = null;
    }
    this._bagView.dispose();
    this._bagView = null;
    this._infoView.dispose();
    this._infoView = null;
    this._info = null;
    if (this._petsView) {
      this._petsView.dispose();
      this._petsView = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get info(): SelfInfo {
    return this._info;
  }

  set info(param1: SelfInfo) {
    this._info = param1;
    this._infoView.info = param1;
    this._bagView.info = param1;
    this._infoView.allowLvIconClick();
  }

  set bagType(param1: number) {
    param1 |= 0;
    this._bagView.setBagType(param1);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

}
$class(BagAndInfoFrame, "bagAndInfo.BagAndInfoFrame", {
  implements: [Disposeable],
  fields(this: BagAndInfoFrame) {
    this._info ??= null;
    this._infoView ??= null;
    this._texpView ??= null;
    this._bagView ??= null;
    this._petsView ??= null;
    this._bankBtn ??= null;
    this._visible = false;
  },
  describe: "a:isScreenFood:Boolean:writeonly;a:info:ddt.data.player::SelfInfo:readwrite;a:bagType:int:writeonly",
});
