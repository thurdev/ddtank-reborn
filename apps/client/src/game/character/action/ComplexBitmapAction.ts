// Gerado de `character/action/ComplexBitmapAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, XML, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import type { FrameByFrameItem } from "../../FrameByFrameItem";

export class ComplexBitmapAction extends BaseAction {
  declare _assets: FrameByFrameItem[];
  declare _index: number;

  constructor(assets: FrameByFrameItem[], name: string = "", nextAction: string = "", priority: number = 0, endStop: boolean = false) {
    priority >>>= 0;
    var item: FrameByFrameItem = null;
    super(name, nextAction, priority, endStop);
    this._type = BaseAction.COMPLEX_ACTION;
    this._assets = assets;
    for (item of $each(this._assets)) {
      this._len = int(Math.max(this._len, item.totalFrames));
    }
    this._index = 0;
  }

  get len(): number {
    return this._len;
  }

  reset(): void {
    var item: FrameByFrameItem = null;
    for (item of $each(this._assets)) {
      item.reset();
    }
    this._index = 0;
  }

  update(): void {
    ++this._index;
  }

  dispose(): void {
    this._assets = null;
    super.dispose();
  }

  get isEnd(): boolean {
    return this._index >= this._len - 1;
  }

  get assets(): FrameByFrameItem[] {
    return this._assets;
  }

  toXml(): XML {
    var item: FrameByFrameItem = null;
    var result: XML = super.toXml();
    for (var i: number = 0; i < this._assets.length; i++) {
      item = this._assets[i];
      result.appendChild(item.toXml());
    }
    return result;
  }

}
$class(ComplexBitmapAction, "character.action.ComplexBitmapAction", {
  fields(this: ComplexBitmapAction) {
    this._assets ??= null;
    this._index ??= 0;
  },
  describe: "a:len:int:readonly;a:isEnd:Boolean:readonly;a:assets:__AS3__.vec::Vector.<FrameByFrameItem>:readonly",
});
