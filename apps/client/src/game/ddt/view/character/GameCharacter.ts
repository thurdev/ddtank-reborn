// Gerado de `ddt/view/character/GameCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, $statics, $vector, int, uint } from "@ddt/flash/as3";
import { BaseCharacter } from "./BaseCharacter";
import { PlayerAction } from "../../command/PlayerAction";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Point } from "@ddt/flash/geom/Point";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ColorTransform } from "@ddt/flash/geom/ColorTransform";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { BitmapUtils } from "../../utils/BitmapUtils";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import { CharacterLoaderFactory } from "./CharacterLoaderFactory";
import { GameCharacterLoader } from "./GameCharacterLoader";
import { setTimeout, getQualifiedClassName } from "@ddt/flash/utils/functions";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { TweenEvent } from "../../../com/greensock/events/TweenEvent";
import { Player } from "../../../game/model/Player";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { Matrix } from "@ddt/flash/geom/Matrix";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class GameCharacter extends BaseCharacter {
  declare _currentAction: PlayerAction;
  declare _defaultAction: PlayerAction;
  declare _wing: MovieClip;
  declare _ghostMovie: MovieClip;
  declare _ghostShine: MovieClip;
  declare _frameStartPoint: Point;
  declare _spBitmapData: BitmapData[];
  declare _faceupBitmapData: BitmapData;
  declare _faceBitmapData: BitmapData;
  declare _lackHpFaceBitmapdata: BitmapData[];
  declare _faceDownBitmapdata: BitmapData;
  declare _normalSuit: BitmapData;
  declare _lackHpSuit: BitmapData;
  declare _soulFace: BitmapData;
  declare _tempCryFace: BitmapData;
  declare _cryTypes: any[];
  declare _cryType: number;
  declare _specialType: number;
  declare _state: number;
  declare _rect: Rectangle;
  declare _hasSuitSoul: boolean;
  declare _cryFrace: Sprite;
  declare _cryBmps: Bitmap[];
  declare _colors: any[];
  declare _isLackHp: boolean;
  declare _hasChangeToLackHp: boolean;
  declare _index: number;
  declare _isPlaying: boolean;
  declare black: boolean;
  declare blackBm: Bitmap;
  declare blackEyes: MovieClip;
  declare _wingState: number;
  declare closeEys: number;

  static readonly STAND_FRAME_1: any[] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 6, 7, 7, 8, 8, 9, 9, 9, 9, 8, 8, 7, 7, 6, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10, 10, 10, 10];
  static readonly STAND_FRAME_2: any[] = [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 6, 6, 7, 7, 8, 8, 9, 9, 9, 9, 8, 8, 7, 7, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7];
  declare static STAND: PlayerAction;
  static readonly LACK_FACE_DOWN: any[] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  static readonly LACK_FACE_UP: any[] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 10, 10, 10, 10, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  static readonly STAND_LACK_HP_FRAME: any[] = [0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0];
  static readonly STAND_LACK_HP_FRAME_1: any[] = [0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2];
  declare static STAND_LACK_HP: PlayerAction;
  declare static WALK_LACK_HP: PlayerAction;
  declare static WALK: PlayerAction;
  declare static SHOT: PlayerAction;
  declare static STOPSHOT: PlayerAction;
  declare static SHOWGUN: PlayerAction;
  declare static HIDEGUN: PlayerAction;
  declare static THROWS: PlayerAction;
  declare static STOPTHROWS: PlayerAction;
  declare static SHOWTHROWS: PlayerAction;
  declare static HIDETHROWS: PlayerAction;
  declare static SHAKE: PlayerAction;
  declare static HANDCLIP: PlayerAction;
  declare static HANDCLIP_LACK_HP: PlayerAction;
  declare static SOUL: PlayerAction;
  declare static SOUL_MOVE: PlayerAction;
  declare static SOUL_SMILE: PlayerAction;
  declare static SOUL_CRY: PlayerAction;
  declare static CRY: PlayerAction;
  declare static HIT: PlayerAction;
  static readonly SPECIAL_EFFECT_FRAMES: any[] = [0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2, 2, 3, 3, 0, 0, 1, 1, 2];
  declare static grayFilter: ColorMatrixFilter;
  static readonly GAME_WING_WAIT: number = 1;
  static readonly GAME_WING_MOVE: number = 2;
  static readonly GAME_WING_CRY: number = 3;
  static readonly GAME_WING_CLIP: number = 4;
  static readonly GAME_WING_SHOOT: number = 5;

  constructor(param1: PlayerInfo) {
    super(param1, true);
    this._currentAction = this._defaultAction = GameCharacter.STAND;
    this._body.x -= 62;
    this._body.y -= 83;
  }

  CreateCryFrace(param1: string): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: ColorTransform = null;
    var _loc5_: Bitmap = null;
    ObjectUtils.disposeObject(this._tempCryFace);
    this._tempCryFace = null;
    if (this._cryBmps) {
      _loc2_ = 0;
      while (_loc2_ < this._cryBmps.length) {
        ObjectUtils.disposeObject(this._cryBmps[_loc2_]);
        this._cryBmps[_loc2_] = null;
        _loc2_++;
      }
      this._cryBmps = null;
    }
    ObjectUtils.disposeAllChildren(this._cryFrace);
    this._cryFrace = null;
    this._colors = param1.split("|");
    this._cryFrace = new Sprite();
    this._cryBmps = $vector(3, null);
    this._cryBmps[0] = ComponentFactory.Instance.creatBitmap("asset.game.character.cryFaceAsset");
    this._cryFrace.addChild(this._cryBmps[0]);
    this._cryBmps[1] = ComponentFactory.Instance.creatBitmap("asset.game.character.cryChangeColorAsset");
    this._cryFrace.addChild(this._cryBmps[1]);
    this._cryBmps[1].visible = false;
    if (this._colors.length == this._cryBmps.length) {
      _loc3_ = 0;
      while (_loc3_ < this._colors.length) {
        if (!StringHelper.isNullOrEmpty(this._colors[_loc3_]) && this._colors[_loc3_].toString() != "undefined" && this._colors[_loc3_].toString() != "null" && this._cryBmps[_loc3_]) {
          this._cryBmps[_loc3_].visible = true;
          this._cryBmps[_loc3_].transform.colorTransform = BitmapUtils.getColorTransfromByColor(this._colors[_loc3_]);
          _loc4_ = BitmapUtils.getHightlightColorTransfrom(this._colors[_loc3_]);
          _loc5_ = new Bitmap(this._cryBmps[_loc3_].bitmapData, "auto", true);
          if (_loc4_) {
            _loc5_.transform.colorTransform = _loc4_;
          }
          _loc5_.blendMode = BlendMode.HARDLIGHT;
          this._cryFrace.addChild(_loc5_);
        }
        else if (this._cryBmps[_loc3_]) {
          this._cryBmps[_loc3_].transform.colorTransform = new ColorTransform();
        }
        _loc3_++;
      }
    }
    this._tempCryFace = new BitmapData(this._cryFrace.width, this._cryFrace.height, true, 0);
    this._tempCryFace.draw(this._cryFrace, null, null, BlendMode.NORMAL);
  }

  onClick(param1: MouseEvent): void {
    if (param1.altKey) {
      this._currentAction = GameCharacter.SOUL_SMILE;
    }
    else if (param1.ctrlKey) {
      this._currentAction = GameCharacter.SOUL_MOVE;
    }
    else {
      this._currentAction = GameCharacter.SOUL;
    }
  }

  set isLackHp(param1: boolean) {
    this._isLackHp = param1;
  }

  get State(): number {
    return this._state;
  }

  set State(param1: number) {
    param1 |= 0;
    if (this._state == param1) {
      return;
    }
    this._state = param1;
  }

  initSizeAndPics(): void {
    this.setCharacterSize(114, 95);
    this.setPicNum(3, 13);
    this._rect = new Rectangle(0, 0, this._characterWidth, this._characterHeight);
  }

  get weaponX(): number {
    return int(-this._characterWidth / 2 - 5);
  }

  get weaponY(): number {
    return int(-this._characterHeight + 12);
  }

  initLoader(): void {
    this._loader = this._factory.createLoader(this._info, CharacterLoaderFactory.GAME);
  }

  update(): void {
    if (this._isPlaying) {
      if (this._index < this._currentAction.frames[0].length) {
        if (this.isDead) {
          this.drawFrame(this._currentAction.frames[0][this._index++], 8, true);
        }
        else if (this._info.getShowSuits()) {
          this.drawFrame(this._currentAction.frames[0][this._index++], 6, true);
        }
        else if (this._currentAction == GameCharacter.STAND_LACK_HP) {
          this.drawFrame(GameCharacter.LACK_FACE_DOWN[this._index], 1, true);
          this.drawFrame(this._currentAction.frames[this.STATES_ENUM[this._specialType][0] % 2][this._index], 2, false);
          this.drawFrame(GameCharacter.LACK_FACE_UP[this._index], 4, false);
          this.drawFrame(GameCharacter.SPECIAL_EFFECT_FRAMES[this._index++], 5, false);
        }
        else if (this._currentAction == GameCharacter.STAND) {
          this.drawFrame(GameCharacter.STAND.frames[0][this._index], 1, true);
          this.drawFrame(GameCharacter.STAND.frames[0][this._index], 3, false);
          this.drawFrame(GameCharacter.STAND.frames[1][this._index++], 4, false);
        }
        else {
          this.drawFrame(this._currentAction.frames[0][this._index], 1, true);
          this.drawFrame(this._currentAction.frames[0][this._index], 3, false);
          this.drawFrame(this._currentAction.frames[0][this._index++], 4, false);
        }
      }
      else if (this._currentAction.repeat) {
        this._index = 0;
        if (this._currentAction == GameCharacter.STAND && this._isLackHp) {
          if (Math.random() < 0.33) {
            this.doAction(GameCharacter.STAND_LACK_HP);
          }
        }
      }
      else if (this._currentAction.stopAtEnd) {
        this._isPlaying = false;
      }
      else if (this.isDead) {
        this.doAction(GameCharacter.SOUL);
      }
      else if (this._currentAction == GameCharacter.CRY) {
        if (Math.random() < 0.33) {
          this.doAction(GameCharacter.STAND_LACK_HP);
        }
        else {
          this.doAction(GameCharacter.STAND);
        }
      }
      else if (this._isLackHp && this._currentAction == GameCharacter.STAND) {
        if (Math.random() < 0.33) {
          this.doAction(GameCharacter.STAND_LACK_HP);
        }
      }
      else {
        this.doAction(GameCharacter.STAND);
      }
    }
  }

  get STATES_ENUM(): any[] {
    if (this._info.Sex) {
      return GameCharacterLoader.MALE_STATES;
    }
    return GameCharacterLoader.FEMALE_STATES;
  }

  bombed(): void {
    if (this.black) {
      return;
    }
    this.black = true;
    this.blackBm.alpha = 1;
    this.addChild(this.blackBm);
    setTimeout($m(this.blackEyes, "gotoAndPlay"), 300, 1);
    this.addChild(this.blackEyes);
    if (this.contains(this._body)) {
      this.removeChild(this._body);
    }
    this.switchWingVisible(false);
    setTimeout($m(this, "changeToNormal"), 2000);
  }

  init(): void {
    this._currentframe = -1;
    this.initSizeAndPics();
    this.createFrames();
    this._body = new Bitmap(new BitmapData(this._characterWidth, this._characterHeight, true, 0), "auto", true);
    this.addChild(this._body);
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this._loadCompleted = false;
  }

  drawBlack(param1: BitmapData): void {
    var _loc2_: Rectangle = new Rectangle(0, 0, param1.width, param1.height);
    var _loc3_: number[] = param1.getVector(_loc2_);
    var _loc4_: number = uint(_loc3_.length);
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc3_[_loc5_] = uint(_loc3_[_loc5_] >> 24 << 24 | 0 << 16 | 0 << 8 | 0);
      _loc5_++;
    }
    param1.setVector(_loc2_, _loc3_);
  }

  changeToNormal(): void {
    var _loc1_: TweenMax = TweenMax.to(this.blackBm, 0.25, { "alpha": 0 });
    _loc1_.addEventListener(TweenEvent.COMPLETE, $m(this, "setBlack"));
    if (this.blackEyes.parent) {
      this.removeChild(this.blackEyes);
    }
    this.addChild(this._body);
    if (!this.isDead) {
      this.switchWingVisible(true);
    }
  }

  get isDead(): boolean {
    return this._currentAction == GameCharacter.SOUL || this._currentAction == GameCharacter.SOUL_CRY || this._currentAction == GameCharacter.SOUL_MOVE || this._currentAction == GameCharacter.SOUL_SMILE;
  }

  setBlack(param1: TweenEvent): void {
    (param1.target as TweenMax).removeEventListener(TweenEvent.COMPLETE, $m(this, "setBlack"));
    if (this.blackBm && this.blackBm.parent) {
      this.removeChild(this.blackBm);
    }
    this.black = false;
  }

  clearBomded(): void {
    this.black = false;
    if (this.blackEyes.parent) {
      this.removeChild(this.blackEyes);
    }
    if (this.blackBm.parent) {
      this.removeChild(this.blackBm);
    }
    this.addChild(this._body);
  }

  get standAction(): PlayerAction {
    if (this.State == Player.FULL_HP || this._info.getShowSuits()) {
      return GameCharacter.STAND;
    }
    return GameCharacter.STAND_LACK_HP;
  }

  get walkAction(): PlayerAction {
    if (this.State == Player.FULL_HP || this._info.getShowSuits()) {
      return GameCharacter.WALK;
    }
    return GameCharacter.WALK_LACK_HP;
  }

  get handClipAction(): PlayerAction {
    if (this.State == Player.FULL_HP || this._info.getShowSuits()) {
      return GameCharacter.HANDCLIP;
    }
    return GameCharacter.HANDCLIP_LACK_HP;
  }

  randomCryType(): void {
    this._cryType = int(Math.random() * 4);
    if (!this._info.getShowSuits()) {
      this._specialType = int(Math.random() * this._lackHpFaceBitmapdata.length);
    }
  }

  doAction(param1: any): void {
    var _loc2_: string = null;
    if (this._currentAction.canReplace(param1)) {
      this._currentAction = param1;
      this._index = 0;
    }
    if (this._currentAction == GameCharacter.STAND || this._currentAction == GameCharacter.STAND_LACK_HP) {
      if (this._ghostMovie && this._ghostMovie.parent) {
        this._ghostMovie.parent.removeChild(this._ghostMovie);
      }
      this.filters = null;
      if (this._ghostShine && this._ghostShine.parent) {
        this._ghostShine.parent.removeChild(this._ghostShine);
      }
    }
    else if (this.isDead) {
      this.switchWingVisible(false);
      this.clearBomded();
      if (this._ghostShine == null) {
        this._ghostShine = $as(ClassUtils.CreatInstance("asset.game.ghostShineAsset"), MovieClip);
      }
      this._ghostShine.x = -28;
      this._ghostShine.y = -50;
      if (this._info.getShowSuits()) {
        if (this._hasSuitSoul) {
          _loc2_ = !!this._info.Sex ? "asset.game.ghostManMovieAsset1" : "asset.game.ghostGirlMovieAsset1";
          if (this._ghostMovie == null) {
            this._ghostMovie = $as(ClassUtils.CreatInstance(_loc2_), MovieClip);
          }
          this.addChildAt(this._ghostMovie, 0);
          this._ghostMovie.x = -26;
          this._ghostMovie.y = -50;
        }
        else {
          if (this._ghostMovie == null) {
            this._ghostMovie = $as(ClassUtils.CreatInstance("asset.game.ghostMovieAsset"), MovieClip);
          }
          this.addChildAt(this._ghostMovie, 0);
        }
      }
      else {
        _loc2_ = !!this._info.Sex ? "asset.game.ghostManMovieAsset" : "asset.game.ghostGirlMovieAsset";
        if (this._ghostMovie && this._ghostMovie.parent) {
          this._ghostMovie.parent.removeChild(this._ghostMovie);
          this._ghostMovie = null;
        }
        this._ghostMovie = $as(ClassUtils.CreatInstance(_loc2_), MovieClip);
        this.addChild(this._ghostMovie);
        this._ghostMovie.x = -26;
        this._ghostMovie.y = -50;
      }
      this.filters = [new GlowFilter(7564475, 1, 6, 6, 2)];
      this.addChild(this._ghostShine);
    }
    else {
      if (this._ghostMovie && this._ghostMovie.parent) {
        this._ghostMovie.parent.removeChild(this._ghostMovie);
      }
      this.filters = null;
      if (this._ghostShine && this._ghostShine.parent) {
        this._ghostShine.parent.removeChild(this._ghostShine);
      }
    }
    if (this.leftWing && this.leftWing.totalFrames == 2 && this.rightWing && this.rightWing.totalFrames == 2) {
      if (this._currentAction == GameCharacter.STAND || this._currentAction == GameCharacter.STAND_LACK_HP) {
        this.WingState = GameCharacter.GAME_WING_WAIT;
        if (this.leftWing && this.leftWing["movie"] && this.rightWing && this.rightWing["movie"]) {
          this.leftWing["movie"].gotoAndStop(1);
          this.rightWing["movie"].gotoAndStop(1);
        }
      }
      else if (this.leftWing && this.leftWing["movie"] && this.rightWing && this.rightWing["movie"]) {
        this.leftWing["movie"].play();
        this.rightWing["movie"].play();
      }
    }
    else if (this._currentAction == GameCharacter.STAND || this._currentAction == GameCharacter.STAND_LACK_HP) {
      this.WingState = GameCharacter.GAME_WING_WAIT;
      if (this.leftWing && this.leftWing["movie"] && this.rightWing && this.rightWing["movie"]) {
        this.leftWing["movie"].gotoAndStop(1);
        this.rightWing["movie"].gotoAndStop(1);
      }
    }
    else if (this._currentAction == GameCharacter.WALK || this._currentAction == GameCharacter.WALK_LACK_HP) {
      if (this.leftWing && this.leftWing["movie"] && this.rightWing && this.rightWing["movie"]) {
        this.leftWing["movie"].play();
        this.rightWing["movie"].play();
      }
    }
    else if (this._currentAction == GameCharacter.CRY) {
      if (this.leftWing && this.leftWing["movie"] && this.rightWing && this.rightWing["movie"]) {
        this.leftWing["movie"].play();
        this.rightWing["movie"].play();
      }
    }
    else if (this._currentAction == GameCharacter.HANDCLIP || this._currentAction == GameCharacter.HANDCLIP_LACK_HP) {
      if (this.leftWing && this.leftWing["movie"] && this.rightWing && this.rightWing["movie"]) {
        this.leftWing["movie"].play();
        this.rightWing["movie"].play();
      }
    }
    else if (this._currentAction == GameCharacter.SHOWGUN || this._currentAction == GameCharacter.SHOWTHROWS) {
      if (this.leftWing && this.leftWing["movie"] && this.rightWing && this.rightWing["movie"]) {
        this.leftWing["movie"].play();
        this.rightWing["movie"].play();
      }
    }
    else if (this.leftWing && this.leftWing["movie"] && this.rightWing && this.rightWing["movie"]) {
      this.leftWing["movie"].play();
      this.rightWing["movie"].play();
    }
    this._isPlaying = true;
  }

  actionPlaying(): boolean {
    return this._isPlaying;
  }

  get currentAction(): any {
    return this._currentAction;
  }

  setDefaultAction(param1: any): void {
    if ($is(param1, PlayerAction)) {
      this._currentAction = param1;
    }
  }

  setContent(): void {
    var _loc1_: any[] = null;
    var _loc2_: BitmapData = null;
    var _loc3_: BitmapData = null;
    if (this._loader != null) {
      if (this._ghostMovie) {
        ObjectUtils.disposeObject(this._ghostMovie);
      }
      this._ghostMovie = null;
      _loc1_ = this._loader.getContent();
      if (this._info.getShowSuits()) {
        if (this._normalSuit && this._normalSuit != _loc1_[6]) {
          this._normalSuit.dispose();
        }
        this._normalSuit = _loc1_[6];
        if (this._lackHpSuit && this._lackHpSuit != _loc1_[7]) {
          this._lackHpSuit.dispose();
        }
        this._lackHpSuit = _loc1_[7];
        this._hasSuitSoul = this.checkHasSuitsSoul(this._lackHpSuit);
      }
      else {
        if (this._spBitmapData && this._spBitmapData != _loc1_[1]) {
          for (_loc2_ of $each(this._spBitmapData)) {
            _loc2_.dispose();
          }
        }
        this._spBitmapData = _loc1_[1];
        if (this._faceupBitmapData && this._faceupBitmapData != _loc1_[2]) {
          this._faceupBitmapData.dispose();
        }
        this._faceupBitmapData = _loc1_[2];
        if (this._faceBitmapData && this._faceBitmapData != _loc1_[3]) {
          this._faceBitmapData.dispose();
        }
        this._faceBitmapData = _loc1_[3];
        if (this._lackHpFaceBitmapdata && this._lackHpFaceBitmapdata != _loc1_[4]) {
          for (_loc3_ of $each(this._lackHpFaceBitmapdata)) {
            _loc3_.dispose();
          }
        }
        this._lackHpFaceBitmapdata = _loc1_[4];
        if (this._faceDownBitmapdata && this._faceDownBitmapdata != _loc1_[5]) {
          this._faceDownBitmapdata.dispose();
        }
        this._faceDownBitmapdata = _loc1_[5];
      }
      if (getQualifiedClassName(this._wing) != getQualifiedClassName(_loc1_[0])) {
        this.removeWing();
        this._wing = _loc1_[0];
        this.WingState = GameCharacter.GAME_WING_WAIT;
      }
      this.drawBomd();
      this.drawSoul();
      this.CreateCryFrace(this._info.Colors.split(",")[5]);
      this._isPlaying = true;
      this.update();
    }
  }

  checkHasSuitsSoul(param1: BitmapData): boolean {
    var _loc4_: number = 0;
    var _loc2_: Point = new Point(this._characterWidth * 11 - this._characterWidth / 2, this._characterHeight * 3 - this._characterHeight / 2);
    var _loc3_: number = int(_loc2_.x - 5);
    while (_loc3_ < _loc2_.x + 5) {
      _loc4_ = int(_loc2_.y - 5);
      while (_loc4_ < _loc2_.y + 5) {
        if (param1.getPixel(_loc3_, _loc4_) != 0) {
          return true;
        }
        _loc4_++;
      }
      _loc3_++;
    }
    return false;
  }

  removeWing(): void {
    if (this._wing == null) {
      return;
    }
    if (this.rightWing && this.rightWing.parent) {
      this.rightWing.parent.removeChild(this.rightWing);
    }
    if (this.leftWing && this.leftWing.parent) {
      this.leftWing.parent.removeChild(this.leftWing);
    }
    this._wing = null;
  }

  switchWingVisible(param1: boolean): void {
    if (this.leftWing && this.rightWing) {
      this.rightWing.visible = this.leftWing.visible = param1;
    }
  }

  setWingPos(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    if (this.rightWing && this.leftWing) {
      this.rightWing.x = this.leftWing.x = param1;
      this.rightWing.y = this.leftWing.y = param2;
    }
  }

  setWingScale(param1: number, param2: number): void {
    param1 = +param1; param2 = +param2;
    if (this.rightWing && this.leftWing) {
      this.leftWing.scaleX = this.rightWing.scaleX = param1;
      this.leftWing.scaleY = this.rightWing.scaleY = param2;
    }
  }

  set WingState(param1: number) {
    param1 |= 0;
    this._wingState = param1;
    if (this.leftWing && this.leftWing.totalFrames == 2 && this.rightWing && this.rightWing.totalFrames == 2) {
      if (this._wingState == GameCharacter.GAME_WING_SHOOT) {
        this._wingState = 2;
      }
      else {
        this._wingState = 1;
      }
    }
    if (this.leftWing && this.rightWing) {
      this.leftWing.gotoAndStop(this._wingState);
      this.rightWing.gotoAndStop(this._wingState);
    }
  }

  get WingState(): number {
    return this._wingState;
  }

  get wing(): MovieClip {
    return this._wing;
  }

  get leftWing(): MovieClip {
    if (this._wing) {
      return this._wing["leftWing"];
    }
    return null;
  }

  get rightWing(): MovieClip {
    if (this._wing) {
      return this._wing["rightWing"];
    }
    return null;
  }

  dispose(): void {
    var _loc1_: number = 0;
    this.removeWing();
    ObjectUtils.disposeObject(this._ghostMovie);
    this._ghostMovie = null;
    ObjectUtils.disposeObject(this._ghostShine);
    this._ghostShine = null;
    ObjectUtils.disposeObject(this._spBitmapData);
    this._spBitmapData = null;
    ObjectUtils.disposeObject(this._faceupBitmapData);
    this._faceupBitmapData = null;
    ObjectUtils.disposeObject(this._faceBitmapData);
    this._faceBitmapData = null;
    ObjectUtils.disposeObject(this._lackHpFaceBitmapdata);
    this._lackHpFaceBitmapdata = null;
    ObjectUtils.disposeObject(this._faceDownBitmapdata);
    this._faceDownBitmapdata = null;
    ObjectUtils.disposeObject(this._normalSuit);
    this._normalSuit = null;
    ObjectUtils.disposeObject(this._lackHpSuit);
    this._lackHpSuit = null;
    ObjectUtils.disposeObject(this._soulFace);
    this._soulFace = null;
    ObjectUtils.disposeObject(this._tempCryFace);
    this._tempCryFace = null;
    if (this._cryBmps) {
      _loc1_ = 0;
      while (_loc1_ < this._cryBmps.length) {
        ObjectUtils.disposeObject(this._cryBmps[_loc1_]);
        this._cryBmps[_loc1_] = null;
        _loc1_++;
      }
    }
    ObjectUtils.disposeAllChildren(this._cryFrace);
    this._cryFrace = null;
    ObjectUtils.disposeObject(this.blackBm);
    this.blackBm = null;
    ObjectUtils.disposeObject(this.blackEyes);
    this.blackEyes = null;
    super.dispose();
    this._frameStartPoint = null;
    this._cryBmps = null;
  }

  drawSoul(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: Matrix = null;
    var _loc5_: BitmapData = null;
    var _loc6_: number = 0;
    var _loc7_: Rectangle = null;
    var _loc8_: number = NaN;
    var _loc1_: Point = new Point(0, 0);
    if (this._info.getShowSuits()) {
      this._soulFace = new BitmapData(this._normalSuit.width, this._normalSuit.height, true, 0);
      _loc2_ = 0;
      while (_loc2_ < 4) {
        _loc1_.x = this._characterWidth * _loc2_;
        this._soulFace.copyPixels(this._lackHpSuit, this._frames[36], _loc1_, null, null, true);
        _loc2_++;
      }
    }
    else {
      this._soulFace = new BitmapData(this._faceBitmapData.width, this._faceBitmapData.height, true, 0);
      _loc3_ = 0;
      _loc4_ = new Matrix();
      _loc5_ = new BitmapData(this._faceBitmapData.width, this._faceBitmapData.height, true, 0);
      _loc6_ = 0;
      while (_loc6_ < 4) {
        _loc1_.x = this._characterWidth * _loc6_;
        switch (_loc6_) {
          case 0:
            _loc3_ = 0;
            break;
          case 1:
            _loc3_ = 10;
            break;
          case 2:
            _loc3_ = 14;
            break;
          case 3:
            _loc3_ = 17;
            break;
        }
        _loc1_.x = this._characterWidth * _loc6_;
        this._soulFace.copyPixels(this._faceBitmapData, this._frames[_loc3_], _loc1_, null, null, true);
        _loc6_++;
      }
      _loc4_.scale(0.75, 0.75);
      _loc1_.x = _loc1_.y = 0;
      _loc5_.draw(this._soulFace, _loc4_, null, null, null, true);
      _loc7_ = new Rectangle(0, 0, this._characterWidth, this._characterHeight);
      this._soulFace.fillRect(this._soulFace.rect, 0);
      _loc8_ = 0;
      while (_loc8_ < 4) {
        _loc7_.x = _loc8_ * this._characterWidth * 0.75;
        _loc1_.x = this._characterWidth * _loc8_ + 7;
        _loc1_.y = 5;
        this._soulFace.copyPixels(this._faceDownBitmapdata, this._frames[36], new Point(_loc8_ * this._characterWidth, 0), null, null, true);
        this._soulFace.copyPixels(_loc5_, _loc7_, _loc1_, null, null, true);
        this._soulFace.copyPixels(this._faceupBitmapData, this._frames[36], new Point(_loc8_ * this._characterWidth, 0), null, null, true);
        _loc8_++;
      }
      _loc1_.x = _loc1_.y = 0;
      this._soulFace.applyFilter(this._soulFace, this._soulFace.rect, _loc1_, GameCharacter.grayFilter);
      _loc5_.dispose();
    }
  }

  drawBomd(): void {
    var _loc1_: BitmapData = new BitmapData(this._body.width, this._body.height, true, 0);
    _loc1_.fillRect(new Rectangle(0, 0, _loc1_.height, _loc1_.height), 0);
    if (this._info.getShowSuits()) {
      _loc1_.copyPixels(this._normalSuit, this._frames[1], this._frameStartPoint, null, null, true);
    }
    else {
      _loc1_.copyPixels(this._faceDownBitmapdata, this._frames[1], this._frameStartPoint, null, null, true);
      _loc1_.copyPixels(this._faceBitmapData, this._frames[1], this._frameStartPoint, null, null, true);
      _loc1_.copyPixels(this._faceupBitmapData, this._frames[1], this._frameStartPoint, null, null, true);
    }
    this.drawBlack(_loc1_);
    this.blackBm = new Bitmap(_loc1_);
    this.blackBm.x = this._body.x;
    this.blackBm.y = this._body.y;
    if (this.blackEyes == null) {
      this.blackEyes = $as(ClassUtils.CreatInstance("asset.game.bombedAsset1"), MovieClip);
      this.blackEyes.x = 8;
      this.blackEyes.y = -10;
    }
  }

  drawFrame(param1: number, param2: number = 0, param3: boolean = true): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: BitmapData = null;
    if (param2 == 1) {
      _loc4_ = this._faceDownBitmapdata;
    }
    else if (param2 == 2) {
      _loc4_ = this._lackHpFaceBitmapdata[this._specialType];
    }
    else if (param2 == 3) {
      if (this._currentAction == GameCharacter.CRY && this._cryType > 0) {
        _loc4_ = this._tempCryFace;
      }
      else {
        _loc4_ = this._faceBitmapData;
      }
    }
    else if (param2 == 4) {
      _loc4_ = this._faceupBitmapData;
    }
    else if (param2 == 5) {
      _loc4_ = this._spBitmapData[this._specialType];
    }
    else if (param2 == 6) {
      _loc4_ = this._normalSuit;
    }
    else if (param2 == 7) {
      _loc4_ = this._lackHpSuit;
    }
    else if (param2 == 8) {
      _loc4_ = this._soulFace;
    }
    if (this._currentAction == GameCharacter.SOUL) {
      if (this.closeEys < 4) {
        param1 = 1;
      }
      else if (Math.random() < 0.008) {
        this.closeEys = 0;
      }
      ++this.closeEys;
    }
    if (_loc4_ != null) {
      if (param1 < 0 || param1 >= this._frames.length) {
        param1 = 0;
      }
      this._currentframe = param1;
      if (param3) {
        this._body.bitmapData.fillRect(this._rect, 0);
      }
      if (this._currentAction == GameCharacter.CRY && (param2 == 2 || param2 == 3)) {
        this._body.bitmapData.copyPixels(_loc4_, this._frames[param1 - this._cryTypes[this._cryType]], this._frameStartPoint, null, null, true);
      }
      else {
        this._body.bitmapData.copyPixels(_loc4_, this._frames[param1], this._frameStartPoint, null, null, true);
      }
    }
  }

}
$class(GameCharacter, "ddt.view.character.GameCharacter", {
  fields(this: GameCharacter) {
    this._currentAction ??= null;
    this._defaultAction ??= null;
    this._wing ??= null;
    this._ghostMovie ??= null;
    this._ghostShine ??= null;
    this._frameStartPoint ??= null;
    this._spBitmapData ??= null;
    this._faceupBitmapData ??= null;
    this._faceBitmapData ??= null;
    this._lackHpFaceBitmapdata ??= null;
    this._faceDownBitmapdata ??= null;
    this._normalSuit ??= null;
    this._lackHpSuit ??= null;
    this._soulFace ??= null;
    this._tempCryFace ??= null;
    this._cryTypes ??= null;
    this._cryType ??= 0;
    this._specialType = 0;
    this._state ??= 0;
    this._rect ??= null;
    this._hasSuitSoul = true;
    this._cryFrace ??= null;
    this._cryBmps ??= null;
    this._colors ??= null;
    this._isLackHp ??= false;
    this._hasChangeToLackHp ??= false;
    this._index ??= 0;
    this._isPlaying = false;
    this.black ??= false;
    this.blackBm ??= null;
    this.blackEyes ??= null;
    this._wingState = 0;
    this.closeEys ??= 0;
    this._frameStartPoint = new Point(0, 0);
    this._cryTypes = [0, 16, 13, 10];
    this._state = Player.FULL_HP;
    this._index = int(90 * Math.random());
  },
  describe: "a:isLackHp:Boolean:writeonly;a:State:int:readwrite;a:weaponX:int:readonly;a:weaponY:int:readonly;a:standAction:ddt.command::PlayerAction:readonly;a:walkAction:ddt.command::PlayerAction:readonly;a:handClipAction:ddt.command::PlayerAction:readonly;a:currentAction:*:readonly;a:WingState:int:readwrite;a:wing:flash.display::MovieClip:readonly;a:leftWing:flash.display::MovieClip:readonly;a:rightWing:flash.display::MovieClip:readonly",
});
$statics(GameCharacter, ["STAND","STAND_LACK_HP","WALK_LACK_HP","WALK","SHOT","STOPSHOT","SHOWGUN","HIDEGUN","THROWS","STOPTHROWS","SHOWTHROWS","HIDETHROWS","SHAKE","HANDCLIP","HANDCLIP_LACK_HP","SOUL","SOUL_MOVE","SOUL_SMILE","SOUL_CRY","CRY","HIT","grayFilter"], () => {
  GameCharacter.STAND = new PlayerAction("stand", [GameCharacter.STAND_FRAME_1, GameCharacter.STAND_FRAME_2], false, true, false);
  GameCharacter.STAND_LACK_HP = new PlayerAction("standLackHP", [GameCharacter.STAND_LACK_HP_FRAME, GameCharacter.STAND_LACK_HP_FRAME_1], false, false, false);
  GameCharacter.WALK_LACK_HP = new PlayerAction("walkLackHP", [[1, 1, 2, 2, 3, 3, 4, 4, 5, 5]], false, true, false);
  GameCharacter.WALK = new PlayerAction("walk", [[1, 1, 2, 2, 3, 3, 4, 4, 5, 5]], false, true, false);
  GameCharacter.SHOT = new PlayerAction("shot", [[22, 23, 26, 27]], true, false, true);
  GameCharacter.STOPSHOT = new PlayerAction("stopshot", [[23]], true, false, false);
  GameCharacter.SHOWGUN = new PlayerAction("showgun", [[19, 20, 21, 21, 21]], true, false, true);
  GameCharacter.HIDEGUN = new PlayerAction("hidegun", [[27]], true, false, false);
  GameCharacter.THROWS = new PlayerAction("throws", [[31, 32, 33, 34, 35]], true, false, true);
  GameCharacter.STOPTHROWS = new PlayerAction("stopthrows", [[34]], true, false, false);
  GameCharacter.SHOWTHROWS = new PlayerAction("showthrows", [[28, 29, 30, 30, 30]], true, false, true);
  GameCharacter.HIDETHROWS = new PlayerAction("hidethrows", [[35]], true, false, false);
  GameCharacter.SHAKE = new PlayerAction("shake", [[6, 6, 7, 7, 8, 8, 9, 9, 8, 8, 7, 7, 6, 6]], false, false, false);
  GameCharacter.HANDCLIP = new PlayerAction("handclip", [[13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13]], true, false, false);
  GameCharacter.HANDCLIP_LACK_HP = new PlayerAction("handclip", [[13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13, 14, 14, 15, 15, 14, 14, 13, 13]], true, false, false);
  GameCharacter.SOUL = new PlayerAction("soul", [[0]], false, true, false);
  GameCharacter.SOUL_MOVE = new PlayerAction("soulMove", [[1]], false, true, false);
  GameCharacter.SOUL_SMILE = new PlayerAction("soulSmile", [[2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]], false, false, false);
  GameCharacter.SOUL_CRY = new PlayerAction("soulCry", [[3]], false, true, false);
  GameCharacter.CRY = new PlayerAction("cry", [[16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18, 16, 16, 17, 17, 18, 18]], false, false, false);
  GameCharacter.HIT = new PlayerAction("hit", [[12, 12, 24, 24, 24, 24, 24, 24, 24, 24, 25, 25, 38, 38, 38, 38, 11, 11, 11, 11]], false, false, false);
  GameCharacter.grayFilter = new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0]);
});
