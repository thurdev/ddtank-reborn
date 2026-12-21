// Gerado de `ddt/data/analyze/LoginAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { PlayerManager } from "../../manager/PlayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ChurchManager } from "../../manager/ChurchManager";
import { ChurchRoomInfo } from "../ChurchRoomInfo";
import { IMController } from "../../../im/IMController";

export class LoginAnalyzer extends DataAnalyzer {
  declare tempPassword: string;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XML = new XML(param1);
    var _loc3_: string = String(_loc2_.attribute("value"));
    this.message = String(_loc2_.attribute("message"));
    if (_loc3_ == "true") {
      PlayerManager.Instance.Self.beginChanges();
      ObjectUtils.copyPorpertiesByXML(PlayerManager.Instance.Self, _loc2_.descendants("Item")[0]);
      PlayerManager.Instance.Self.commitChanges();
      PlayerManager.Instance.Account.Password = this.tempPassword;
      ChurchManager.instance.selfRoom = _loc2_.descendants("Item")[0].attribute("IsCreatedMarryRoom").toString() == "false" ? null : new ChurchRoomInfo();
      this.onAnalyzeComplete();
      IMController.Instance.setupRecentContactsList();
    }
    else {
      this.onAnalyzeError();
    }
  }

}
$class(LoginAnalyzer, "ddt.data.analyze.LoginAnalyzer", {
  fields(this: LoginAnalyzer) {
    this.tempPassword ??= null;
  },
  describe: "v:tempPassword:String",
});
