// Gerado de `ddt/view/character/ShowCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BaseCharacter } from "./BaseCharacter";
import { Point } from "@ddt/flash/geom/Point";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { BaseLightLayer } from "./BaseLightLayer";
import { SinpleLightLayer } from "./SinpleLightLayer";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Sprite } from "@ddt/flash/display/Sprite";
import { PlayerInfo } from "../../data/player/PlayerInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerPropertyEvent } from "../../events/PlayerPropertyEvent";
import { CharacterLoaderFactory } from "./CharacterLoaderFactory";
import { ShowCharacterLoader } from "./ShowCharacterLoader";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ItemManager } from "../../manager/ItemManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ICharacterLoader } from "./ICharacterLoader";

export class ShowCharacter extends BaseCharacter {
  declare _showLight: boolean;
  declare _lightPos: Point;
  declare _light1: MovieClip;
  declare _light2: MovieClip;
  declare _light01: BaseLightLayer;
  declare _light02: SinpleLightLayer;
  declare _loading: MovieClip;
  declare _showGun: boolean;
  declare _characterWithWeapon: BitmapData;
  declare _characterWithoutWeapon: BitmapData;
  declare _wing: MovieClip;
  declare _staticBmp: Sprite;
  declare _currentAction: string;
  declare _recordNimbus: number;
  declare _needMultiFrame: boolean;
  declare _playAnimation: boolean;
  declare _wpCrtBmd: BitmapData;
  declare _winCrtBmd: BitmapData;

  static readonly STAND: string = "stand";
  static readonly WIN: string = "win";
  static readonly LOST: string = "lost";
  static readonly BIG_WIDTH: number = 250;
  static readonly BIG_HEIGHT: number = 342;

  constructor(param1: PlayerInfo, param2: boolean = true, param3: boolean = true, param4: boolean = false) {
    super(param1, false);
    this._showGun = param2;
    this._showLight = param3;
    this._lightPos = new Point(0, 0);
    this._needMultiFrame = param4;
    this._loading = $as(ComponentFactory.Instance.creat("asset.core.character.FigureBgAsset"), MovieClip);
    this._container.addChild(this._loading);
    this._currentAction = ShowCharacter.STAND;
  }

  initEvent(): void {
    super.initEvent();
    this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChangeII"));
  }

