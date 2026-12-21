// Gerado de `equipretrieve/RetrieveController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { RetrieveModel } from "./RetrieveModel";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { BagAndInfoManager } from "../bagAndInfo/BagAndInfoManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { BagEvent } from "../ddt/events/BagEvent";
import type { RetrieveFrame } from "./RetrieveFrame";
import type { RetrieveBagcell } from "./view/RetrieveBagcell";

export class RetrieveController {
  declare _viewMouseEvtBoolean: boolean;
  declare _view: RetrieveFrame;
  declare _isBagOpen: boolean;

  static _instance: RetrieveController = null;

  constructor() {
    $init(this);
  }

  static get Instance(): RetrieveController {
    if (RetrieveController._instance == null) {
      RetrieveController._instance = new RetrieveController();
    }
    return RetrieveController._instance;
  }

  start(): void {
    this._addEvt();
    RetrieveModel.Instance.start(PlayerManager.Instance.Self);
    this._view = ComponentFactory.Instance.creatCustomObject("retrieve.retrieveFrame");
    this._view.show();
    BagAndInfoManager.Instance.hideBagAndInfo();
  }

  close(): void {
    this._removeEvt();
    if (this._view) {
      ObjectUtils.disposeObject(this._view);
    }
    RetrieveModel.Instance.replay();
    this._view = null;
    if (!this._isBagOpen) {
      return;
    }
    BagAndInfoManager.Instance.showBagAndInfo();
    this._isBagOpen = false;
  }

  set isBagOpen(param1: boolean) {
    this._isBagOpen = param1;
  }

  get isBagOpen(): boolean {
    return this._isBagOpen;
  }

  get view(): RetrieveFrame {
    return this._view;
  }

  get viewMouseEvtBoolean(): boolean {
    return this._viewMouseEvtBoolean;
  }

  set viewMouseEvtBoolean(param1: boolean) {
    if (this._view) {
      this._viewMouseEvtBoolean = param1;
      this._view.mouseChildren = param1;
      this._view.mouseEnabled = param1;
    }
  }

  set shine(param1: boolean) {
    if (this._view) {
      this._view.shine = param1;
    }
  }

  set retrieveType(param1: number) {
    param1 |= 0;
    this._view.bagType = param1;
  }

  _addEvt(): void {
    PlayerManager.Instance.Self.StoreBag.addEventListener(BagEvent.UPDATE, $m(this, "_updateStoreBag"));
  }

  _removeEvt(): void {
    PlayerManager.Instance.Self.StoreBag.removeEventListener(BagEvent.UPDATE, $m(this, "_updateStoreBag"));
  }

  _updateStoreBag(param1: BagEvent): void {
    if (this._view) {
      this._view.updateBag(param1.changedSlots);
    }
  }

  cellDoubleClick(param1: RetrieveBagcell): void {
    this._view.cellDoubleClick(param1);
  }

}
$class(RetrieveController, "equipretrieve.RetrieveController", {
  fields(this: RetrieveController) {
    this._viewMouseEvtBoolean = true;
    this._view ??= null;
    this._isBagOpen ??= false;
  },
  describe: "a:isBagOpen:Boolean:readwrite;a:view:equipretrieve::RetrieveFrame:readonly;a:viewMouseEvtBoolean:Boolean:readwrite;a:shine:Boolean:writeonly;a:retrieveType:int:writeonly",
});
