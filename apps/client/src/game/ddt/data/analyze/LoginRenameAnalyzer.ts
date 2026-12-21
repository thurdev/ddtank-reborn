// Gerado de `ddt/data/analyze/LoginRenameAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class LoginRenameAnalyzer extends DataAnalyzer {
  declare _result: XML;
  declare tempPassword: string;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    this._result = new XML(param1);
    this.onAnalyzeComplete();
  }

  get result(): XML {
    return this._result;
  }

}
$class(LoginRenameAnalyzer, "ddt.data.analyze.LoginRenameAnalyzer", {
  fields(this: LoginRenameAnalyzer) {
    this._result ??= null;
    this.tempPassword ??= null;
  },
  describe: "v:tempPassword:String;a:result:XML:readonly",
});
