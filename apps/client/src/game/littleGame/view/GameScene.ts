// Gerado de `littleGame/view/GameScene.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $keys, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { GameLittleSelf } from "./GameLittleSelf";
import { Point } from "@ddt/flash/geom/Point";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { LittleLiving } from "../model/LittleLiving";
import { GameLittleLiving } from "./GameLittleLiving";
import { LittleSelf } from "../model/LittleSelf";
import { LittleLivingEvent } from "../events/LittleLivingEvent";
import { LittlePlayer } from "../model/LittlePlayer";
import { GameLittlePlayer } from "./GameLittlePlayer";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LittleGameManager } from "../LittleGameManager";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import { LittleGameEvent } from "../events/LittleGameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { MovieClipWrapper } from "../../road7th/utils/MovieClipWrapper";
import { LittleLivingBornAction } from "../actions/LittleLivingBornAction";
import type { Scenario } from "../model/Scenario";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Grid } from "../data/Grid";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { Node } from "../data/Node";

export class GameScene extends Sprite {
  declare _game: Scenario;
  declare _background: DisplayObject;
  declare _foreground: DisplayObject;
  declare _backLivingLayer: Sprite;
  declare _foreLivingLayer: Sprite;
  declare _debug: boolean;
  declare _cameraRect: Rectangle;
  declare _x: number;
  declare _y: number;
  declare _gameLivings: Dictionary;
  declare _left: number;
  declare _right: number;
  declare _top: number;
  declare _bottom: number;
  declare shouldRender: boolean;
  declare selfGameLiving: GameLittleSelf;
  declare selfPos: Point;
  declare otherPos: Point;
  declare CONST_DISTANCE: number;
  declare dt: number;

  constructor(game: Scenario) {
    super();
    $init(this);
    this._game = game;
    this._cameraRect = new Rectangle(300, 250, 300, 150);
    this._left = StageReferance.stageWidth - this._game.grid.width;
    this._right = 0;
    this._top = StageReferance.stageHeight - this._game.grid.height;
    this._bottom = 0;
    this._gameLivings = new Dictionary();
    this.CONST_DISTANCE = Point.distance(new Point(), new Point(StageReferance.stageHeight, StageReferance.stageHeight));
    this.configUI();
    this.addEvent();
    this._backLivingLayer.mouseEnabled = false;
    this._foreLivingLayer.mouseEnabled = false;
  }

  configUI(): void {
    this.drawScene();
    this._backLivingLayer = new Sprite();
    this.addChildAt(this._backLivingLayer, this.getChildIndex(this._foreground));
    this._foreLivingLayer = new Sprite();
    this.addChild(this._foreLivingLayer);
    this.drawLivings();
    if (this._debug) {
      this.drawGrid();
    }
  }

  drawLivings(): void {
    var living: LittleLiving = null;
    var livings: Dictionary = this._game.livings;
    for (living of $each(livings)) {
      this.drawLiving(living);
    }
  }

  drawLiving(living: LittleLiving): GameLittleLiving {
    var gameLiving: GameLittleLiving = null;
    if (living.isSelf) {
      gameLiving = new GameLittleSelf($as(living, LittleSelf));
      this.selfGameLiving = $as(gameLiving, GameLittleSelf);
      living.addEventListener(LittleLivingEvent.PosChenged, $m(this, "__selfPosChanged"));
      this.focusSelf(living);
    }
    else if (living.isPlayer) {
      gameLiving = new GameLittlePlayer($as(living, LittlePlayer));
    }
    else {
      gameLiving = new GameLittleLiving(living);
    }
    this._backLivingLayer.addChild(gameLiving);
    this._gameLivings.set(living.id, gameLiving);
    this.sortLiving(gameLiving);
    return gameLiving;
  }

  onLivingClicked(event: MouseEvent): void {
    event.stopPropagation();
    var self: LittleSelf = this._game.selfPlayer;
    var gameliving: GameLittleLiving = $as(event.currentTarget, GameLittleLiving);
    var dx: number = int(gameliving.living.pos.x * gameliving.living.speed / this._game.grid.cellSize);
    var dy: number = int(gameliving.living.pos.y * gameliving.living.speed / this._game.grid.cellSize);
    var path: any[] = LittleGameManager.Instance.fillPath(self, this._game.grid, self.pos.x, self.pos.y, dx, dy);
    if (path) {}
  }

  drawGrid(): void {
    var cols: number = 0;
    var j: number = 0;
    var grid: Grid = this._game.grid;
    var bitmapData: BitmapData = new BitmapData(grid.width, grid.height, true, 0);
    var nodes: any[] = grid.nodes;
    var rows: number = nodes.length;
    for (var i: number = 0; i < rows; i++) {
      cols = int(nodes[i].length);
      for (j = 0; j < cols; j++) {
        if (!nodes[i][j].walkable) {
          bitmapData.fillRect(new Rectangle(j * grid.cellSize, i * grid.cellSize, grid.cellSize, grid.cellSize), 2583625728);
        }
      }
    }
    this.addChild(new Bitmap(bitmapData));
  }

