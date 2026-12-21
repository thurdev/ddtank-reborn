// Gerado de `ddt/view/character/GameCharacterLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, int } from "@ddt/flash/as3";
import { BaseCharacterLoader } from "./BaseCharacterLoader";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ILayer } from "./ILayer";
import { ItemManager } from "../../manager/ItemManager";
import { BaseLayer } from "./BaseLayer";
import { LayerFactory } from "./LayerFactory";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { EquipType } from "../../data/EquipType";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class GameCharacterLoader extends BaseCharacterLoader {
  declare _sp: BitmapData[];
  declare _faceup: BitmapData;
  declare _face: BitmapData;
  declare _lackHpFace: BitmapData[];
  declare _faceDown: BitmapData;
  declare _normalSuit: BitmapData;
  declare _lackHpSuit: BitmapData;
  declare specialType: number;
  declare stateType: number;

  static MALE_STATES: any[] = [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [7, 7], [8, 8], [11, 9]];
  static FEMALE_STATES: any[] = [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [7, 6], [9, 8], [11, 9]];

  constructor(param1: PlayerInfo) {
    super(param1);
  }

  get STATES_ENUM(): any[] {
    if (this._info.Sex) {
      return GameCharacterLoader.MALE_STATES;
    }
    return GameCharacterLoader.FEMALE_STATES;
  }

  initLayers(): void {
    var _loc1_: ILayer = null;
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    if (this._layers != null) {
      for (_loc1_ of $each(this._layers)) {
        _loc1_.dispose();
      }
      this._layers = null;
    }
    this._layers = [];
    this._recordStyle = this._info.Style.split(",");
    this._recordColor = this._info.Colors.split(",");
    if (this._info.getShowSuits()) {
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[7].split("|")[0])), this._info.Sex, this._recordColor[7], BaseLayer.GAME));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[7].split("|")[0])), this._info.Sex, this._recordColor[7], BaseLayer.GAME, false, 1, null, "1"));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[6].split("|")[0])), this._info.Sex, this._recordColor[6], BaseLayer.GAME, true, 1, this._recordStyle[6].split("|")[1]));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[8].split("|")[0])), this._info.Sex, this._recordColor[8], BaseLayer.GAME));
    }
    else {
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[1].split("|")[0])), this._info.Sex, this._recordColor[1], BaseLayer.GAME));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[0].split("|")[0])), this._info.Sex, this._recordColor[0], BaseLayer.GAME));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[3].split("|")[0])), this._info.Sex, this._recordColor[3], BaseLayer.GAME));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[4].split("|")[0])), this._info.Sex, this._recordColor[4], BaseLayer.GAME));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[2].split("|")[0])), this._info.Sex, this._recordColor[2], BaseLayer.GAME, false, this._info.getHairType()));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._info.Sex, this._recordColor[5], BaseLayer.GAME));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[6].split("|")[0])), this._info.Sex, this._recordColor[6], BaseLayer.GAME, true, 1, this._recordStyle[6].split("|")[1]));
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[8].split("|")[0])), this._info.Sex, this._recordColor[8], BaseLayer.GAME));
      _loc2_ = this.STATES_ENUM;
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length) {
        this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._info.Sex, this._recordColor[5], LayerFactory.STATE, false, 1, null, String(_loc2_[_loc3_][0])));
        this._layers.push(this._layerFactory.createLayer(null, this._info.Sex, "", LayerFactory.SPECIAL_EFFECT, false, 1, null, String(_loc2_[_loc3_][1])));
        _loc3_++;
      }
    }
  }

  getIndexByTemplateId(param1: string): number {
    switch (param1.charAt(0)) {
      case "1":
        if (param1.charAt(1) == String(3)) {
          return 0;
        }
        if (param1.charAt(1) == String(5)) {
          return 8;
        }
        return 1;
        break;
      case "2":
        return 0;
      case "3":
        return 4;
      case "4":
        return 3;
      case "5":
        return 4;
      case "6":
        return 5;
      case "7":
        return 7;
      default:
        return -1;
    }
  }

  drawCharacter(): void {
    if (this._info.getShowSuits()) {
      this.drawSuits();
    }
    else {
      this.drawNormal();
    }
  }

  drawSuits(): void {
    var _loc1_: number = this._layers[1].width;
    var _loc2_: number = this._layers[1].height;
    if (_loc1_ == 0 || _loc2_ == 0) {
      return;
    }
    if (this._normalSuit) {
      this._normalSuit.dispose();
    }
    this._normalSuit = new BitmapData(_loc1_, _loc2_, true, 0);
    if (this._lackHpSuit) {
      this._lackHpSuit.dispose();
    }
    this._lackHpSuit = new BitmapData(_loc1_, _loc2_, true, 0);
    this._normalSuit.draw(($as(this._layers[2], ILayer)).getContent(), null, null, BlendMode.NORMAL);
    this._lackHpSuit.draw(($as(this._layers[2], ILayer)).getContent(), null, null, BlendMode.NORMAL);
    this._normalSuit.draw(($as(this._layers[0], ILayer)).getContent(), null, null, BlendMode.NORMAL);
    this._lackHpSuit.draw(($as(this._layers[1], ILayer)).getContent(), null, null, BlendMode.NORMAL);
    this._wing = $as(this._layers[3].getContent(), MovieClip);
  }

  drawNormal(): void {
    var _loc7_: BitmapData = null;
    var _loc8_: BitmapData = null;
    var _loc9_: BitmapData = null;
    var _loc10_: BitmapData = null;
    var _loc1_: number = this._layers[1].width;
    var _loc2_: number = this._layers[1].height;
    if (_loc1_ == 0 || _loc2_ == 0) {
      return;
    }
    if (this._face) {
      this._face.dispose();
    }
    this._face = new BitmapData(_loc1_, _loc2_, true, 0);
    if (this._faceup) {
      this._faceup.dispose();
    }
    this._faceup = new BitmapData(_loc1_, _loc2_, true, 0);
    if (this._sp) {
      for (_loc7_ of $each(this._sp)) {
        _loc7_.dispose();
      }
    }
    this._sp = [];
    if (this._lackHpFace) {
      for (_loc8_ of $each(this._lackHpFace)) {
        _loc8_.dispose();
      }
    }
    this._lackHpFace = [];
    if (this._faceDown) {
      this._faceDown.dispose();
    }
    this._faceDown = new BitmapData(_loc1_, _loc2_, true, 0);
    var _loc3_: number = 7;
    while (_loc3_ >= 0) {
      if (this._layers[_loc3_].info.CategoryID == EquipType.WING) {
        this._wing = $as(this._layers[_loc3_].getContent(), MovieClip);
      }
      else if (_loc3_ == 5) {
        this._face.draw(($as(this._layers[_loc3_], ILayer)).getContent(), null, null, BlendMode.NORMAL);
      }
      else if (_loc3_ == 6) {
        this._faceDown.draw(($as(this._layers[_loc3_], ILayer)).getContent(), null, null, BlendMode.NORMAL);
      }
      else if (_loc3_ < 5) {
        this._faceup.draw(($as(this._layers[_loc3_], ILayer)).getContent(), null, null, BlendMode.NORMAL);
      }
      _loc3_--;
    }
    var _loc4_: number = this._layers[8].width;
    var _loc5_: number = this._layers[8].height;
    var _loc6_: number = 8;
    while (_loc6_ < this._layers.length) {
      _loc9_ = new BitmapData(_loc4_, _loc5_, true, 0);
      _loc10_ = new BitmapData(_loc4_, _loc5_, true, 0);
      _loc9_.draw(($as(this._layers[_loc6_], ILayer)).getContent(), null, null, BlendMode.NORMAL);
      _loc10_.draw(($as(this._layers[_loc6_ + 1], ILayer)).getContent(), null, null, BlendMode.NORMAL);
      this._lackHpFace.push(_loc9_);
      this._sp.push(_loc10_);
      _loc6_ += 2;
    }
  }

  getContent(): any[] {
    return [this._wing, this._sp, this._faceup, this._face, this._lackHpFace, this._faceDown, this._normalSuit, this._lackHpSuit];
  }

  getCharacterLoader(param1: ItemTemplateInfo, param2: string = "", param3: string = null): ILayer {
    if (param1.CategoryID == EquipType.HAIR) {
      return this._layerFactory.createLayer(param1, this._info.Sex, param2, BaseLayer.GAME, false, this._info.getHairType(), param3);
    }
    return this._layerFactory.createLayer(param1, this._info.Sex, param2, BaseLayer.GAME, false, 1, param3);
  }

  dispose(): void {
    this._sp = null;
    this._faceup = null;
    this._face = null;
    this._lackHpFace = null;
    this._faceDown = null;
    this._normalSuit = null;
    this._lackHpSuit = null;
    super.dispose();
  }

}
$class(GameCharacterLoader, "ddt.view.character.GameCharacterLoader", {
  fields(this: GameCharacterLoader) {
    this._sp ??= null;
    this._faceup ??= null;
    this._face ??= null;
    this._lackHpFace ??= null;
    this._faceDown ??= null;
    this._normalSuit ??= null;
    this._lackHpSuit ??= null;
    this.specialType = -1;
    this.stateType = -1;
  },
  describe: "v:specialType:int;v:stateType:int;a:STATES_ENUM:Array:readonly",
});
