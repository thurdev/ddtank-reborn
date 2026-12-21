// Gerado de `com/pickgliss/loader/DataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class DataAnalyzer {
  declare _onCompleteCall: Function;
  declare message: string;
  declare analyzeCompleteCall: Function;
  declare analyzeErrorCall: Function;

  constructor(param1: Function) {
    $init(this);
    this._onCompleteCall = param1;
  }

  analyze(param1: any): void {
  }

  onAnalyzeComplete(): void {
    if (this._onCompleteCall != null) {
      this._onCompleteCall(this);
    }
    if (this.analyzeCompleteCall != null) {
      this.analyzeCompleteCall();
    }
    this._onCompleteCall = null;
    this.analyzeCompleteCall = null;
  }

  onAnalyzeError(): void {
    if (this.analyzeErrorCall != null) {
      this.analyzeErrorCall();
    }
  }

}
$class(DataAnalyzer, "com.pickgliss.loader.DataAnalyzer", {
  fields(this: DataAnalyzer) {
    this._onCompleteCall ??= null;
    this.message ??= null;
    this.analyzeCompleteCall ??= null;
    this.analyzeErrorCall ??= null;
  },
  describe: "v:message:String;v:analyzeCompleteCall:Function;v:analyzeErrorCall:Function",
});
