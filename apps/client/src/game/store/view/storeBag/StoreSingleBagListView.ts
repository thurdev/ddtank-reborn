// Gerado de `store/view/storeBag/StoreSingleBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { StoreBagListView } from "./StoreBagListView";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import { ConsortiaRateManager } from "../ConsortiaRateManager";
import { StoreIIEvent } from "../../events/StoreIIEvent";
import type { StoreBagCell } from "./StoreBagCell";
import type { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import type { StoreBagEvent } from "../../events/StoreBagEvent";

export class StoreSingleBagListView extends StoreBagListView {
  declare _categoryID: number;
  declare _showLight: boolean;

  static readonly SINGLEBAG: number = 49;

  constructor() {
    super();
  }

  createPanel(): void {
    this.panel = ComponentFactory.Instance.creat("store.bagSingleScrollPanel");
    this.addChild(this.panel);
    this.panel.hScrollProxy = ScrollPanel.OFF;
    this.panel.vScrollProxy = ScrollPanel.ON;
    ConsortiaRateManager.instance.addEventListener(StoreIIEvent.TRANSFER_LIGHT, $m(this, "__showLight"));
  }

  __showLight(param1: StoreIIEvent): void {
    if (param1.data) {
      this._categoryID = Number(param1.data.CategoryID);
      this._showLight = param1.bool;
    }
    else {
      this._categoryID = -1;
      this._showLight = param1.bool;
    }
    this.showLight(this._categoryID, this._showLight);
  }

  showLight(param1: number, param2: boolean): void {
    param1 = +param1;
    var _loc3_: StoreBagCell = null;
    var _loc4_: StoreBagCell = null;
    var _loc5_: StoreBagCell = null;
    for (_loc3_ of $each(this._cells)) {
      _loc3_.light = false;
    }
    if (param1 != -1) {
      for (_loc4_ of $each(this._cells)) {
        if (_loc4_.info && _loc4_.info.CategoryID == param1) {
          _loc4_.light = param2;
        }
      }
    }
    else {
      for (_loc5_ of $each(this._cells)) {
        _loc5_.light = param2;
      }
    }
  }

  dispose(): void {
    ConsortiaRateManager.instance.removeEventListener(StoreIIEvent.TRANSFER_LIGHT, $m(this, "__showLight"));
    super.dispose();
  }

  __addGoods(param1: DictionaryEvent): void {
    super.__addGoods(param1);
    this.showLight(this._categoryID, this._showLight);
  }

  __removeGoods(param1: StoreBagEvent): void {
    super.__removeGoods(param1);
    this.showLight(this._categoryID, this._showLight);
  }

}
$class(StoreSingleBagListView, "store.view.storeBag.StoreSingleBagListView", {
  fields(this: StoreSingleBagListView) {
    this._categoryID = -1;
    this._showLight = false;
  },
});
