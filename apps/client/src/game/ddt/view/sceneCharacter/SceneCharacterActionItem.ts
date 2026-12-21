// Gerado de `ddt/view/sceneCharacter/SceneCharacterActionItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class SceneCharacterActionItem {
  declare type: string;
  declare frames: any[];
  declare repeat: boolean;

  constructor(param1: string, param2: any[], param3: boolean) {
    $init(this);
    this.type = param1;
    this.frames = param2;
    this.repeat = param3;
  }

  dispose(): void {
    while (this.frames && this.frames.length > 0) {
      this.frames.shift();
    }
    this.frames = null;
  }

}
$class(SceneCharacterActionItem, "ddt.view.sceneCharacter.SceneCharacterActionItem", {
  fields(this: SceneCharacterActionItem) {
    this.type ??= null;
    this.frames ??= null;
    this.repeat ??= false;
  },
  describe: "v:type:String;v:frames:Array;v:repeat:Boolean",
});
