// Gerado de `com/pickgliss/loader/XMLNativeAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "./DataAnalyzer";
import { ComponentFactory } from "../ui/ComponentFactory";

export class XMLNativeAnalyzer extends DataAnalyzer {
  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XML = new XML(param1);
    ComponentFactory.Instance.setup(_loc2_);
    this.onAnalyzeComplete();
  }

}
$class(XMLNativeAnalyzer, "com.pickgliss.loader.XMLNativeAnalyzer");
