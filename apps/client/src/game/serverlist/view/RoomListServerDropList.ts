// Gerado de `serverlist/view/RoomListServerDropList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ServerDropList } from "./ServerDropList";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";

export class RoomListServerDropList extends ServerDropList {
  constructor() {
    super();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creat("asset.serverlist.RoomListBG");
    this.addChild(this._bg);
    this._cb = ComponentFactory.Instance.creat("serverlist.room.DropListCombo");
    this.addChild(this._cb);
  }

}
$class(RoomListServerDropList, "serverlist.view.RoomListServerDropList");
