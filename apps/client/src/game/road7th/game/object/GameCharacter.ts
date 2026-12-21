// Gerado de `road7th/game/object/GameCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int, trace } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IProcessObject } from "../../interfaces/IProcessObject";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Point } from "@ddt/flash/geom/Point";
import { PlayerAction } from "../actions/PlayerAction";
import { ProcessManager } from "../../manager/ProcessManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { EquipType } from "../../data/EquipType";

export class GameCharacter extends Sprite {
  declare _onProcess: boolean;
  declare _currentframe: number;
  declare _bitmapData: BitmapData;
  declare _playerBitmapData: BitmapData;
  declare _frameRects: Rectangle[];
  declare _frameBitmaps: Bitmap[];
  declare _frameStartPoint: Point;
  declare _isPlaying: boolean;
  declare _currentAction: PlayerAction;
  declare _defaultAction: PlayerAction;
  declare _index: number;
  declare _bitmapChanged: boolean;

  static readonly CHARACTER_WIDTH: number = 114;
  static readonly CHARACTER_HEIGHT: number = 95;
  static readonly FULL_HP: number = 1;
  static readonly LACK_HP: number = 2;
  declare static CRY: PlayerAction;
  declare static CRYLOOP: PlayerAction;
  declare static HANDCLIP: PlayerAction;
  declare static HIDEGUN: PlayerAction;
  declare static HIDETHROWS: PlayerAction;
  declare static HIT: PlayerAction;
  declare static SHAKE: PlayerAction;
  declare static SHOT: PlayerAction;
  declare static SHOWGUN: PlayerAction;
  declare static SHOWTHROWS: PlayerAction;
  declare static SOUL: PlayerAction;
  declare static STAND: PlayerAction;
  declare static STOPSHOT: PlayerAction;
  declare static STOPTHROWS: PlayerAction;
  declare static THROWS: PlayerAction;
  declare static WALK: PlayerAction;
  declare static LAUGH: PlayerAction;

  constructor(bitmap: BitmapData) {
    super();
    $init(this);
    this.y -= 83;
    this.mouseChildren = false;
    this.mouseChildren = false;
    this._bitmapData = bitmap;
    this._currentAction = GameCharacter.STAND;
    this._defaultAction = GameCharacter.STAND;
    this.drawAllRect();
    this.drawAllFrame(this._bitmapData);
    ProcessManager.Instance.addObject(this);
  }

  get weaponX(): number {
    return int(-GameCharacter.CHARACTER_WIDTH / 2 - 5);
  }

  get weaponY(): number {
    return int(-GameCharacter.CHARACTER_HEIGHT + 12);
  }

  doAction(actionType: any): void {
    if (this._currentAction.canReplace(actionType)) {
      this._currentAction = actionType;
      trace(this._currentAction.type);
      this._index = 0;
    }
    this._isPlaying = true;
  }

  drawFrame(frame: number): void {
    frame |= 0;
    if (frame < 0 || frame >= this._frameRects.length) {
      frame = 0;
    }
    if (frame != this._currentframe || this._bitmapChanged) {
      this._bitmapChanged = false;
      this._currentframe = frame;
      while (this.numChildren > 0) {
        this.removeChildAt(0);
      }
      this._frameBitmaps[this._currentframe].x = -GameCharacter.CHARACTER_WIDTH >> 1;
      this.addChild(this._frameBitmaps[this._currentframe]);
    }
  }

  cleaAllFrame(): void {
    var frame: any = null;
    while (this._frameBitmaps.length > 0) {
      frame = this._frameBitmaps.shift();
      ObjectUtils.disposeObject(frame);
    }
  }

  drawAllRect(): void {
    var i: number = 0;
    var m: any = null;
    for (var j: number = 0; j < 3; j++) {
      for (i = 0; i < 13; i++) {
        m = new Rectangle(i * GameCharacter.CHARACTER_WIDTH, j * GameCharacter.CHARACTER_HEIGHT, GameCharacter.CHARACTER_WIDTH, GameCharacter.CHARACTER_HEIGHT);
        this._frameRects.push(m);
      }
    }
  }

  drawAllFrame(bitmap: BitmapData): void {
    var bmd: any = null;
    var bm: any = null;
    this.cleaAllFrame();
    this._playerBitmapData = new BitmapData(bitmap.width, bitmap.height, true, 16711680);
    this._playerBitmapData.draw(bitmap, null, null, null, null, true);
    this._playerBitmapData.lock();
    this._frameBitmaps = [];
    for (var k: number = 0; k < this._frameRects.length; k++) {
      bmd = new BitmapData(GameCharacter.CHARACTER_WIDTH, GameCharacter.CHARACTER_HEIGHT, true, 0);
      bmd.copyPixels(this._playerBitmapData, this._frameRects[k], this._frameStartPoint);
      bm = new Bitmap(bmd, "auto", true);
      this._frameBitmaps.push(bm);
    }
  }

