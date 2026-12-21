// Gerado de `church/model/ChurchRoomListModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import type { ChurchRoomInfo } from "../../ddt/data/ChurchRoomInfo";

export class ChurchRoomListModel {
  declare _roomList: DictionaryData;

  constructor() {
    $init(this);
    this._roomList = new DictionaryData(true);
  }

  get roomList(): DictionaryData {
    return this._roomList;
  }

  addRoom(param1: ChurchRoomInfo): void {
    if (param1) {
      this._roomList.add(param1.id, param1);
    }
  }

  removeRoom(param1: number): void {
    param1 |= 0;
    if (this._roomList.get(param1)) {
      this._roomList.remove(param1);
    }
  }

  updateRoom(param1: ChurchRoomInfo): void {
    if (param1) {
      this._roomList.add(param1.id, param1);
    }
  }

  dispose(): void {
    this._roomList = null;
  }

}
$class(ChurchRoomListModel, "church.model.ChurchRoomListModel", {
  fields(this: ChurchRoomListModel) {
    this._roomList ??= null;
  },
  describe: "a:roomList:road7th.data::DictionaryData:readonly",
});
