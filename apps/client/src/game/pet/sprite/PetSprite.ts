// Gerado de `pet/sprite/PetSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { Event } from "@ddt/flash/events/Event";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ModuleLoader } from "../../com/pickgliss/loader/ModuleLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ActionMovie } from "../../road/game/resource/ActionMovie";
import type { PetSpriteModel } from "./PetSpriteModel";
import type { PetSpriteController } from "./PetSpriteController";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class PetSprite extends Sprite {
  declare _petMovie: ActionMovie;
  declare _petModel: PetSpriteModel;
  declare _petController: PetSpriteController;
  declare _msgTxt: FilterFrameText;
  declare _msgBg: MovieClip;
  declare _loader: BaseLoader;
  declare _petSpriteLand: MovieClip;
  declare _petHeight: number;
  declare _petWidth: number;
  declare _petY: number;
  declare _petX: number;

  static readonly APPEAR: string = "bornB";
  static readonly DISAPPEAR: string = "outC";
  static readonly HUNGER: string = "hunger";

  constructor(param1: PetSpriteModel, param2: PetSpriteController) {
    super();
    $init(this);
    this._petModel = param1;
    this._petController = param2;
    this.initView();
    this.initLand();
  }

  initView(): void {
    this._msgBg = $as(ComponentFactory.Instance.creatCustomObject("petSprite.ChatBall"), MovieClip);
    (this._msgBg["bg"]["rtTopPoint"] as DisplayObject).alpha = 0;
    this._msgBg.visible = false;
    this._msgTxt = ComponentFactory.Instance.creatComponentByStylename("petSprite.MessageTxt");
    this._msgTxt.visible = false;
    this.addChild(this._msgBg);
    this.addChild(this._msgTxt);
    this.mouseEnabled = false;
    this.mouseChildren = false;
  }

  playAnimation(param1: string, param2: Function = null): void {
    if (this._petMovie) {
      this._petMovie.doAction(param1, param2);
    }
    else if (param2 != null) {
      param2();
    }
  }

  petMove(): void {
    if (this._petMovie) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "petToMove"));
      this.addEventListener(Event.ENTER_FRAME, $m(this, "petToMove"));
    }
  }

  petNotMove(): void {
    if (this._petMovie) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "petToMove"));
    }
  }

  petToMove(param1: Event): void {
    if (!this._petMovie) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "petToMove"));
      return;
    }
    if (this._petMovie.scaleX == 1) {
      --this._petMovie.x;
      --this._msgBg.x;
      --this._msgTxt.x;
      if (this._petMovie.x <= -25) {
        this._petMovie.scaleX = -1;
      }
    }
    else if (this._petMovie.scaleX == -1) {
      ++this._petMovie.x;
      ++this._msgBg.x;
      ++this._msgTxt.x;
      if (this._petMovie.x >= 100) {
        this._petMovie.scaleX = 1;
      }
    }
  }

  say(param1: string): void {
    this._msgTxt.text = param1;
    this._msgTxt.visible = true;
    this._msgBg.visible = true;
    this.updateSize();
  }

  updateSize(): void {
    if (this._msgTxt.textWidth > this._msgBg.width) {
      this._msgBg.width = this._msgTxt.textWidth;
    }
    if (this._msgTxt.textHeight > this._msgBg.height) {
      this._msgBg.height = this._msgTxt.textHeight;
    }
    if (!this._petMovie) {
      return;
    }
    if (this._petModel.currentPet.actionMovieName == "pet.asset.game.pet030") {
      this._msgBg.y = this._petMovie.y - this._petHeight + 60;
    }
    else if (this._petModel.currentPet.actionMovieName == "pet.asset.game.pet029") {
      this._msgBg.y = this._petMovie.y - this._petHeight - 20;
    }
    else {
      this._msgBg.y = this._petHeight > 100 ? Number(Number(this._petMovie.y - this._petHeight + 40)) : Number(Number(this._petMovie.y - this._petHeight - 10));
    }
    this._msgBg.x = this._petMovie.x + 20;
    this._msgTxt.y = this._msgBg.y - 80;
    this._msgTxt.x = this._msgBg.x - 65;
  }

  hideMessageText(): void {
    this._msgTxt.visible = false;
    this._msgBg.visible = false;
  }

  updatePet(): void {
    this.initLand();
    this.initMovie();
  }

  initLand(): void {
    if (!this._petModel.petSwitcher) {
      return;
    }
    if (!this._petSpriteLand) {
      this._petSpriteLand = ComponentFactory.Instance.creat("asset.chat.petSprite.land");
    }
    PositionUtils.setPos(this._petSpriteLand, "chat.petSprite.landPos");
  }

  initMovie(): void {
    var _loc1_: any = null;
    if (this._petMovie) {
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "petToMove"));
      this.removeChild(this._petMovie);
      this._petMovie = null;
    }
    if (!this._petModel.currentPet) {
      return;
    }
    if (this._petModel.currentPet.assetReady) {
      _loc1_ = $as(ModuleLoader.getDefinition(this._petModel.currentPet.actionMovieName), "Class");
      this._petMovie = new _loc1_();
      PositionUtils.setPos(this._petMovie, "petSprite.PetMoviePos");
      this.addChild(this._petMovie);
      this._petHeight = int(this._petMovie.height);
      this._petWidth = int(this._petMovie.width);
    }
    else {
      this._loader = LoaderManager.Instance.creatLoader(PathManager.solvePetGameAssetUrl(this._petModel.currentPet.GameAssetUrl), BaseLoader.MODULE_LOADER);
      this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
      LoaderManager.Instance.startLoad(this._loader);
    }
  }

  __onComplete(param1: LoaderEvent): void {
    if (this._petMovie) {
      ObjectUtils.disposeObject(this._petMovie);
      this._petMovie = null;
    }
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    var _loc2_: any = $as(ModuleLoader.getDefinition(this._petModel.currentPet.actionMovieName), "Class");
    this._petMovie = new _loc2_();
    PositionUtils.setPos(this._petMovie, "petSprite.PetMoviePos");
    this.addChild(this._petMovie);
    this._petHeight = int(this._petMovie.height);
    this._petWidth = int(this._petMovie.width);
  }

  get petSpriteLand(): MovieClip {
    return this._petSpriteLand;
  }

  set petSpriteLand(param1: MovieClip) {
    this._petSpriteLand = param1;
  }

}
$class(PetSprite, "pet.sprite.PetSprite", {
  fields(this: PetSprite) {
    this._petMovie ??= null;
    this._petModel ??= null;
    this._petController ??= null;
    this._msgTxt ??= null;
    this._msgBg ??= null;
    this._loader ??= null;
    this._petSpriteLand ??= null;
    this._petHeight = 0;
    this._petWidth = 0;
    this._petY = 0;
    this._petX = 0;
  },
  describe: "a:petSpriteLand:flash.display::MovieClip:readwrite",
});
