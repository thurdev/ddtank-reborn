// Gerado de `ddt/view/character/BaseCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, $pre, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ICharacter } from "./ICharacter";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { PlayerInfo } from "../../data/player/PlayerInfo";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { PixelSnapping } from "@ddt/flash/display/PixelSnapping";
import { PlayerPropertyEvent } from "../../events/PlayerPropertyEvent";
import { Event } from "@ddt/flash/events/Event";
import { ShowCharacterLoader } from "./ShowCharacterLoader";
import { CharacterLoaderFactory } from "./CharacterLoaderFactory";
import { Point } from "@ddt/flash/geom/Point";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { ICharacterLoader } from "./ICharacterLoader";
import type { ICharacterLoaderFactory } from "./ICharacterLoaderFactory";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BaseCharacter extends Sprite {
  declare _info: PlayerInfo;
  declare _frames: any[];
  declare _loader: ICharacterLoader;
  declare _characterWidth: number;
  declare _characterHeight: number;
  declare _factory: ICharacterLoaderFactory;
  declare _dir: number;
  declare _container: Sprite;
  declare _body: Bitmap;
  declare _currentframe: number;
  declare _loadCompleted: boolean;
  declare _picLines: number;
  declare _picsPerLine: number;
  declare _autoClearLoader: boolean;
  declare _characterBitmapdata: BitmapData;
  declare _bitmapChanged: boolean;
  declare _lifeUpdate: boolean;
  declare _disposed: boolean;

  static readonly BASE_WIDTH: number = 120;
  static readonly BASE_HEIGHT: number = 165;

  constructor(param1: PlayerInfo, param2: boolean) {
    var $pre__info: PlayerInfo = null;
    $pre__info = param1;
    var $pre__lifeUpdate: boolean = false;
    $pre__lifeUpdate = param2;
    super(...$pre(new.target, { "_info": $pre__info, "_lifeUpdate": $pre__lifeUpdate }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
  }

  get characterWidth(): number {
    return this._characterWidth;
  }

  get characterHeight(): number {
    return this._characterHeight;
  }

  init(): void {
    this._currentframe = -1;
    this.initSizeAndPics();
    this.createFrames();
    this._container = new Sprite();
    this.addChild(this._container);
    this._body = new Bitmap(new BitmapData(this._characterWidth + 1, this._characterHeight, true, 0), PixelSnapping.NEVER, true);
    this._container.addChild(this._body);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this._loadCompleted = false;
  }

  initSizeAndPics(): void {
    this.setCharacterSize(BaseCharacter.BASE_WIDTH, BaseCharacter.BASE_HEIGHT);
    this.setPicNum(1, 3);
  }

  initEvent(): void {
    this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeFromStage"));
  }

  __addToStage(param1: Event): void {
    if (this._lifeUpdate) {
      this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    }
  }

  __removeFromStage(param1: Event): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  __enterFrame(param1: Event): void {
    this.update();
  }

  update(): void {
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (this._disposed) return;
    if (param1.changedProperties.get(PlayerInfo.STYLE) || param1.changedProperties.get(PlayerInfo.COLORS)) {
      if (this._loader == null) {
        this.initLoader();
        this._loader.load($m(this, "__loadComplete"));
      }
      else {
        this._loader.update();
      }
    }
  }

  setCharacterSize(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    this._characterWidth = param1;
    this._characterHeight = param2;
  }

  setPicNum(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._picLines = param1;
    this._picsPerLine = param2;
  }

  setColor(param1: any): boolean {
    return false;
  }

  get info(): PlayerInfo {
    return this._info;
  }

  get currentFrame(): number {
    return this._currentframe;
  }

  set characterBitmapdata(param1: BitmapData) {
    if (param1 == this._characterBitmapdata) {
      return;
    }
    this._characterBitmapdata = param1;
    this._bitmapChanged = true;
  }

  get characterBitmapdata(): BitmapData {
    return this._characterBitmapdata;
  }

  get completed(): boolean {
    return this._loadCompleted;
  }

  getCharacterLoadLog(): string {
    if ($is(this._loader, ShowCharacterLoader)) {
      return ($as(this._loader, ShowCharacterLoader)).getUnCompleteLog();
    }
    return "not ShowCharacterLoader";
  }

  doAction(param1: any): void {
  }

  setDefaultAction(param1: any): void {
  }

  show(param1: boolean = true, param2: number = 1, param3: boolean = true): void {
    param2 |= 0;
    this._dir = param2 > 0 ? int(int(1)) : int(int(-1));
    this.scaleX = this._dir;
    this._autoClearLoader = param1;
    if (!this._loadCompleted) {
      if (this._loader == null) {
        this.initLoader();
      }
      this._loader.load($m(this, "__loadComplete"));
    }
  }

  __loadComplete(param1: ICharacterLoader): void {
    this._loadCompleted = true;
    this.setContent();
    if (this._autoClearLoader && this._loader != null) {
      this._loader.dispose();
      this._loader = null;
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  setContent(): void {
    if (this._loader != null) {
      if (this._characterBitmapdata && this._characterBitmapdata != this._loader.getContent()[0]) {
        this._characterBitmapdata.dispose();
      }
      this.characterBitmapdata = this._loader.getContent()[0];
    }
    this.drawFrame(this._currentframe);
  }

  setFactory(param1: ICharacterLoaderFactory): void {
    this._factory = param1;
  }

  initLoader(): void {
    this._loader = this._factory.createLoader(this._info, CharacterLoaderFactory.SHOW);
  }

  drawFrame(param1: number, param2: number = 0, param3: boolean = true): void {
    param1 |= 0; param2 |= 0;
    if (this._characterBitmapdata != null) {
      if (param1 < 0 || param1 >= this._frames.length) {
        param1 = 0;
      }
      if (param1 != this._currentframe || this._bitmapChanged) {
        this._bitmapChanged = false;
        this._currentframe = param1;
        this._body.bitmapData.copyPixels(this._characterBitmapdata, this._frames[this._currentframe], new Point(0, 0));
      }
    }
  }

  createFrames(): void {
    var _loc2_: number = 0;
    var _loc3_: Rectangle = null;
    this._frames = [];
    var _loc1_: number = 0;
    while (_loc1_ < this._picLines) {
      _loc2_ = 0;
      while (_loc2_ < this._picsPerLine) {
        _loc3_ = new Rectangle(_loc2_ * this._characterWidth, _loc1_ * this._characterHeight, this._characterWidth, this._characterHeight);
        this._frames.push(_loc3_);
        _loc2_++;
      }
      _loc1_++;
    }
  }

  set smoothing(param1: boolean) {
    this._body.smoothing = param1;
  }

  set showGun(param1: boolean) {
  }

  setShowLight(param1: boolean, param2: Point = null): void {
  }

  get currentAction(): any {
    return "";
  }

  actionPlaying(): boolean {
    return false;
  }

  dispose(): void {
    this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this._disposed = true;
    this._info = null;
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    this.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__removeFromStage"));
    if (this._loader) {
      this._loader.dispose();
      this._loader = null;
    }
    this._factory = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._body && this._body.bitmapData) {
      this._body.bitmapData.dispose();
    }
    this._body = null;
    if (this._characterBitmapdata) {
      this._characterBitmapdata.dispose();
    }
    this._characterBitmapdata = null;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(BaseCharacter, "ddt.view.character.BaseCharacter", {
  implements: [ICharacter, Disposeable],
  fields(this: BaseCharacter) {
    this._info ??= null;
    this._frames ??= null;
    this._loader ??= null;
    this._characterWidth ??= NaN;
    this._characterHeight ??= NaN;
    this._factory ??= null;
    this._dir ??= 0;
    this._container ??= null;
    this._body ??= null;
    this._currentframe ??= 0;
    this._loadCompleted ??= false;
    this._picLines ??= 0;
    this._picsPerLine ??= 0;
    this._autoClearLoader ??= false;
    this._characterBitmapdata ??= null;
    this._bitmapChanged ??= false;
    this._lifeUpdate ??= false;
    this._disposed ??= false;
  },
  describe: "a:characterWidth:Number:readonly;a:characterHeight:Number:readonly;a:info:ddt.data.player::PlayerInfo:readonly;a:currentFrame:int:readonly;a:characterBitmapdata:flash.display::BitmapData:readwrite;a:completed:Boolean:readonly;a:smoothing:Boolean:writeonly;a:showGun:Boolean:writeonly;a:currentAction:*:readonly",
});
