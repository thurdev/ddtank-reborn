// Gerado de `worldboss/player/WorldBossSceneCharacterLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { BaseLayer } from "../../ddt/view/character/BaseLayer";
import { WorldBossManager } from "../WorldBossManager";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class WorldBossSceneCharacterLayer extends BaseLayer {
  declare _direction: number;
  declare _sex: boolean;

  constructor(param1: ItemTemplateInfo, param2: string = "", param3: number = 1, param4: boolean = true) {
    param3 |= 0;
    var $pre__direction: number = 0;
    $pre__direction = param3;
    var $pre__sex: boolean = false;
    $pre__sex = param4;
    super(...$pre(new.target, { "_direction": $pre__direction, "_sex": $pre__sex }, [param1, param2]) as [any, any]);
  }

  getUrl(param1: number): string {
    param1 |= 0;
    var _loc2_: string = this._direction == 1 ? "clothF" : (this._direction == 2 ? "cloth" : "clothF");
    return WorldBossManager.Instance.getWorldbossResource() + "/cloth/" + (!!this._sex ? "M" : "F") + "/" + _loc2_ + "/" + String(param1) + ".png";
  }

}
$class(WorldBossSceneCharacterLayer, "worldboss.player.WorldBossSceneCharacterLayer", {
  fields(this: WorldBossSceneCharacterLayer) {
    this._direction ??= 0;
    this._sex ??= false;
  },
});
