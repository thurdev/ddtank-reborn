// Gerado de `road7th/game/view/smallMap/SmallMapView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IProcessObject } from "../../../interfaces/IProcessObject";
import { Shape } from "@ddt/flash/display/Shape";
import { BackBar } from "./BackBar";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ClassUtils } from "../../../utils/ClassUtils";
import { MapEvent } from "../../../events/MapEvent";
import { Global } from "../../../core/Global";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { ProcessManager } from "../../../manager/ProcessManager";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { MapView } from "../MapView";
import type { SmallObject } from "../../../../phy/object/SmallObject";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { PhysicalObj } from "../../../../phy/object/PhysicalObj";

export class SmallMapView extends Sprite {
  declare _bg: Sprite;
  declare _foreground: Shape;
  declare _lineRef: BitmapData;
  declare _backBar: BackBar;
  declare _dragView: Shape;
  declare _thingLayer: Sprite;
  declare BG_WIDTH: number;
  declare BG_HEIGHT: number;
  declare _dragwidth: number;
  declare _dragheight: number;
  declare _drawMatrix: Matrix;
  declare _w: number;
  declare _h: number;
  declare _mapwidth: number;
  declare _mapheight: number;
  declare _map: MapView;
  declare _mapShape: Shape;
  declare _objects: SmallObject[];
  declare _onProcess: boolean;

  constructor() {
    super();
    $init(this);
    this._drawMatrix = new Matrix();
    this.configUI();
  }

  configUI(): void {
    this._lineRef = ClassUtils.CreatInstance("asset.game.lineAsset");
    this._mapShape = new Shape();
    this.addChild(this._mapShape);
    this._dragView = new Shape();
    this.addChild(this._dragView);
    this._drawDragView();
    this._backBar = new BackBar(this.BG_WIDTH);
    this.addChild(this._backBar);
    this._thingLayer = new Sprite();
    this.addChild(this._thingLayer);
    this._thingLayer.x = this._mapShape.x = 1;
    this._thingLayer.y = this._mapShape.y = this._backBar.height;
    this._h = int(this._h + this._backBar.height);
    this.drawBackground();
  }

  drawBackground(): void {
    var pen: Graphics = this.graphics;
    pen.clear();
    pen.beginBitmapFill(this._lineRef);
    pen.lineStyle(1, 8816262);
    pen.drawRect(0, 0, this._w, this._h);
    pen.endFill();
  }

  addEvent(map: MapView): void {
    this._map.addEventListener(MapEvent.Update, $m(this, "__updateMap"));
    this._map.addEventListener(MapEvent.AddThing, $m(this, "__addThing"));
    this._map.addEventListener(MapEvent.RemoveThing, $m(this, "__removeThing"));
  }

  __removeThing(event: MapEvent): void {
    var thing: PhysicalObj = event.params[0];
    if (thing.smallView != null) {
      this.removeObj(thing.smallView);
    }
  }

  __addThing(event: MapEvent): void {
    var thing: PhysicalObj = event.params[0];
    if (thing.smallView != null) {
      this.addObj(thing.smallView);
    }
  }

  removeEvent(map: MapView): void {
    this._map.removeEventListener(MapEvent.Update, $m(this, "__updateMap"));
  }

  setMap(map: MapView): void {
    if (Boolean(this._map)) {
      this.removeEvent(this._map);
    }
    this._map = map;
    var _loc2_: any = 96 / this._map.bound.height;
    this._drawMatrix.d = 96 / this._map.bound.height;
    this._drawMatrix.a = Number(_loc2_);
    this._mapwidth = int(this._drawMatrix.a * this._map.bound.width + 1);
    this._mapheight = int(this._drawMatrix.d * this._map.bound.height);
    this._dragwidth = int(Global.stageWidth * this._drawMatrix.a);
    this._dragheight = int(Global.stageHeight * this._drawMatrix.d);
    this._thingLayer.scrollRect = new Rectangle(0, 0, this._mapwidth, this._mapheight);
    this._w = this._mapwidth + 2;
    this._h = int(this._mapheight + this._backBar.height + 2);
    this._backBar.width = this._w;
    this.drawBackground();
    this._drawDragView();
    this.drawMap();
    this.addEvent(this._map);
    if (!this._onProcess) {
      ProcessManager.Instance.addObject(this);
    }
  }

