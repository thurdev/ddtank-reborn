// Gerado de `petsBag/view/item/PetBigItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, Class, uint } from "@ddt/flash/as3";
import { Component } from "../../../com/pickgliss/ui/core/Component";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { ActionMovieEvent } from "../../../road/game/resource/ActionMovieEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ModuleLoader } from "../../../com/pickgliss/loader/ModuleLoader";
import { Helpers } from "../../../ddt/utils/Helpers";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { getTimer } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ActionMovie } from "../../../road/game/resource/ActionMovie";
import type { PetInfo } from "../../../pet/date/PetInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PetBigItem extends Component {
  declare _petMovie: ActionMovie;
  declare _info: PetInfo;
  declare ACTIONS: any[];
  declare _fightImg: Bitmap;
  declare _loader: BaseLoader;
  declare _lastTime: number;

  constructor() {
    super();
  }

  initTips(): void {
    this.tipStyle = "petsBag.view.item.PetGrowUpTip";
    this.tipDirctions = "5,2,7,1,6,4";
  }

  set info(param1: PetInfo) {
    var _loc2_: boolean = false;
    var _loc3_: any = null;
    if (param1 == this._info) {
      return;
    }
    _loc2_ = false;
    if (this._info && param1) {
      _loc2_ = this._info.ID == param1.ID && this._info.GameAssetUrl == param1.GameAssetUrl;
    }
    if (!_loc2_ && this._loader && this._loader.isLoading) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    }
    this._info = param1;
    this.tipData = param1;
    if ((!this._info || !_loc2_) && this._petMovie) {
      this._petMovie.removeEventListener(ActionMovieEvent.ACTION_END, $m(this, "doNextAction"));
      this._petMovie.dispose();
      this._petMovie = null;
    }
    if (this._info) {
      if (this._info.IsEquip) {
        if (!this._fightImg) {
          this._fightImg = ComponentFactory.Instance.creatBitmap("assets.petsBag.fight3");
          this.addChild(this._fightImg);
        }
        this._fightImg.visible = true;
      }
      else if (this._fightImg) {
        this._fightImg.visible = false;
      }
      if (_loc2_) {
        return;
      }
      if (ModuleLoader.hasDefinition("pet.asset.game." + param1.GameAssetUrl)) {
        _loc3_ = $as(ModuleLoader.getDefinition("pet.asset.game." + param1.GameAssetUrl), "Class");
        this._petMovie = new _loc3_();
        this._petMovie.mute();
        this._petMovie.doAction(Helpers.randomPick(this.ACTIONS));
        this._petMovie.addEventListener(ActionMovieEvent.ACTION_END, $m(this, "doNextAction"));
        this.addChild(this._petMovie);
      }
      else {
        this._loader = LoaderManager.Instance.creatLoader(PathManager.solvePetGameAssetUrl(param1.GameAssetUrl), BaseLoader.MODULE_LOADER);
        this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
        LoaderManager.Instance.startLoad(this._loader);
      }
    }
    else if (this._fightImg) {
      this._fightImg.visible = false;
    }
  }

  __onComplete(param1: LoaderEvent): void {
    var _loc2_: any = null;
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    if (this._info && ModuleLoader.hasDefinition("pet.asset.game." + this._info.GameAssetUrl)) {
      _loc2_ = $as(ModuleLoader.getDefinition("pet.asset.game." + this._info.GameAssetUrl), "Class");
      this._petMovie = new _loc2_();
      this._petMovie.mute();
      this._petMovie.doAction(Helpers.randomPick(this.ACTIONS));
      this._petMovie.addEventListener(ActionMovieEvent.ACTION_END, $m(this, "doNextAction"));
      this.addChild(this._petMovie);
    }
  }

  doNextAction(param1: ActionMovieEvent): void {
    if (this._petMovie) {
      if (getTimer() - this._lastTime > 40) {
        this._petMovie.doAction(Helpers.randomPick(this.ACTIONS));
      }
      this._lastTime = uint(getTimer());
    }
  }

  dispose(): void {
    super.dispose();
    if (this._petMovie) {
      this._petMovie.removeEventListener(ActionMovieEvent.ACTION_END, $m(this, "doNextAction"));
    }
    ObjectUtils.disposeObject(this._petMovie);
    this._petMovie = null;
    this._info = null;
    if (this._fightImg) {
      ObjectUtils.disposeObject(this._fightImg);
      this._fightImg = null;
    }
    if (this._loader) {
      this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onComplete"));
    }
    this._loader = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get fightImg(): Bitmap {
    return this._fightImg;
  }

}
$class(PetBigItem, "petsBag.view.item.PetBigItem", {
  implements: [Disposeable],
  fields(this: PetBigItem) {
    this._petMovie ??= null;
    this._info ??= null;
    this.ACTIONS ??= null;
    this._fightImg ??= null;
    this._loader ??= null;
    this._lastTime = 0;
    this.ACTIONS = ["standA", "walkA", "walkB", "hunger"];
  },
  describe: "a:info:pet.date::PetInfo:writeonly;a:fightImg:flash.display::Bitmap:readonly",
});