  __propertyChangeII(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get(PlayerInfo.NIMBUS)) {
      this.updateLight();
    }
  }

  set showGun(param1: boolean) {
    if (param1 == this._showGun) {
      return;
    }
    this._showGun = param1;
    this.updateCharacter();
  }

  initLoader(): void {
    this._loader = this._factory.createLoader(this._info, CharacterLoaderFactory.SHOW);
    (this._loader as ShowCharacterLoader).needMultiFrames = this._needMultiFrame;
  }

  set scaleX(param1: number) {
    param1 = +param1;
    super.scaleX = this._dir = int(param1);
    if (!this._loadCompleted) {
      this._loading.loading1.visible = param1 == 1;
      this._loading.loading2.visible = !this._loading.loading1.visible;
    }
    this._container.x = param1 < 0 ? Number(Number(-this._characterWidth)) : Number(Number(0));
  }

  setShowLight(param1: boolean, param2: Point = null): void {
    if (this._showLight == param1 && this._lightPos == param2) {
      return;
    }
    this._showLight = param1;
    if (param1) {
      if (param2 == null) {
        param2 = new Point(0, 0);
      }
      this._lightPos = param2;
    }
    this.updateLight();
  }

  stopMovieClip(param1: MovieClip): void {
    var _loc2_: number = 0;
    if (param1) {
      param1.gotoAndStop(1);
      if (param1.numChildren > 0) {
        _loc2_ = 0;
        while (_loc2_ < param1.numChildren) {
          this.stopMovieClip($as(param1.getChildAt(_loc2_), MovieClip));
          _loc2_++;
        }
      }
    }
  }

  playMovieClip(param1: MovieClip): void {
    var _loc2_: number = 0;
    if (param1) {
      param1.gotoAndPlay(1);
      if (param1.numChildren > 0) {
        _loc2_ = 0;
        while (_loc2_ < param1.numChildren) {
          this.playMovieClip($as(param1.getChildAt(_loc2_), MovieClip));
          _loc2_++;
        }
      }
    }
  }

  stopWing(): void {
    this.stopMovieClip(this._wing);
  }

  stopAnimation(): void {
    this._playAnimation = false;
    this.stopAllMoiveClip();
  }

  playAnimation(): void {
    this._playAnimation = true;
    this.playAllMoiveClip();
  }

  stopAllMoiveClip(): void {
    this.stopMovieClip(this._light1);
    this.stopMovieClip(this._light2);
    this.stopWing();
  }

  playAllMoiveClip(): void {
    this.playMovieClip(this._light1);
    this.playMovieClip(this._light2);
    this.playMovieClip(this._wing);
  }

  restoreAnimationState(): void {
    if (this._playAnimation) {
      this.playAllMoiveClip();
    }
    else {
      this.stopAllMoiveClip();
    }
  }

  drawBitmapWithWingAndLight(): void {
    var _loc3_: DisplayObjectContainer = null;
    var _loc4_: number = 0;
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    _loc3_ = null;
    _loc4_ = 0;
    var _loc6_: Sprite = null;
    if (this._container == null || !this._loadCompleted) {
      return;
    }
    this.stopAllMoiveClip();
    _loc1_ = int(this._container.x);
    _loc2_ = int(this._container.y);
    _loc3_ = this._container.parent;
    _loc4_ = _loc3_.getChildIndex(this._container);
    var _loc5_: Rectangle = this._container.getBounds(this._container);
    _loc6_ = new Sprite();
    _loc3_.removeChild(this._container);
    this._container.x = -_loc5_.x * this._container.scaleX;
    this._container.y = -_loc5_.y * this._container.scaleX;
    _loc6_.addChild(this._container);
    var _loc7_: BitmapData = new BitmapData(_loc6_.width, _loc6_.height, true, 0);
    _loc7_.draw(_loc6_);
    var _loc8_: Bitmap = new Bitmap(_loc7_, "auto", true);
    _loc6_.removeChild(this._container);
    _loc6_.addChild(_loc8_);
    this._container.x = _loc1_;
    this._container.y = _loc2_;
    _loc3_.addChildAt(this._container, _loc4_);
    if (_loc6_.width > 140) {
      _loc6_.x = _loc6_.width - 17;
    }
    else {
      _loc6_.x = _loc6_.width;
    }
    this._staticBmp = _loc6_;
    this.restoreAnimationState();
  }

  getShowBitmapBig(): DisplayObject {
    if (this._staticBmp == null) {
      this.drawBitmapWithWingAndLight();
    }
    return this._staticBmp;
  }

  resetShowBitmapBig(): void {
    if (this._staticBmp && this._staticBmp.parent) {
      this._staticBmp.parent.removeChild(this._staticBmp);
    }
    this._staticBmp = null;
  }

  updateLight(): void {
    if (this._info == null) {
      return;
    }
    if (this._showLight && this.currentAction == ShowCharacter.STAND) {
      if (this._recordNimbus != this._info.Nimbus) {
        this._recordNimbus = this._info.Nimbus;
        if (this._info.getHaveLight()) {
          if (this._light02) {
            this._light02.dispose();
          }
          this._light02 = new SinpleLightLayer(this._info.Nimbus);
          this._light02.load($m(this, "callBack02"));
        }
        else {
          if (this._light02) {
            this._light02.dispose();
          }
          if (this._light2 && this._light2.parent) {
            this._light2.parent.removeChild(this._light2);
          }
          this._light2 = null;
        }
        if (this._info.getHaveCircle()) {
          if (this._light01) {
            this._light01.dispose();
          }
          this._light01 = new BaseLightLayer(this._info.Nimbus);
          this._light01.load($m(this, "callBack01"));
        }
        else {
          if (this._light01) {
            this._light01.dispose();
          }
          if (this._light1 && this._light1.parent) {
            this._light1.parent.removeChild(this._light1);
          }
          this._light1 = null;
        }
      }
    }
    else {
      this._recordNimbus = 0;
      if (this._light01) {
        this._light01.dispose();
      }
      if (this._light02) {
        this._light02.dispose();
      }
      if (this._light1 && this._light1.parent) {
        this._light1.parent.removeChild(this._light1);
      }
      if (this._light2 && this._light2.parent) {
        this._light2.parent.removeChild(this._light2);
      }
      this._light1 = null;
      this._light2 = null;
    }
  }

  callBack01(param1: BaseLightLayer): void {
    if (this._light1 && this._light1.parent) {
      this._light1.parent.removeChild(this._light1);
    }
    this._light1 = $as(param1.getContent(), MovieClip);
    if (this._light1 != null) {
      this._container.addChildAt(this._light1, 0);
      this._light1.x = this._lightPos.x + 47;
      this._light1.y = this._lightPos.y + 65;
    }
    this.drawBitmapWithWingAndLight();
    this.restoreAnimationState();
  }

  callBack02(param1: SinpleLightLayer): void {
    if (this._light2 && this._light2.parent) {
      this._light2.parent.removeChild(this._light2);
    }
    this._light2 = $as(param1.getContent(), MovieClip);
    if (this._light2 != null) {
      this._container.addChild(this._light2);
      this._light2.x = this._lightPos.x + 45;
      this._light2.y = this._lightPos.y + 126;
    }
    this.drawBitmapWithWingAndLight();
    this.restoreAnimationState();
  }

  updateCharacter(): void {
    if (this._loader != null && this._loader.getContent()[0] != null) {
      this.__loadComplete(this._loader);
    }
    else {
      this.setContent();
    }
  }

  get characterWithWeapon(): BitmapData {
    return this._characterWithWeapon;
  }

  setContent(): void {
    var _loc1_: any[] = null;
    if (this._loader != null) {
      _loc1_ = this._loader.getContent();
      if (this._characterWithWeapon && this._characterWithWeapon != _loc1_[0]) {
        this._characterWithWeapon.dispose();
      }
      if (this._characterWithoutWeapon && this._characterWithoutWeapon != _loc1_[1]) {
        this._characterWithoutWeapon.dispose();
      }
      this._characterWithWeapon = _loc1_[0];
      this._characterWithoutWeapon = _loc1_[1];
      if (this._wpCrtBmd) {
        this._wpCrtBmd.dispose();
      }
      this._wpCrtBmd = null;
      if (this._winCrtBmd) {
        this._winCrtBmd.dispose();
      }
      this._winCrtBmd = null;
      if (this._wing && this._wing.parent) {
        this._wing.parent.removeChild(this._wing);
      }
      this._wing = _loc1_[2];
    }
    if (this._showGun) {
      this.characterBitmapdata = this._characterWithWeapon;
    }
    else {
      this.characterBitmapdata = this._characterWithoutWeapon;
    }
    this.doAction(this._currentAction);
    this.drawBitmapWithWingAndLight();
  }

  get charaterWithoutWeapon(): BitmapData {
    if (this._wpCrtBmd == null) {
      this._wpCrtBmd = new BitmapData(this._characterWidth, this._characterHeight, true, 0);
      this._wpCrtBmd.copyPixels(this._characterWithoutWeapon, this._frames[0], new Point(0, 0));
    }
    return this._wpCrtBmd;
  }

  get winCharater(): BitmapData {
    if (this._winCrtBmd == null) {
      this._winCrtBmd = new BitmapData(this._characterWidth, this._characterHeight, true, 0);
      this._winCrtBmd.copyPixels(this._characterBitmapdata, this._frames[1], new Point(0, 0));
    }
    return this._winCrtBmd;
  }

  updateWing(): void {
    if (this._wing == null) {
      return;
    }
    var _loc1_: number = this._container.getChildIndex(this._body);
    _loc1_ = _loc1_ < 1 ? int(int(0)) : int(int(_loc1_ - 1));
    var _loc2_: any[] = this._info.Style.split(",");
    var _loc3_: boolean = ItemManager.Instance.getTemplateById(int(_loc2_[8].split("|")[0])).Property1 != "1";
    if (this._info.getSuitsType() == 1 && _loc3_) {
      this._wing.y = -40;
    }
    else {
      this._wing.y = 2;
      this._wing.x = -1;
    }
    if (this._info.wingHide) {
      if (this._wing.parent != null) {
        this._wing.parent.removeChild(this._wing);
      }
    }
    else {
      this._container.addChild(this._wing);
    }
    this.sortIndex();
  }

  sortIndex(): void {
    if (this._light1 != null) {
      this._container.addChild(this._light1);
    }
    if (this._wing != null && !this._info.wingHide) {
      this._container.addChild(this._wing);
    }
    if (this._body != null) {
      this._container.addChild(this._body);
    }
    if (this._light2 != null) {
      this._container.addChild(this._light2);
    }
  }

  removeWing(): void {
    if (this._wing && this._wing.parent) {
      this._wing.parent.removeChild(this._wing);
    }
  }

  __loadComplete(param1: ICharacterLoader): void {
    if (this._loading != null) {
      if (this._loading.parent) {
        this._loading.parent.removeChild(this._loading);
      }
    }
    super.__loadComplete(param1);
    this.updateLight();
  }

  doAction(param1: any): void {
    this._currentAction = param1;
    if (this._info.getSuitsType() == 1) {
      this._body.y = -13;
    }
    else {
      this._body.y = 0;
    }
    switch (this._currentAction) {
      case ShowCharacter.STAND:
        this.drawFrame(0);
        this.updateWing();
        break;
      case ShowCharacter.WIN:
        this.drawFrame(1);
        this.removeWing();
        break;
      case ShowCharacter.LOST:
        this.drawFrame(2);
        this.removeWing();
    }
  }

  initSizeAndPics(): void {
    this.setCharacterSize(ShowCharacter.BIG_WIDTH, ShowCharacter.BIG_HEIGHT);
    this.setPicNum(1, 2);
  }

  show(param1: boolean = true, param2: number = 1, param3: boolean = true): void {
    param2 |= 0;
    super.show(param1, param2, param3);
    if (param3) {
      this._body.width = BaseCharacter.BASE_WIDTH;
      this._body.height = BaseCharacter.BASE_HEIGHT;
      this._body.cacheAsBitmap = true;
    }
    else {
      this._body.width = ShowCharacter.BIG_WIDTH;
      this._body.height = ShowCharacter.BIG_HEIGHT;
      this._body.cacheAsBitmap = false;
    }
  }

  get currentAction(): any {
    return this._currentAction;
  }

  dispose(): void {
    if (this._info) {
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChangeII"));
    }
    if (this._light01) {
      this._light01.dispose();
    }
    this._light01 = null;
    if (this._light02) {
      this._light02.dispose();
    }
    this._light02 = null;
    if (this._light2 && this._light2.parent) {
      this._light2.parent.removeChild(this._light2);
    }
    this._light2 = null;
    if (this._light1 && this._light1.parent) {
      this._light1.parent.removeChild(this._light1);
    }
    this._light1 = null;
    super.dispose();
    if (this._characterWithoutWeapon) {
      this._characterWithoutWeapon.dispose();
    }
    this._characterWithoutWeapon = null;
    if (this._staticBmp) {
      ObjectUtils.disposeAllChildren(this._staticBmp);
      ObjectUtils.disposeObject(this._staticBmp);
      this._staticBmp = null;
    }
    if (this._characterWithWeapon) {
      this._characterWithWeapon.dispose();
    }
    this._characterWithWeapon = null;
    if (this._wing && this._wing.parent) {
      this._wing.parent.removeChild(this._wing);
    }
    this._wing = null;
    if (this._winCrtBmd) {
      this._winCrtBmd.dispose();
    }
    this._winCrtBmd = null;
    if (this._wpCrtBmd) {
      this._wpCrtBmd.dispose();
    }
    this._wpCrtBmd = null;
    if (this._loading && this._loading.parent) {
      this._loading.parent.removeChild(this._loading);
    }
    this._loading = null;
    this._lightPos = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get scaleX(): any { return super.scaleX; }
}
$class(ShowCharacter, "ddt.view.character.ShowCharacter", {
  fields(this: ShowCharacter) {
    this._showLight ??= false;
    this._lightPos ??= null;
    this._light1 ??= null;
    this._light2 ??= null;
    this._light01 ??= null;
    this._light02 ??= null;
    this._loading ??= null;
    this._showGun ??= false;
    this._characterWithWeapon ??= null;
    this._characterWithoutWeapon ??= null;
    this._wing ??= null;
    this._staticBmp ??= null;
    this._currentAction ??= null;
    this._recordNimbus ??= 0;
    this._needMultiFrame ??= false;
    this._playAnimation = true;
    this._wpCrtBmd ??= null;
    this._winCrtBmd ??= null;
  },
  describe: "a:showGun:Boolean:writeonly;a:scaleX:Number:writeonly;a:characterWithWeapon:flash.display::BitmapData:readonly;a:charaterWithoutWeapon:flash.display::BitmapData:readonly;a:winCharater:flash.display::BitmapData:readonly;a:currentAction:*:readonly",
});
