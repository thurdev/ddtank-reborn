// Gerado de `ddt/data/CMFriendInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class CMFriendInfo {
  declare UserId: number;
  declare UserName: string;
  declare NickName: string;
  declare OtherName: string;
  declare Photo: string;
  declare PersonWeb: string;
  declare IsExist: boolean;
  declare level: number;
  declare sex: boolean;
  declare isSelected: boolean;

  constructor() {
    $init(this);
  }

}
$class(CMFriendInfo, "ddt.data.CMFriendInfo", {
  fields(this: CMFriendInfo) {
    this.UserId ??= 0;
    this.UserName ??= null;
    this.NickName ??= null;
    this.OtherName ??= null;
    this.Photo ??= null;
    this.PersonWeb ??= null;
    this.IsExist ??= false;
    this.level ??= 0;
    this.sex ??= false;
    this.isSelected ??= false;
  },
  describe: "v:UserId:uint;v:UserName:String;v:NickName:String;v:OtherName:String;v:Photo:String;v:PersonWeb:String;v:IsExist:Boolean;v:level:int;v:sex:Boolean;v:isSelected:Boolean",
});
