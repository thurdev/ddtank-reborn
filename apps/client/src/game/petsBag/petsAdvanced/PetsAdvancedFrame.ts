// Gerado de `petsBag/petsAdvanced/PetsAdvancedFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../../ddt/manager/PathManager";
import { PetsAdvancedManager } from "./PetsAdvancedManager";
import { PetsRisingStarView } from "./PetsRisingStarView";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PetsEvolutionView } from "./PetsEvolutionView";
import { PetsEatView } from "./PetsEatView";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { HelpFrame } from "../../store/HelpFrame";

export class PetsAdvancedFrame extends Frame {
  declare _hBox: HBox;
  declare _BG: Scale9CornerImage;
  declare _ringStarBtn: SelectedButton;
  declare _evolutionBtn: SelectedButton;
  declare _eatPetsBtn: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _currentIndex: number;
  declare _view: any;

  constructor() {
    super();
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatComponentByStylename("PetsAdvancedFrame.bg");
    this.addToContent(this._BG);
    this._hBox = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolution.hBox");
    this.addToContent(this._hBox);
    this._ringStarBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.risingStarBtn");
    this._hBox.addChild(this._ringStarBtn);
    this._evolutionBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.evolutionBtn");
    this._hBox.addChild(this._evolutionBtn);
    this._eatPetsBtn = ComponentFactory.Instance.creatComponentByStylename("petsBag.eatPetsBtn");
    if (PathManager.eatPetsEnable) {
      this._hBox.addChild(this._eatPetsBtn);
    }
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._ringStarBtn);
    this._btnGroup.addSelectItem(this._evolutionBtn);
    if (PathManager.eatPetsEnable) {
      this._btnGroup.addSelectItem(this._eatPetsBtn);
    }
    this._btnGroup.selectIndex = 0;
    this._currentIndex = 0;
    PetsAdvancedManager.Instance.currentViewType = 1;
    PetsAdvancedManager.Instance.isPetsAdvancedViewShow = true;
    this._view = new PetsRisingStarView();
    this.addToContent(this._view);
  }

  setBtnEnableFalse(): void {
    this._ringStarBtn.enable = false;
    this._evolutionBtn.enable = false;
  }

  set enableBtn(param1: boolean) {
    this._ringStarBtn.mouseEnabled = this._evolutionBtn.mouseEnabled = this._eatPetsBtn.mouseEnabled = param1;
  }

  addEvent(): void {
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  __onPetsHelp(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: DisplayObject = ComponentFactory.Instance.creat("petsBag.petsFormHelpPrompt");
    var _loc3_: HelpFrame = ComponentFactory.Instance.creat("petsBag.HelpFrame");
    _loc3_.setView(_loc2_);
    _loc3_.setButtonPos(165, 457);
    LayerManager.Instance.addToLayer(_loc3_, LayerManager.STAGE_DYANMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  _response(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      if (PetsAdvancedManager.Instance.isAllMovieComplete) {
        SoundManager.instance.play("008");
        this.dispose();
      }
    }
  }

  __changeHandler(param1: Event): void {
    SoundManager.instance.play("008");
    if (this._btnGroup.selectIndex == this._currentIndex) {
      return;
    }
    ObjectUtils.disposeObject(this._view);
    this._view = null;
    switch (this._btnGroup.selectIndex) {
      case 0:
        PetsAdvancedManager.Instance.currentViewType = 1;
        this._view = new PetsRisingStarView();
        break;
      case 1:
        PetsAdvancedManager.Instance.currentViewType = 2;
        this._view = new PetsEvolutionView();
        break;
      case 2:
        PetsAdvancedManager.Instance.currentViewType = 4;
        this._view = new PetsEatView();
    }
    this._currentIndex = this._btnGroup.selectIndex;
    if (this._view) {
      this.addToContent(this._view);
    }
  }

  removeEvent(): void {
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__changeHandler"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  dispose(): void {
    this.removeEvent();
    PetsAdvancedManager.Instance.isPetsAdvancedViewShow = false;
    ObjectUtils.disposeObject(this._hBox);
    this._hBox = null;
    ObjectUtils.disposeObject(this._ringStarBtn);
    this._ringStarBtn = null;
    ObjectUtils.disposeObject(this._evolutionBtn);
    this._evolutionBtn = null;
    ObjectUtils.disposeObject(this._eatPetsBtn);
    this._eatPetsBtn = null;
    ObjectUtils.disposeObject(this._view);
    this._view = null;
    ObjectUtils.disposeObject(this._btnGroup);
    this._btnGroup = null;
    super.dispose();
  }

}
$class(PetsAdvancedFrame, "petsBag.petsAdvanced.PetsAdvancedFrame", {
  fields(this: PetsAdvancedFrame) {
    this._hBox ??= null;
    this._BG ??= null;
    this._ringStarBtn ??= null;
    this._evolutionBtn ??= null;
    this._eatPetsBtn ??= null;
    this._btnGroup ??= null;
    this._currentIndex ??= 0;
    this._view ??= undefined;
  },
  describe: "a:enableBtn:Boolean:writeonly",
});
