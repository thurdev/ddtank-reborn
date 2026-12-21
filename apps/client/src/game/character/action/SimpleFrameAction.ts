// Gerado de `character/action/SimpleFrameAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre, XML } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";

export class SimpleFrameAction extends BaseAction {
  declare _frames: number[];

  constructor(frames: number[], name: string = "", nextAction: string = "", priority: number = 0, endStop: boolean = false) {
    priority >>>= 0;
    var $pre__frames: number[] = null;
    $pre__frames = frames;
    super(...$pre(new.target, { "_frames": $pre__frames }, [name, nextAction, priority, endStop]) as [any, any, any, any]);
    this._len = this._frames.length;
    this._type = BaseAction.SIMPLE_ACTION;
  }

  set frames(value: number[]) {
    this._frames = value;
  }

  get frames(): number[] {
    return this._frames.concat();
  }

  toXml(): XML {
    var result: XML = super.toXml();
    result.setAttribute("frames", this._frames.toString());
    return result;
  }

}
$class(SimpleFrameAction, "character.action.SimpleFrameAction", {
  fields(this: SimpleFrameAction) {
    this._frames ??= null;
  },
  describe: "a:frames:__AS3__.vec::Vector.<int>:readwrite",
});