  dress(bitmap: BitmapData, layer: string): void {
    var newbitmap: BitmapData = new BitmapData(this._bitmapData.width, this._bitmapData.height, true, 16711680);
    if (layer == EquipType.Weapon) {
      newbitmap.copyPixels(bitmap, bitmap.rect, new Point());
      newbitmap.draw(this._bitmapData);
    }
    else if (layer == EquipType.Hat) {
      newbitmap.copyPixels(this._bitmapData, this._bitmapData.rect, new Point());
      newbitmap.draw(bitmap);
    }
    ObjectUtils.disposeObject(this._bitmapData);
    this._bitmapData = newbitmap;
    this.drawAllFrame(this._bitmapData);
  }

  actionPlaying(): boolean {
    return this._isPlaying;
  }

  get currentAction(): any {
    return this._currentAction;
  }

  dispose(): void {
    ProcessManager.Instance.removeObject(this);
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
    if (this._isPlaying) {
      if (this._index < this._currentAction.frames.length) {
        this.drawFrame(this._currentAction.frames[this._index++]);
      }
      else if (this._currentAction.repeat) {
        this._index = 0;
      }
      else if (this._currentAction.stopAtEnd) {
        this._isPlaying = false;
      }
      else {
        this.doAction(this._defaultAction);
      }
    }
  }

  get walkAction(): PlayerAction {
    return GameCharacter.WALK;
  }

}
$class(GameCharacter, "road7th.game.object.GameCharacter", {
  implements: [IProcessObject],
  fields(this: GameCharacter) {
    this._onProcess = false;
    this._currentframe = 0;
    this._bitmapData ??= null;
    this._playerBitmapData ??= null;
    this._frameRects = [];
    this._frameBitmaps = [];
    this._frameStartPoint = new Point(0, 0);
    this._isPlaying = false;
    this._currentAction ??= null;
    this._defaultAction ??= null;
    this._index ??= 0;
    this._bitmapChanged = false;
  },
  describe: "a:weaponX:int:readonly;a:weaponY:int:readonly;a:currentAction:*:readonly;a:onProcess:Boolean:readwrite;a:priority:int:readonly;a:walkAction:road7th.game.actions::PlayerAction:readonly",
});
$statics(GameCharacter, ["CRY","CRYLOOP","HANDCLIP","HIDEGUN","HIDETHROWS","HIT","SHAKE","SHOT","SHOWGUN","SHOWTHROWS","SOUL","STAND","STOPSHOT","STOPTHROWS","THROWS","WALK","LAUGH"], () => {
  GameCharacter.CRY = new PlayerAction("cry", [16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18], false, false, false);
  GameCharacter.CRYLOOP = new PlayerAction("cryLoop", [16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18], false, true, false);
  GameCharacter.HANDCLIP = new PlayerAction("handclip", [13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13], true, false, false);
  GameCharacter.HIDEGUN = new PlayerAction("hidegun", [27], true, false, false);
  GameCharacter.HIDETHROWS = new PlayerAction("hidethrows", [35], true, false, false);
  GameCharacter.HIT = new PlayerAction("hit", [12, 12, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 38, 38, 38, 38, 11, 11, 11, 11], false, false, false);
  GameCharacter.SHAKE = new PlayerAction("shake", [6, 6, 7, 7, 8, 8, 9, 9, 8, 8, 7, 7, 6, 6], false, false, false);
  GameCharacter.SHOT = new PlayerAction("shot", [22, 23, 26, 27], true, false, true);
  GameCharacter.SHOWGUN = new PlayerAction("showgun", [19, 20, 21, 21, 21], true, false, true);
  GameCharacter.SHOWTHROWS = new PlayerAction("showthrows", [28, 29, 30, 30, 30], true, false, true);
  GameCharacter.SOUL = new PlayerAction("soul", [36], false, true, false);
  GameCharacter.STAND = new PlayerAction("stand", [10, 10, 10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 6, 7, 7, 8, 8, 9, 9, 9, 9, 8, 8, 7, 7, 6, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 0], false, true, false);
  GameCharacter.STOPSHOT = new PlayerAction("stopshot", [23], true, false, false);
  GameCharacter.STOPTHROWS = new PlayerAction("stopthrows", [34], true, false, false);
  GameCharacter.THROWS = new PlayerAction("throws", [31, 32, 33, 34, 35], true, false, true);
  GameCharacter.WALK = new PlayerAction("walk", [1, 1, 2, 2, 3, 3, 4, 4, 5, 5], false, false, false);
  GameCharacter.LAUGH = new PlayerAction("laugh", [23], false, false, false);
});
