// Gerado de `ddt/data/player/FriendListPlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PlayerInfo } from "./PlayerInfo";
import { INotSameHeightListCellData } from "../../../com/pickgliss/ui/controls/cell/INotSameHeightListCellData";

export class FriendListPlayer extends PlayerInfo {
  declare Relation: number;
  declare type: number;
  declare titleText: string;
  declare titleNumText: string;
  declare titleIsSelected: boolean;
  declare titleType: number;
  declare BBSFriends: boolean;
  declare UserName: string;
  declare Birthday: string;
  declare BirthdayDate: Date;

  constructor() {
    super();
  }

  getCellHeight(): number {
    if (this.type == 0) {
      return 33;
    }
    if (this.type == 1) {
      return 33;
    }
    return 53;
  }

}
$class(FriendListPlayer, "ddt.data.player.FriendListPlayer", {
  implements: [INotSameHeightListCellData],
  fields(this: FriendListPlayer) {
    this.Relation ??= 0;
    this.type = 1;
    this.titleText = "";
    this.titleNumText = "";
    this.titleIsSelected ??= false;
    this.titleType ??= 0;
    this.BBSFriends ??= false;
    this.UserName ??= null;
    this.Birthday ??= null;
    this.BirthdayDate ??= null;
  },
  describe: "v:Relation:int;v:type:int;v:titleText:String;v:titleNumText:String;v:titleIsSelected:Boolean;v:titleType:int;v:BBSFriends:Boolean;v:UserName:String;v:Birthday:String;v:BirthdayDate:Date",
});
