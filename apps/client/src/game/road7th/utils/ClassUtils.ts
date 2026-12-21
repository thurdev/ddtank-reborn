// Gerado de `road7th/utils/ClassUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { IllegalOperationError } from "@ddt/flash/errors/IllegalOperationError";
import { Global } from "../core/Global";

export class ClassUtils {
  constructor() {
    $init(this);
  }

  static CreatInstance(classname: string): any {
    var instanceClass: any = getDefinitionByName(classname);
    if (instanceClass == null) {
      throw new IllegalOperationError("can\'t find the class of\"" + classname + "\"in current domain");
    }
    return new instanceClass();
  }

  static hasDefinition(classname: string): boolean {
    return Global.Context.applicationDomain.hasDefinition(classname);
  }

}
$class(ClassUtils, "road7th.utils.ClassUtils");
