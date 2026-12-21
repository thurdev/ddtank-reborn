// Gerado de `ddt/view/sceneCharacter/SceneCharacterLoaderPath.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class SceneCharacterLoaderPath {
  declare _clothPath: string;

  constructor() {
    $init(this);
  }

  set clothPath(param1: string) {
    this._clothPath = param1;
  }

  get clothPath(): string {
    return this._clothPath;
  }

}
$class(SceneCharacterLoaderPath, "ddt.view.sceneCharacter.SceneCharacterLoaderPath", {
  fields(this: SceneCharacterLoaderPath) {
    this._clothPath ??= null;
  },
  describe: "a:clothPath:String:readwrite",
});
