// Gerado de `character/action/MovieClipAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { getQualifiedClassName } from "@ddt/flash/utils/functions";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class MovieClipAction extends BaseAction {
  constructor(movieclip: MovieClip, name: string = "", nextAction: string = "", priority: number = 0, endStop: boolean = false) {
    priority >>>= 0;
    super(name, nextAction, priority, endStop);
    this._asset = movieclip;
    this._len = movieclip.totalFrames;
    this._type = BaseAction.MOVIE_ACTION;
  }

  get isEnd(): boolean {
    return (this._asset as MovieClip).currentFrame >= (this._asset as MovieClip).totalFrames;
  }

  reset(): void {
    (this._asset as MovieClip).gotoAndStop(1);
  }

  set asset(value: DisplayObject) {
    if (this._asset.parent) {
      this._asset.parent.removeChild(this._asset);
    }
    this._asset = value;
  }

  toXml(): XML {
    var result: XML = super.toXml();
    result.setAttribute("asset", getQualifiedClassName(this._asset).replace("::", "."));
    return result;
  }

  get asset(): any { return super.asset; }
}
$class(MovieClipAction, "character.action.MovieClipAction", {
  describe: "a:isEnd:Boolean:readonly;a:asset:flash.display::DisplayObject:writeonly",
});
