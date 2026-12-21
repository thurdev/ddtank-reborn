// Gerado de `game/view/propContainer/BaseGamePropBarView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ItemContainer } from "./ItemContainer";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { ItemEvent } from "../../../ddt/events/ItemEvent";
import type { LocalPlayer } from "../../model/LocalPlayer";

export class BaseGamePropBarView extends Sprite {
  declare _notExistTip: Sprite;
  declare _itemContainer: ItemContainer;
  declare _self: LocalPlayer;

  constructor(param1: LocalPlayer, param2: number, param3: number, param4: boolean, param5: boolean, param6: boolean, param7: string = "") {
    param2 = +param2; param3 = +param3;
    super();
    $init(this);
    this._self = param1;
    this._itemContainer = new ItemContainer(param2, param3, param4, param5, param6, param7);
    this.addChild(this._itemContainer);
    this._self.addEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__energyChange"));
    this._self.addEventListener(LivingEvent.DIE, $m(this, "__die"));
    this._self.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__changeAttack"));
  }

  get itemContainer(): ItemContainer {
    return this._itemContainer;
  }

  get self(): LocalPlayer {
    return this._self;
  }

  setClickEnabled(param1: boolean, param2: boolean): void {
    this._itemContainer.setState(param1, param2);
  }

  dispose(): void {
    this._self.removeEventListener(LivingEvent.DIE, $m(this, "__die"));
    this._self.removeEventListener(LivingEvent.ENERGY_CHANGED, $m(this, "__energyChange"));
    this._self.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__changeAttack"));
    this.removeChild(this._itemContainer);
    this._itemContainer.removeEventListener(ItemEvent.ITEM_CLICK, $m(this, "__click"));
    this._itemContainer.removeEventListener(ItemEvent.ITEM_MOVE, $m(this, "__move"));
    this._itemContainer.removeEventListener(ItemEvent.ITEM_OUT, $m(this, "__out"));
    this._itemContainer.removeEventListener(ItemEvent.ITEM_OVER, $m(this, "__over"));
    this._itemContainer.dispose();
    this._itemContainer = null;
    if (this.parent) {
      this.parent.removeChild(this);
      this._itemContainer = null;
    }
  }

  __changeAttack(param1: LivingEvent): void {
    if (this._self.isAttacking && this._self.isLiving && !this._self.LockState) {
      this.setClickEnabled(false, false);
    }
  }

  __die(param1: LivingEvent): void {
    this.setClickEnabled(false, false);
  }

  __energyChange(param1: LivingEvent): void {
    if (this._self.isLiving && !this._self.LockState) {
      this._itemContainer.setClickByEnergy(this._self.energy);
    }
    else if (this._self.isLiving && this._self.LockState) {
      this.setClickEnabled(false, true);
    }
  }

  __move(param1: ItemEvent): void {
  }

  setVisible(param1: number, param2: boolean): void {
    param1 |= 0;
    this._itemContainer.setVisible(param1, param2);
  }

  __over(param1: ItemEvent): void {
  }

  __out(param1: ItemEvent): void {
  }

  __click(param1: ItemEvent): void {
  }

  setLayerMode(param1: number): void {
    param1 |= 0;
  }

}
$class(BaseGamePropBarView, "game.view.propContainer.BaseGamePropBarView", {
  fields(this: BaseGamePropBarView) {
    this._notExistTip ??= null;
    this._itemContainer ??= null;
    this._self ??= null;
  },
  describe: "a:itemContainer:game.view.propContainer::ItemContainer:readonly;a:self:game.model::LocalPlayer:readonly",
});
