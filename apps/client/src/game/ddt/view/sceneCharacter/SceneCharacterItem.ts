// Gerado de `ddt/view/sceneCharacter/SceneCharacterItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Point } from "@ddt/flash/geom/Point";

export class SceneCharacterItem {
  declare _type: string;
  declare _groupType: string;
  declare _sortOrder: number;
  declare _source: BitmapData;
  declare _points: Point[];
  declare _cellWitdh: number;
  declare _cellHeight: number;
  declare _rowNumber: number;
  declare _rowCellNumber: number;
  declare _isRepeat: boolean;
  declare _repeatNumber: number;

  constructor(param1: string, param2: string, param3: BitmapData, param4: number, param5: number, param6: number, param7: number, param8: number = 0, param9: Point[] = null, param10: boolean = false, param11: number = 0) {
    param4 |= 0; param5 |= 0; param6 = +param6; param7 = +param7; param8 |= 0; param11 |= 0;
    $init(this);
    this._type = param1;
    this._groupType = param2;
    this._source = param3;
    this._rowNumber = param4;
    this._rowCellNumber = param5;
    this._cellWitdh = param6;
    this._cellHeight = param7;
    this._points = param9;
    this._sortOrder = param8;
    this._isRepeat = param10;
    this._repeatNumber = param11;
  }

  get type(): string {
    return this._type;
  }

  get groupType(): string {
    return this._groupType;
  }

  get source(): BitmapData {
    return this._source;
  }

  set source(param1: BitmapData) {
    this._source = param1;
  }

  get points(): Point[] {
    return this._points;
  }

  get cellWitdh(): number {
    return this._cellWitdh;
  }

  get cellHeight(): number {
    return this._cellHeight;
  }

  get rowNumber(): number {
    return this._rowNumber;
  }

  set rowNumber(param1: number) {
    param1 |= 0;
    this._rowNumber = param1;
  }

  get rowCellNumber(): number {
    return this._rowCellNumber;
  }

  set rowCellNumber(param1: number) {
    param1 |= 0;
    this._rowCellNumber = param1;
  }

  get sortOrder(): number {
    return this._sortOrder;
  }

  get isRepeat(): boolean {
    return this._isRepeat;
  }

  get repeatNumber(): number {
    return this._repeatNumber;
  }

  dispose(): void {
    if (this._source) {
      this._source.dispose();
    }
    this._source = null;
    while (this._points && this._points.length > 0) {
      this._points.shift();
    }
    this._points = null;
  }

}
$class(SceneCharacterItem, "ddt.view.sceneCharacter.SceneCharacterItem", {
  fields(this: SceneCharacterItem) {
    this._type ??= null;
    this._groupType ??= null;
    this._sortOrder ??= 0;
    this._source ??= null;
    this._points ??= null;
    this._cellWitdh ??= NaN;
    this._cellHeight ??= NaN;
    this._rowNumber ??= 0;
    this._rowCellNumber ??= 0;
    this._isRepeat ??= false;
    this._repeatNumber ??= 0;
  },
  describe: "a:type:String:readonly;a:groupType:String:readonly;a:source:flash.display::BitmapData:readwrite;a:points:__AS3__.vec::Vector.<flash.geom::Point>:readonly;a:cellWitdh:Number:readonly;a:cellHeight:Number:readonly;a:rowNumber:int:readwrite;a:rowCellNumber:int:readwrite;a:sortOrder:int:readonly;a:isRepeat:Boolean:readonly;a:repeatNumber:int:readonly",
});
