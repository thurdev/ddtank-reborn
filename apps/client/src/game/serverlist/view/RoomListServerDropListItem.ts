// Gerado de `serverlist/view/RoomListServerDropListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ServerDropListItem } from "./ServerDropListItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";

export class RoomListServerDropListItem extends ServerDropListItem {
  constructor() {
    super();
  }

  initView(): void {
    this._text = ComponentFactory.Instance.creat("serverlist.room.ServerNameText");
    this.addChild(this._text);
  }

}
$class(RoomListServerDropListItem, "serverlist.view.RoomListServerDropListItem");
