// Gerado de `game/gametrainer/view/DropCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { LinkedBagCell } from "../../../bagAndInfo/cell/LinkedBagCell";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { Event } from "@ddt/flash/events/Event";
import type { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class DropCell extends LinkedBagCell {
  constructor() {
    super(null);
    this.allowDrag = false;
    this.removeEventListener(InteractiveEvent.CLICK, $m(this, "__doubleClickHandler"));
  }

  dragDrop(param1: DragEffect): void {
  }

  onMouseOver(param1: MouseEvent): void {
    this.dispatchEvent(new Event(Event.CHANGE));
    super.onMouseOver(param1);
  }

  onMouseOut(param1: MouseEvent): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
    super.onMouseOut(param1);
  }

  onMouseClick(param1: MouseEvent): void {
  }

  createContentComplete(): void {
    super.createContentComplete();
    this._pic.width = 45;
    this._pic.height = 46;
  }

}
$class(DropCell, "game.gametrainer.view.DropCell");
