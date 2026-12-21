// Gerado de `store/view/storeBag/StoreBagController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { StoreMainView } from "../../StoreMainView";
import { ForgeMainView } from "../../forge/ForgeMainView";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { StoreModel } from "../../data/StoreModel";
import type { StoreBagView } from "./StoreBagView";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { BagCell } from "../../../bagAndInfo/cell/BagCell";

export class StoreBagController {
  declare _model: StoreModel;
  declare _view: StoreBagView;

  constructor(param1: StoreModel) {
    $init(this);
    this._model = param1;
    this._view = ComponentFactory.Instance.creat("store.StoreBagView");
    this._view.setup(this);
    this.loadList();
  }

  getView(): DisplayObject {
    return this._view;
  }

  getBagView(): StoreBagView {
    return this._view;
  }

  getPropCell(param1: number): BagCell {
    param1 |= 0;
    if (param1 < 0) {
      return null;
    }
    return null;
  }

  getEquipCell(param1: number): BagCell {
    param1 |= 0;
    if (param1 < 0) {
      return null;
    }
    return null;
  }

  loadList(): void {
    this.setList(this._model);
  }

  setList(param1: StoreModel): void {
    if (param1.currentPanel == StoreMainView.WISHBEAD && ForgeMainView.ISFRIST) {
      this._view.visible = false;
      return;
    }
    this._view.visible = true;
    this._view.setData(param1);
  }

  changeMsg(param1: number): void {
    param1 |= 0;
    this._view.msg_txt.setFrame(param1);
  }

  get currentPanel(): number {
    return this._model.currentPanel;
  }

  get model(): StoreModel {
    return this._model;
  }

  getEnabled(): boolean {
    return false;
  }

  setEnabled(param1: boolean): void {
  }

  dispose(): void {
    if (this._view) {
      ObjectUtils.disposeObject(this._view);
    }
    this._view = null;
    this._model = null;
  }

}
$class(StoreBagController, "store.view.storeBag.StoreBagController", {
  fields(this: StoreBagController) {
    this._model ??= null;
    this._view ??= null;
  },
  describe: "a:currentPanel:int:readonly;a:model:store.data::StoreModel:readonly",
});