  drawScene(): void {
    this._background = ClassUtils.CreatInstance("asset.littleGame.back" + this._game.id);
    this.addChild(this._background);
    this._foreground = ClassUtils.CreatInstance("asset.littleGame.fore" + this._game.id);
    if ($is(this._foreground, DisplayObjectContainer)) {
      (this._foreground as DisplayObjectContainer).mouseEnabled = false;
      (this._foreground as DisplayObjectContainer).mouseChildren = false;
    }
    this.addChild(this._foreground);
  }

  addEvent(): void {
    this._game.addEventListener(LittleGameEvent.AddLiving, $m(this, "__addLiving"));
    this._game.addEventListener(LittleGameEvent.Update, $m(this, "__update"));
    this._game.addEventListener(LittleGameEvent.RemoveLiving, $m(this, "__removeLiving"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  __mouseDown(event: MouseEvent): void {
    this.startDrag();
    StageReferance.stage.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUp"));
  }

  __mouseUp(event: MouseEvent): void {
    StageReferance.stage.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseUp"));
    this.stopDrag();
  }

  __removeLiving(event: LittleGameEvent): void {
    var living: LittleLiving = $as(event.paras[0], LittleLiving);
    var gameLiving: GameLittleLiving = this._gameLivings.get(living.id);
    gameLiving.removeEventListener(MouseEvent.CLICK, $m(this, "onLivingClicked"));
    ObjectUtils.disposeObject(gameLiving);
    this._gameLivings.delete(living.id);
  }

  __update(event: LittleGameEvent): void {
    this.updateLivingVisible();
    this.sortDepth();
  }

  sortDepth(): void {
    var child: DisplayObject = null;
    var arr: any[] = new Array();
    for (var i: number = 0; i < this._backLivingLayer.numChildren; i++) {
      child = this._backLivingLayer.getChildAt(i);
      if ($is(child, GameLittleLiving) && !(child as GameLittleLiving).lock) {
        arr.push(child);
      }
      else {
        arr.push(child);
      }
    }
    arr.sortOn(["y"], [Array.NUMERIC]);
    for (var j: number = 0; j < arr.length; j++) {
      this._backLivingLayer.setChildIndex(arr[j], j);
    }
  }

  updateLivingVisible(): void {
    var gameLiving: GameLittleLiving = null;
    if (this.selfGameLiving) {
      this.selfPos.x = this.selfGameLiving.x;
      this.selfPos.y = this.selfGameLiving.y;
      for (gameLiving of $each(this._gameLivings)) {
        this.otherPos.x = gameLiving.x;
        this.otherPos.y = gameLiving.y;
        this.shouldRender = Point.distance(this.selfPos, this.otherPos) < this.CONST_DISTANCE;
        if (this.shouldRender || gameLiving.lock) {
          gameLiving.realRender = true;
          if (!gameLiving.lock) {
            this._backLivingLayer.addChild(gameLiving);
          }
        }
        else {
          gameLiving.realRender = false;
          if (this._backLivingLayer.contains(gameLiving)) {
            this._backLivingLayer.removeChild(gameLiving);
          }
        }
      }
    }
  }

  sortLiving(gameLiving: GameLittleLiving): void {
    var stone: Rectangle = null;
    var bounds: Rectangle = gameLiving.getBounds(this);
    var stones: Rectangle[] = this._game.stones;
    for (stone of $each(stones)) {
      if (stone.intersects(bounds)) {
        if (bounds.bottom <= stone.bottom) {
          this._backLivingLayer.addChild(gameLiving);
        }
        else {
          this._foreLivingLayer.addChild(gameLiving);
        }
      }
    }
  }

  __selfPosChanged(event: LittleLivingEvent): void {
    var self: LittleLiving = $as(event.currentTarget, LittleLiving);
    var oldPos: Point = new Point(event.paras[0].x * self.speed, event.paras[0].y * self.speed);
    var newPos: Point = new Point(self.pos.x * self.speed, self.pos.y * self.speed);
    var globalPos: Point = this.localToGlobal(newPos);
    if (newPos.y > oldPos.y && globalPos.y > this._cameraRect.bottom) {
      this.y = this.y + (oldPos.y - newPos.y);
    }
    else if (newPos.y < oldPos.y && globalPos.y < this._cameraRect.top) {
      this.y = this.y + (oldPos.y - newPos.y);
    }
    if (newPos.x > oldPos.x && globalPos.x > this._cameraRect.right) {
      this.x = this.x + (oldPos.x - newPos.x);
    }
    else if (newPos.x < oldPos.x && globalPos.x < this._cameraRect.left) {
      this.x = this.x + (oldPos.x - newPos.x);
    }
  }

  drawServPath(living: LittleLiving): void {
    var path: any[] = living.servPath;
    var g: Graphics = this._foreLivingLayer.graphics;
    g.clear();
    var node: Node = path[0];
    g.lineStyle(2, 255);
    g.moveTo(node.x * this._game.grid.cellSize, node.y * this._game.grid.cellSize);
    var len: number = path.length;
    ChatManager.Instance.sysChatYellow("drawServPath:" + len);
    for (var i: number = 1; i < len; i++) {
      g.lineTo(path[i].x * this._game.grid.cellSize, path[i].y * this._game.grid.cellSize);
    }
    g.endFill();
  }

  set x(value: number) {
    value = +value;
    if (value >= this._left && value <= this._right) {
      super.x = value;
    }
  }

  set y(value: number) {
    value = +value;
    if (value >= this._top && value <= this._bottom) {
      super.y = value;
    }
  }

  __click(event: MouseEvent): void {
    var mc: MovieClipWrapper = null;
    var self: LittleSelf = this._game.selfPlayer;
    var dx: number = int(this.mouseX / this._game.grid.cellSize);
    var dy: number = int(this.mouseY / this._game.grid.cellSize);
    var path: any[] = LittleGameManager.Instance.fillPath(self, this._game.grid, self.pos.x, self.pos.y, dx, dy);
    if (path) {
      LittleGameManager.Instance.selfMoveTo(this._game, self, self.pos.x, self.pos.y, dx, dy, this._game.clock.time, path);
      mc = new MovieClipWrapper(ClassUtils.CreatInstance("asset.hotSpring.MouseClickMovie"), true, true);
      mc.movie.mouseEnabled = false;
      mc.movie.mouseChildren = false;
      mc.x = int(this.mouseX);
      mc.y = int(this.mouseY);
      this.addChild(mc.movie);
    }
  }

  findGameLiving(id: number): GameLittleLiving {
    id |= 0;
    return this._gameLivings.get(id);
  }

  __addLiving(event: LittleGameEvent): void {
    var gameLiving: GameLittleLiving = this.drawLiving(event.paras[0]);
    if (!gameLiving.living.isPlayer) {
      gameLiving.living.act(new LittleLivingBornAction(gameLiving.living));
    }
  }

  focusSelf(self: LittleLiving): void {
    var global: Point = this.localToGlobal(new Point(self.pos.x * self.speed, self.pos.y * self.speed));
    this.x = (StageReferance.stageWidth >> 1) - global.x;
    this.y = (StageReferance.stageWidth >> 1) - global.y;
  }

  removeEvent(): void {
    var gameliving: GameLittleLiving = null;
    for (gameliving of $each(this._gameLivings)) {
      gameliving.removeEventListener(MouseEvent.CLICK, $m(this, "onLivingClicked"));
    }
    this._game.removeEventListener(LittleGameEvent.AddLiving, $m(this, "__addLiving"));
    this._game.removeEventListener(LittleGameEvent.Update, $m(this, "__update"));
    this._game.removeEventListener(LittleGameEvent.RemoveLiving, $m(this, "__removeLiving"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  addToLayer(object: DisplayObject, layer: number): void {
    layer |= 0;
    var container: DisplayObjectContainer = this.getLayer(layer);
    if (container) {
      container.addChild(object);
    }
  }

  getLayer(layer: number): DisplayObjectContainer {
    layer |= 0;
    switch (layer) {
      case LittleGameManager.GameBackLayer:
        return this._backLivingLayer;
      case LittleGameManager.GameForeLayer:
        return this._foreLivingLayer;
      default:
        return null;
    }
  }

  dispose(): void {
    var key: any = null;
    var gameLiving: GameLittleLiving = null;
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
    for (key of $keys(this._gameLivings)) {
      gameLiving = this._gameLivings.get(key);
      ObjectUtils.disposeObject(gameLiving);
      this._gameLivings.delete(key);
    }
    this._game = null;
    ObjectUtils.disposeObject(this._background);
    ObjectUtils.disposeObject(this._foreground);
    ObjectUtils.disposeObject(this._backLivingLayer);
    ObjectUtils.disposeObject(this._foreLivingLayer);
    this.selfGameLiving = null;
    this._background = null;
    this._foreground = null;
    this._backLivingLayer = null;
    this._foreLivingLayer = null;
  }

  get x(): any { return super.x; }
  get y(): any { return super.y; }
}
$class(GameScene, "littleGame.view.GameScene", {
  implements: [Disposeable],
  fields(this: GameScene) {
    this._game ??= null;
    this._background ??= null;
    this._foreground ??= null;
    this._backLivingLayer ??= null;
    this._foreLivingLayer ??= null;
    this._debug = false;
    this._cameraRect ??= null;
    this._x = 0;
    this._y = 0;
    this._gameLivings ??= null;
    this._left ??= 0;
    this._right ??= 0;
    this._top ??= 0;
    this._bottom ??= 0;
    this.shouldRender = true;
    this.selfGameLiving ??= null;
    this.selfPos ??= null;
    this.otherPos ??= null;
    this.CONST_DISTANCE ??= NaN;
    this.dt = 0;
    this.selfPos = new Point();
    this.otherPos = new Point();
  },
  describe: "a:x:Number:writeonly;a:y:Number:writeonly",
});
