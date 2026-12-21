// Gerado de `ddt/view/character/RoomCharacter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $keys, $m, $pre, $statics, int } from "@ddt/flash/as3";
import { BaseCharacter } from "./BaseCharacter";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { BaseLightLayer } from "./BaseLightLayer";
import { SinpleLightLayer } from "./SinpleLightLayer";
import { RoomPlayerAction } from "./RoomPlayerAction";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { CharacterLoaderFactory } from "./CharacterLoaderFactory";
import { RoomCharaterLoader } from "./RoomCharaterLoader";
import { ItemManager } from "../../manager/ItemManager";
import { ShowCharacter } from "./ShowCharacter";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ICharacterLoader } from "./ICharacterLoader";

export class RoomCharacter extends BaseCharacter {
  declare _faceUpBmd: BitmapData;
  declare _faceBmd: BitmapData;
  declare _suitBmd: BitmapData;
  declare _light1: MovieClip;
  declare _light2: MovieClip;
  declare _light01: BaseLightLayer;
  declare _light02: SinpleLightLayer;
  declare _wing: MovieClip;
  declare _currentAction: RoomPlayerAction;
  declare _showGun: boolean;
  declare _recordNimbus: number;
  declare _playAnimation: boolean;
  declare _faceFrames: any[];
  declare _rect: Rectangle;
  declare _faceRect: Rectangle;
  declare _test: number;

  static readonly STANDBY: string = "standBy";
  static readonly CLOSE_EYES: string = "close_Eyes";
  static readonly WANDERING: string = "wandering";
  static readonly DAZED: string = "dazed";
  static readonly SMILE: string = "smile";
  static readonly SELF_SATISFIED: string = "selfSatisfied";
  static readonly RUT: string = "rut";
  static readonly WHISTLE: string = "whistle";
  static readonly MUG: string = "mug";
  declare static RANDOM_EXPRESSION: any[];
  static readonly HAPPY: string = "happy";
  static readonly LUAGH: string = "luagh";
  static readonly NAUGHTY: string = "naughty";
  static readonly SAD: string = "sad";
  static readonly SARROWFUL: string = "sarrowful";
  static readonly LOOK_AWRY: string = "look_awry";
  static readonly ANGRY: string = "angry";
  static readonly SULK: string = "sulk";
  static readonly COLD: string = "cold";
  static readonly DIZZY: string = "dizzy";
  static readonly SUPRISE: string = "suprise";
  static readonly SICK: string = "sick";
  static readonly SLEEPING: string = "sleeping";
  static readonly OH_MY_GOD: string = "oh_My_God";
  static readonly LOVE: string = "love";
  static _keyWords: Dictionary = null;

  constructor(param1: PlayerInfo, param2: boolean = false) {
    var $pre__currentAction: RoomPlayerAction = null;
    $pre__currentAction = RoomPlayerAction.creatAction(RoomCharacter.STANDBY, param1.getShowSuits());
    var $pre__showGun: boolean = false;
    $pre__showGun = param2;
    super(...$pre(new.target, { "_currentAction": $pre__currentAction, "_showGun": $pre__showGun }, [param1, true]) as [any, any]);
  }

  static getActionByWord(param1: string): string {
    var _loc2_: any = null;
    for (_loc2_ of $keys(RoomCharacter.KEY_WORDS)) {
      if (RoomCharacter._keyWords.get(_loc2_).indexOf(param1) > -1) {
        return _loc2_;
      }
    }
    return RoomCharacter.STANDBY;
  }

