// Gerado de `tryonSystem/TryonSystemController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { TryonModel } from "./TryonModel";
import { EquipType } from "../ddt/data/EquipType";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { TryonPanelFrame } from "./TryonPanelFrame";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { ChooseFrame } from "./ChooseFrame";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import type { Frame } from "../com/pickgliss/ui/controls/Frame";

export class TryonSystemController {
  declare _view: Frame;
  declare _model: TryonModel;
  declare _sumbmitFun: Function;
  declare _cancelFun: Function;

  static _instance: TryonSystemController = null;

  constructor() {
    $init(this);
  }

  static get Instance(): TryonSystemController {
    if (TryonSystemController._instance == null) {
      TryonSystemController._instance = new TryonSystemController();
    }
    return TryonSystemController._instance;
  }

  get model(): TryonModel {
    return this._model;
  }

  get view(): Frame {
    return this._view;
  }

  show(param1: any[], param2: Function = null, param3: Function = null): void {
    this._model = new TryonModel(param1);
    this._sumbmitFun = param2;
    this._cancelFun = param3;
    if (EquipType.isAvatar((param1[0] as InventoryItemInfo).CategoryID)) {
      this._view = $as(ComponentFactory.Instance.creatComponentByStylename("tryonSystem.tryonFrame"), TryonPanelFrame);
      (this._view as TryonPanelFrame).controller = this;
    }
    else {
      this._view = $as(ComponentFactory.Instance.creatComponentByStylename("tryonSystem.ChoosePanelFrame"), ChooseFrame);
      (this._view as ChooseFrame).controller = this;
    }
    this._view.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this._view.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onRemoved"));
    LayerManager.Instance.addToLayer(this._view, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND, true);
  }

  __onRemoved(param1: Event): void {
    if (this._view) {
      this._view.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    }
    if (this._view) {
      this._view.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onRemoved"));
    }
    this._view = null;
    if (this._model) {
      this._model.dispose();
    }
    this._model = null;
    this._cancelFun = null;
    this._sumbmitFun = null;
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        if (this._cancelFun != null) {
          this._cancelFun();
        }
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (!this._model.selectedItem) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.tryonSystem.tryon"));
          return;
        }
        if (this._sumbmitFun != null) {
          this._sumbmitFun(this._model.selectedItem);
        }
        break;
    }
    if (this._view) {
      this._view.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    }
    if (this._view) {
      this._view.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__onRemoved"));
    }
    if (this._view) {
      this._view.dispose();
    }
    this._view = null;
    if (this._model) {
      this._model.dispose();
    }
    this._model = null;
    this._cancelFun = null;
    this._sumbmitFun = null;
  }

}
$class(TryonSystemController, "tryonSystem.TryonSystemController", {
  fields(this: TryonSystemController) {
    this._view ??= null;
    this._model ??= null;
    this._sumbmitFun ??= null;
    this._cancelFun ??= null;
  },
  describe: "a:model:tryonSystem::TryonModel:readonly;a:view:com.pickgliss.ui.controls::Frame:readonly",
});