  __updateMap(event: MapEvent): void {
    this.setScreenPos(this._map.x, this._map.y);
  }

  setScreenPos(posX: number, posY: number): void {
    posX = +posX; posY = +posY;
    var newX: number = Math.abs(posX * this._drawMatrix.a);
    var newY: number = Math.abs(posY * this._drawMatrix.d) + this._backBar.height;
    var bounds: Rectangle = this._dragView.getBounds(this);
    if (newX + this._dragView.width >= this._w) {
      this._dragView.x = this._w - this._dragView.width;
    }
    else if (newX < 0) {
      this._dragView.x = 0;
    }
    else {
      this._dragView.x = newX;
    }
    if (newY + this._dragView.height >= this._h) {
      this._dragView.y = this._h - this._dragView.height;
    }
    else if (newY < this._backBar.height) {
      this._dragView.y = 0;
    }
    else {
      this._dragView.y = newY;
    }
  }

  drawMap(): void {
    if (!this._map.stone) {
      return;
    }
    var pen: Graphics = this._mapShape.graphics;
    pen.clear();
    pen.beginBitmapFill(this._map.stone.bitmapData, this._drawMatrix, false, true);
    pen.drawRect(0, 0, this._w, this._mapheight);
    pen.endFill();
  }

  _drawDragView(): void {
    this._dragView.graphics.clear();
    this._dragView.graphics.lineStyle(1, 10066329);
    this._dragView.graphics.beginFill(16777215, 0.4);
    this._dragView.graphics.drawRect(0, 0, this._dragwidth, this._dragheight);
    this._dragView.graphics.endFill();
  }

  changeDrag(percentX: number, percentY: number): void {
    percentX >>>= 0; percentY >>>= 0;
    this._dragView.x = this._bg.width * percentX / 100 >= this._bg.width - this._dragView.width ? Number(this._bg.width - this._dragView.width) : Number(this._bg.width * percentX / 100);
    this._dragView.y = this._bg.height * percentY / 100 + this._bg.y >= this._bg.height - this._dragView.height + this._bg.y ? Number(this._bg.height - this._dragView.height + this._bg.y) : Number(this._bg.height * percentY / 100 + this._bg.y);
  }

  addObj(object: SmallObject): void {
    if (!object.onProcess) {
      this._objects.push(object);
      object.onProcess = true;
      this._thingLayer.addChild(object);
    }
  }

  removeObj(object: SmallObject): void {
    var idx: number = 0;
    if (object.parent == this._thingLayer) {
      this._thingLayer.removeChild(object);
    }
    if (object.onProcess) {
      idx = this._objects.indexOf(object);
      if (idx >= 0) {
        this._objects.splice(idx, 1);
      }
      object.onProcess = false;
    }
  }

  dispose(): void {
  }

  get onProcess(): boolean {
    return this._onProcess;
  }

  set onProcess(val: boolean) {
    this._onProcess = val;
  }

  get priority(): number {
    return 0;
  }

  process(rate: number): void {
    rate = +rate;
    var obj: any = null;
    for (obj of $each(this._objects)) {
      obj.onFrame(rate);
      obj.x = obj.pos.x * this._drawMatrix.a;
      obj.y = obj.pos.y * this._drawMatrix.d;
      if (Boolean(obj.isAttacking) && Boolean(obj.parent)) {
        obj.parent.setChildIndex(obj, obj.parent.numChildren - 1);
      }
    }
  }

}
$class(SmallMapView, "road7th.game.view.smallMap.SmallMapView", {
  implements: [IProcessObject],
  fields(this: SmallMapView) {
    this._bg ??= null;
    this._foreground ??= null;
    this._lineRef ??= null;
    this._backBar ??= null;
    this._dragView ??= null;
    this._thingLayer ??= null;
    this.BG_WIDTH = 187;
    this.BG_HEIGHT = 95;
    this._dragwidth = 14;
    this._dragheight = 68;
    this._drawMatrix ??= null;
    this._w = 100;
    this._h = 100;
    this._mapwidth ??= 0;
    this._mapheight ??= 0;
    this._map ??= null;
    this._mapShape ??= null;
    this._objects = [];
    this._onProcess = false;
  },
  describe: "a:onProcess:Boolean:readwrite;a:priority:int:readonly",
});