  static get KEY_WORDS(): Dictionary {
    if (RoomCharacter._keyWords == null) {
      RoomCharacter._keyWords = new Dictionary();
      RoomCharacter._keyWords.set(RoomCharacter.HAPPY, LanguageMgr.GetTranslation("room.roomPlayerActionKey.HAPPY").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.LUAGH, LanguageMgr.GetTranslation("room.roomPlayerActionKey.LUAGH").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.NAUGHTY, LanguageMgr.GetTranslation("room.roomPlayerActionKey.NAUGHTY").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.SAD, LanguageMgr.GetTranslation("room.roomPlayerActionKey.SAD").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.SARROWFUL, LanguageMgr.GetTranslation("room.roomPlayerActionKey.SARROWFUL").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.LOOK_AWRY, LanguageMgr.GetTranslation("room.roomPlayerActionKey.LOOK_AWRY").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.ANGRY, LanguageMgr.GetTranslation("room.roomPlayerActionKey.ANGRY").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.SULK, LanguageMgr.GetTranslation("room.roomPlayerActionKey.SULK").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.COLD, LanguageMgr.GetTranslation("room.roomPlayerActionKey.COLD").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.DIZZY, LanguageMgr.GetTranslation("room.roomPlayerActionKey.DIZZY").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.SUPRISE, LanguageMgr.GetTranslation("room.roomPlayerActionKey.SUPRISE").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.SICK, LanguageMgr.GetTranslation("room.roomPlayerActionKey.SICK").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.SLEEPING, LanguageMgr.GetTranslation("room.roomPlayerActionKey.SLEEPING").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.OH_MY_GOD, LanguageMgr.GetTranslation("room.roomPlayerActionKey.OH_MY_GOD").split("|"));
      RoomCharacter._keyWords.set(RoomCharacter.LOVE, LanguageMgr.GetTranslation("room.roomPlayerActionKey.LOVE").split("|"));
    }
    return RoomCharacter._keyWords;
  }

  set showGun(param1: boolean) {
    this._showGun = param1;
  }

  initLoader(): void {
    this._loader = this._factory.createLoader(this._info, CharacterLoaderFactory.ROOM);
    (this._loader as RoomCharaterLoader).showWeapon = this._showGun;
  }

