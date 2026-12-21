// Gerado de `store/StoreController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { StoreModel } from "./data/StoreModel";
import { DictionaryData } from "../road7th/data/DictionaryData";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BaseStoreView } from "./states/BaseStoreView";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class StoreController {
  declare _type: string;
  declare _model: StoreModel;
  declare selectedIndex: DictionaryData;

  constructor() {
    $init(this);
    this.init();
    this.initEvents();
  }

  init(): void {
    this._model = new StoreModel(PlayerManager.Instance.Self);
    this.selectedIndex = new DictionaryData();
  }

  initEvents(): void {
  }

  removeEvents(): void {
  }

  startupEvent(): void {
  }

  shutdownEvent(): void {
  }

  getView(param1: string): Sprite {
    return new BaseStoreView(this, param1);
  }

  get Type(): string {
    return this._type;
  }

  get Model(): StoreModel {
    return this._model;
  }

  dispose(): void {
    this.shutdownEvent();
    this.removeEvents();
    this._model.clear();
    this._model = null;
    this.selectedIndex = null;
  }

}
$class(StoreController, "store.StoreController", {
  fields(this: StoreController) {
    this._type ??= null;
    this._model ??= null;
    this.selectedIndex ??= null;
  },
  describe: "v:selectedIndex:road7th.data::DictionaryData;a:Type:String:readonly;a:Model:store.data::StoreModel:readonly",
});
