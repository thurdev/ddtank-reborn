// Gerado de `ddt/view/character/LayerFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { ILayerFactory } from "./ILayerFactory";
import { IconLayer } from "./IconLayer";
import { EquipType } from "../../data/EquipType";
import { BaseWingLayer } from "./BaseWingLayer";
import { ShowLayer } from "./ShowLayer";
import { GameLayer } from "./GameLayer";
import { StateLayer } from "./StateLayer";
import { SpecialEffectsLayer } from "./SpecialEffectsLayer";
import { RoomLayer } from "./RoomLayer";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { ILayer } from "./ILayer";

export class LayerFactory {
  static readonly ICON: string = "icon";
  static readonly SHOW: string = "show";
  static readonly GAME: string = "game";
  static readonly STATE: string = "state";
  static readonly ROOM: string = "room";
  static readonly SPECIAL_EFFECT: string = "specialEffect";
  static _instance: ILayerFactory = null;

  constructor() {
    $init(this);
  }

  static get instance(): ILayerFactory {
    if (LayerFactory._instance == null) {
      LayerFactory._instance = new LayerFactory();
    }
    return LayerFactory._instance;
  }

  createLayer(param1: ItemTemplateInfo, param2: boolean, param3: string = "", param4: string = "show", param5: boolean = false, param6: number = 1, param7: string = null, param8: string = ""): ILayer {
    param6 |= 0;
    var _loc9_: ILayer = null;
    switch (param4) {
      case LayerFactory.ICON:
        _loc9_ = new IconLayer(param1, param3, param5, param6);
        break;
      case LayerFactory.SHOW:
        if (param1) {
          if (param1.CategoryID == EquipType.WING) {
            _loc9_ = new BaseWingLayer(param1);
          }
          else {
            _loc9_ = new ShowLayer(param1, param3, param5, param6, param7);
          }
        }
        break;
      case LayerFactory.GAME:
        if (param1) {
          if (param1.CategoryID == EquipType.WING) {
            _loc9_ = new BaseWingLayer(param1, BaseWingLayer.GAME_WING);
          }
          else {
            _loc9_ = new GameLayer(param1, param3, param5, param6, param7, param8);
          }
        }
        break;
      case LayerFactory.STATE:
        _loc9_ = new StateLayer(param1, param2, param3, int(param8));
        break;
      case LayerFactory.SPECIAL_EFFECT:
        _loc9_ = new SpecialEffectsLayer(int(param8));
        break;
      case LayerFactory.ROOM:
        _loc9_ = new RoomLayer(param1, "", false, 1, null, int(param8));
    }
    return _loc9_;
  }

}
$class(LayerFactory, "ddt.view.character.LayerFactory", {
  implements: [ILayerFactory],
});