  setContent(): void {
    var _loc1_: any[] = null;
    if (this._loader != null) {
      if (this._suitBmd && this._suitBmd != this._loader.getContent()[0]) {
        this._suitBmd.dispose();
      }
      this._suitBmd = this._loader.getContent()[0];
      if (this._faceBmd && this._faceBmd != this._loader.getContent()[2]) {
        this._faceBmd.dispose();
      }
      this._faceBmd = this._loader.getContent()[2];
      if (this._faceUpBmd && this._faceUpBmd != this._loader.getContent()[1]) {
        this._faceUpBmd.dispose();
      }
      this._faceUpBmd = this._loader.getContent()[1];
      if (this._wing && this._wing.parent) {
        this._wing.parent.removeChild(this._wing);
      }
      this._wing = this._loader.getContent()[3];
      if (this._wing && !this._playAnimation) {
        this.stopMovieClip(this._wing);
      }
    }
    this._body.width = BaseCharacter.BASE_WIDTH;
    this._body.height = BaseCharacter.BASE_HEIGHT;
    this._body.cacheAsBitmap = true;
    if (this._info.getSuitsType() == 1) {
      this._body.y = -13;
      _loc1_ = this._info.Style.split(",");
      if (ItemManager.Instance.getTemplateById(int(_loc1_[8].split("|")[0])).Property1 != "1") {
        if (this._wing) {
          this._wing.y = -40;
        }
      }
    }
    else {
      this._body.y = 0;
      if (this._wing) {
        this._wing.y = 0;
      }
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

  initSizeAndPics(): void {
    this.setCharacterSize(ShowCharacter.BIG_WIDTH, ShowCharacter.BIG_HEIGHT);
    this.setPicNum(1, 4);
    this._rect = new Rectangle(0, 0, this._characterWidth, this._characterHeight);
  }

  update(): void {
    if (!this._currentAction.repeat && this._currentAction.isEnd) {
      this.randomAction();
    }
    this.drawFrame(this._currentAction.next());
  }

  randomAction(): void {
    var _loc1_: number = Math.random();
    if (_loc1_ < 0.5) {
      this._currentAction = RoomPlayerAction.creatAction(RoomCharacter.CLOSE_EYES, this._info.getShowSuits());
    }
    else {
      this._currentAction = RoomPlayerAction.creatAction(RoomCharacter.WANDERING, this._info.getShowSuits());
    }
  }

  __loadComplete(param1: ICharacterLoader): void {
    super.__loadComplete(param1);
    this.updateLight();
  }

  updateLight(): void {
    if (this._info == null) {
      return;
    }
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
        if (this._light1 && this._light1.parent) {
          this._light1.parent.removeChild(this._light1);
        }
        this._light1 = null;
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

  callBack01(param1: BaseLightLayer): void {
    if (this._light1 && this._light1.parent) {
      this._light1.parent.removeChild(this._light1);
    }
    this._light1 = $as(param1.getContent(), MovieClip);
    if (this._light1 != null) {
      this._container.addChildAt(this._light1, 0);
      this._light1.x = 47;
      this._light1.y = 65;
    }
    this.restoreAnimationState();
    this.sortIndex();
  }

  callBack02(param1: SinpleLightLayer): void {
    if (this._light2 && this._light2.parent) {
      this._light2.parent.removeChild(this._light2);
    }
    this._light2 = $as(param1.getContent(), MovieClip);
    if (this._light2 != null) {
      this._container.addChild(this._light2);
      this._light2.x = 45;
      this._light2.y = 126;
    }
    this.restoreAnimationState();
    this.sortIndex();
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
    this.stopMovieClip(this._wing);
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

  doAction(param1: any): void {
    if (param1 == "") {
      return;
    }
    this._currentAction = RoomPlayerAction.creatAction(param1, this._info.getShowSuits());
  }

  createFrames(): void {
    var _loc2_: number = 0;
    var _loc3_: Rectangle = null;
    super.createFrames();
    this._faceFrames = [];
    var _loc1_: number = 0;
    while (_loc1_ < this._picLines) {
      _loc2_ = 0;
      while (_loc2_ < this._picsPerLine) {
        _loc3_ = new Rectangle(_loc2_ * 250, _loc1_ * 232, 250, 232);
        this._faceFrames.push(_loc3_);
        _loc2_++;
      }
      _loc1_++;
    }
  }

  drawFrame(param1: number, param2: number = 0, param3: boolean = true): void {
    param1 |= 0; param2 |= 0;
    this._body.bitmapData.fillRect(this._rect, 0);
    if (this._info.getShowSuits() && this._suitBmd) {
      this._body.bitmapData.copyPixels(this._suitBmd, this._frames[param1], new Point(0, 0), null, null, true);
    }
    else if (this._faceBmd != null && this._faceUpBmd != null) {
      this._body.bitmapData.copyPixels(this._faceBmd, this._frames[param1], new Point(0, 0), null, null, true);
      this._body.bitmapData.copyPixels(this._faceUpBmd, this._frames[0], new Point(0, 0), null, null, true);
    }
  }

  dispose(): void {
    super.dispose();
    if (this._faceUpBmd) {
      this._faceUpBmd.dispose();
    }
    this._faceUpBmd = null;
    if (this._faceBmd) {
      this._faceBmd.dispose();
    }
    this._faceBmd = null;
    if (this._suitBmd) {
      this._suitBmd.dispose();
    }
    this._suitBmd = null;
    if (this._light1) {
      ObjectUtils.disposeObject(this._light1);
    }
    this._light1 = null;
    if (this._light2) {
      ObjectUtils.disposeObject(this._light2);
    }
    this._light2 = null;
    if (this._light01) {
      ObjectUtils.disposeObject(this._light01);
    }
    this._light01 = null;
    if (this._light02) {
      ObjectUtils.disposeObject(this._light02);
    }
    this._light02 = null;
    if (this._wing) {
      ObjectUtils.disposeObject(this._wing);
    }
    this._wing = null;
    this._currentAction = null;
    RoomCharacter._keyWords = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RoomCharacter, "ddt.view.character.RoomCharacter", {
  fields(this: RoomCharacter) {
    this._faceUpBmd ??= null;
    this._faceBmd ??= null;
    this._suitBmd ??= null;
    this._light1 ??= null;
    this._light2 ??= null;
    this._light01 ??= null;
    this._light02 ??= null;
    this._wing ??= null;
    this._currentAction ??= null;
    this._showGun ??= false;
    this._recordNimbus ??= 0;
    this._playAnimation = true;
    this._faceFrames ??= null;
    this._rect ??= null;
    this._faceRect ??= null;
    this._test = 0;
    this._faceRect = new Rectangle(40, 0, 250, 232);
  },
  describe: "a:showGun:Boolean:writeonly",
});
$statics(RoomCharacter, ["RANDOM_EXPRESSION"], () => {
  RoomCharacter.RANDOM_EXPRESSION = [RoomCharacter.CLOSE_EYES, RoomCharacter.WANDERING, RoomCharacter.DAZED, RoomCharacter.SMILE, RoomCharacter.WHISTLE];
});
