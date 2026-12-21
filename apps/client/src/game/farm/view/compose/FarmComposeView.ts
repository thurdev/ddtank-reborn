// Gerado de `farm/view/compose/FarmComposeView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { FarmHousePnl } from "./FarmHousePnl";
import { FarmComposePnl } from "./FarmComposePnl";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PetBagController } from "../../../petsBag/controller/PetBagController";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { PetFarmGuildeTaskType } from "../../../petsBag/data/PetFarmGuildeTaskType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { SelfInfo } from "../../../ddt/data/player/SelfInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { HelpFrame } from "../../../store/HelpFrame";

export class FarmComposeView extends Frame {
  declare _helpBtn: BaseButton;
  declare _houseBtn: SelectedButton;
  declare _composeBtn: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _currentType: number;
  declare _hosePnl: FarmHousePnl;
  declare _composePnl: FarmComposePnl;
  declare _info: SelfInfo;
  declare _titleBg: DisplayObject;

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.escEnable = true;
  }

  get info(): SelfInfo {
    return this._info;
  }

  set info(param1: SelfInfo) {
    this._info = param1;
  }

  initView(): void {
    this._titleBg = ComponentFactory.Instance.creat("assets.farmCompose.title");
    this.addChild(this._titleBg);
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("farmHouse.NotesButton");
    this.addToContent(this._helpBtn);
    this._houseBtn = ComponentFactory.Instance.creatComponentByStylename("farmShop.button.house");
    this.addToContent(this._houseBtn);
    this._composeBtn = ComponentFactory.Instance.creatComponentByStylename("farmShop.button.compose");
    this.addToContent(this._composeBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._houseBtn);
    this._btnGroup.addSelectItem(this._composeBtn);
    this._btnGroup.selectIndex = 0;
    this._hosePnl = new FarmHousePnl();
    this.addToContent(this._hosePnl);
  }

  initEvent(): void {
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__composeHelp"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameHandler"));
  }

  __frameHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.dispose();
        if (PetBagController.instance().petModel.IsFinishTask5) {
          PetBagController.instance().showPetFarmGuildArrow(ArrowType.OPEN_FARM_SHOP, -60, "farmTrainer.openFarmShopArrowPos", "asset.farmTrainer.openFarmShop", "farmTrainer.openFarmShopTipPos");
          break;
        }
    }
  }

  __composeHelp(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: DisplayObject = ComponentFactory.Instance.creat("farmHouse.HelpPrompt");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("farm.HelpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.titleText = LanguageMgr.GetTranslation("ddt.farmHouse.readme");
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __changeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    switch (this._btnGroup.selectIndex) {
      case 0:
        this.switchView(true);
        break;
      case 1:
        this.switchView(false);
        if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK5)) {
          PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CLICK_COOK_TAB);
        }
    }
    this._currentType = this._btnGroup.selectIndex;
  }

  switchView(param1: boolean): void {
    this._hosePnl.visible = param1;
    if (this._composePnl == null) {
      this._composePnl = new FarmComposePnl();
      this.addToContent(this._composePnl);
      this._composePnl.y = -15;
    }
    this._composePnl.visible = !param1;
    this._composePnl.clearInfo();
  }

  removeEvent(): void {
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__composeHelp"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameHandler"));
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK5)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.OPEN_STORAGE);
    }
  }

  dispose(): void {
    this.removeEvent();
    this._info = null;
    this._currentType = -1;
    if (this._helpBtn) {
      ObjectUtils.disposeObject(this._helpBtn);
      this._helpBtn = null;
    }
    if (this._titleBg) {
      ObjectUtils.disposeObject(this._titleBg);
      this._titleBg = null;
    }
    if (this._composePnl) {
      ObjectUtils.disposeObject(this._composePnl);
      this._composePnl = null;
    }
    if (this._hosePnl) {
      ObjectUtils.disposeObject(this._hosePnl);
      this._hosePnl = null;
    }
    if (this._btnGroup) {
      ObjectUtils.disposeObject(this._btnGroup);
      this._btnGroup = null;
    }
    if (this._composeBtn) {
      ObjectUtils.disposeObject(this._composeBtn);
      this._composeBtn = null;
    }
    if (this._houseBtn) {
      ObjectUtils.disposeObject(this._houseBtn);
      this._houseBtn = null;
    }
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmComposeView, "farm.view.compose.FarmComposeView", {
  fields(this: FarmComposeView) {
    this._helpBtn ??= null;
    this._houseBtn ??= null;
    this._composeBtn ??= null;
    this._btnGroup ??= null;
    this._currentType = -1;
    this._hosePnl ??= null;
    this._composePnl ??= null;
    this._info ??= null;
    this._titleBg ??= null;
  },
  describe: "a:info:ddt.data.player::SelfInfo:readwrite",
});
