// Gerado de `ddt/states/StateLoadingInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";

export class StateLoadingInfo {
  declare neededUIModule: string[];
  declare callBack: Function;
  declare progress: Dictionary;
  declare isComplete: boolean;
  declare isLoading: boolean;
  declare completeedUIModule: string[];
  declare state: string;

  constructor() {
    $init(this);
  }

}
$class(StateLoadingInfo, "ddt.states.StateLoadingInfo", {
  fields(this: StateLoadingInfo) {
    this.neededUIModule ??= null;
    this.callBack ??= null;
    this.progress ??= null;
    this.isComplete ??= false;
    this.isLoading ??= false;
    this.completeedUIModule ??= null;
    this.state ??= null;
    this.neededUIModule = [];
    this.progress = new Dictionary();
    this.completeedUIModule = [];
  },
  describe: "v:neededUIModule:__AS3__.vec::Vector.<String>;v:callBack:Function;v:progress:flash.utils::Dictionary;v:isComplete:Boolean;v:isLoading:Boolean;v:completeedUIModule:__AS3__.vec::Vector.<String>;v:state:String",
});
