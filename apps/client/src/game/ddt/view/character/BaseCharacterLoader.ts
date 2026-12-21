// Gerado de `ddt/view/character/BaseCharacterLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { ICharacterLoader } from "./ICharacterLoader";
import { ILayer } from "./ILayer";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ItemManager } from "../../manager/ItemManager";
import { BaseLayer } from "./BaseLayer";
import { EquipType } from "../../data/EquipType";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import { MenoryUtil } from "../../utils/MenoryUtil";
import type { ILayerFactory } from "./ILayerFactory";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class BaseCharacterLoader {
  declare _layers: ILayer[];
  declare _layerFactory: ILayerFactory;
  declare _info: PlayerInfo;
  declare _recordStyle: any[];
  declare _recordColor: any[];
  declare _content: BitmapData;
  declare _callBack: Function;
  declare _completeCount: number;
  declare _wing: MovieClip;

  constructor(param1: PlayerInfo) {
    $init(this);
    this._info = param1;
  }

  initLayers(): void {
    var _loc1_: ILayer = null;
    if (this._layers != null) {
      for (_loc1_ of $each(this._layers)) {
        _loc1_.dispose();
      }
      this._layers = null;
    }
    this._layers = [];
    this._recordStyle = this._info.Style.split(",");
    this._recordColor = this._info.Colors.split(",");
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[7].split("|")[0])), this._info.Sex, this._recordColor[7], BaseLayer.SHOW));
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[1].split("|")[0])), this._info.Sex, this._recordColor[1], BaseLayer.SHOW));
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[0].split("|")[0])), this._info.Sex, this._recordColor[0], BaseLayer.SHOW));
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[3].split("|")[0])), this._info.Sex, this._recordColor[3], BaseLayer.SHOW));
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[4].split("|")[0])), this._info.Sex, this._recordColor[4], BaseLayer.SHOW));
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[2].split("|")[0])), this._info.Sex, this._recordColor[2], BaseLayer.SHOW, false, this._info.getHairType()));
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._info.Sex, this._recordColor[5], BaseLayer.SHOW));
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[6].split("|")[0])), this._info.Sex, this._recordColor[6], BaseLayer.SHOW));
    this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[8].split("|")[0])), this._info.Sex, this._recordColor[8], BaseLayer.SHOW));
  }

  getIndexByTemplateId(param1: string): number {
    var _loc2_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(int(param1));
    if (_loc2_ == null) {
      return -1;
    }
    switch (_loc2_.CategoryID.toString()) {
      case "1":
      case "10":
      case "11":
      case "12":
        return 2;
      case "13":
        return 0;
      case "15":
        return 8;
      case "16":
        return 9;
      case "17":
        return -1;
      case "2":
        return 1;
      case "3":
        return 5;
      case "4":
        return 3;
      case "5":
        return 4;
      case "6":
        return 6;
      case "7":
      case "27":
        return 7;
      default:
        return -1;
    }
  }

  load(param1: Function = null): void {
    var _loc4_: ILayer = null;
    this._callBack = param1;
    if (this._layerFactory == null || this._info == null || this._info.Style == null) {
      this.loadComplete();
      return;
    }
    this.initLayers();
    var _loc2_: number = this._layers.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = this._layers[_loc3_];
      _loc4_.load($m(this, "__layerComplete"));
      _loc3_++;
    }
  }

  getUnCompleteLog(): string {
    var _loc4_: ILayer = null;
    var _loc1_: string = "";
    if (this._layers == null) {
      return "_layers == null\n";
    }
    var _loc2_: number = this._layers.length;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = this._layers[_loc3_];
      if (!this._layers[_loc3_].isComplete) {
        _loc1_ += "unLoaded templete: " + this._layers[_loc3_].info.TemplateID.toString() + "\n";
      }
      _loc3_++;
    }
    return _loc1_;
  }

  __layerComplete(param1: ILayer): void {
    var _loc2_: boolean = true;
    var _loc3_: number = 0;
    while (_loc3_ < this._layers.length) {
      if (!this._layers[_loc3_].isComplete) {
        _loc2_ = false;
      }
      _loc3_++;
    }
    if (_loc2_) {
      this.drawCharacter();
      this.loadComplete();
    }
  }

  loadComplete(): void {
    if (this._callBack != null) {
      this._callBack(this);
    }
  }

  drawCharacter(): void {
    var _loc1_: number = this._layers[1].width;
    var _loc2_: number = this._layers[1].height;
    if (_loc1_ == 0 || _loc2_ == 0) {
      return;
    }
    if (this._content) {
      this._content.dispose();
    }
    this._content = new BitmapData(_loc1_, _loc2_, true, 0);
    for (var _loc3_: number = this._layers.length - 1; _loc3_ >= 0; _loc3_--) {
      if (this._info.getShowSuits()) {
        if (this._layers[_loc3_].info.CategoryID != EquipType.SUITS && this._layers[_loc3_].info.CategoryID != EquipType.WING && this._layers[_loc3_].info.CategoryID != EquipType.ARM) {
          continue;
        }
      }
      else if (this._layers[_loc3_].info.CategoryID == EquipType.SUITS) {
        continue;
      }
      if (this._layers[_loc3_].info.CategoryID == EquipType.WING) {
        this._wing = $as(this._layers[_loc3_].getContent(), MovieClip);
      }
      else {
        this._content.draw(($as(this._layers[_loc3_], ILayer)).getContent(), null, null, BlendMode.NORMAL);
      }
    }
    MenoryUtil.clearMenory();
  }

  getContent(): any[] {
    return [this._content, this._wing];
  }

  setFactory(param1: ILayerFactory): void {
    this._layerFactory = param1;
  }

  update(): void {
    var _loc1_: any[] = null;
    var _loc2_: any[] = null;
    var _loc3_: boolean = false;
    var _loc4_: boolean = false;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: ItemTemplateInfo = null;
    var _loc8_: ILayer = null;
    var _loc9_: ItemTemplateInfo = null;
    var _loc10_: ILayer = null;
    var _loc11_: number = 0;
    if (this._info.Style && this._layers) {
      _loc1_ = this._info.Style.split(",");
      _loc2_ = this._info.Colors.split(",");
      _loc3_ = false;
      _loc4_ = false;
      _loc5_ = 0;
      while (_loc5_ < _loc1_.length) {
        if (this._recordStyle == null) {
          break;
        }
        if (_loc5_ >= this._recordStyle.length) {
          break;
        }
        _loc6_ = this.getIndexByTemplateId(_loc1_[_loc5_].split("|")[0]);
        if (!(_loc6_ == -1 || _loc6_ == 9)) {
          if (this._recordStyle.indexOf(_loc1_[_loc5_]) == -1) {
            if (!_loc3_) {
              _loc3_ = _loc1_[_loc5_].charAt(0) == EquipType.HEAD;
            }
            if (!_loc4_) {
              _loc4_ = _loc1_[_loc5_].charAt(0) == EquipType.HAIR;
            }
            _loc7_ = ItemManager.Instance.getTemplateById(int(_loc1_[_loc5_].split("|")[0]));
            _loc8_ = this.getCharacterLoader(_loc7_, _loc2_[_loc5_], _loc1_[_loc5_].split("|")[1]);
            if (this._layers[_loc6_]) {
              this._layers[_loc6_].dispose();
            }
            this._layers[_loc6_] = _loc8_;
            _loc8_.load($m(this, "__layerComplete"));
          }
          else if (_loc2_[_loc5_] != null) {
            if (this._recordColor[_loc5_] != _loc2_[_loc5_]) {
              this._layers[_loc6_].setColor(_loc2_[_loc5_]);
            }
          }
        }
        _loc5_++;
      }
      if (_loc3_ && !_loc4_) {
        _loc9_ = ItemManager.Instance.getTemplateById(this._info.getPartStyle(EquipType.HAIR));
        _loc10_ = this.getCharacterLoader(_loc9_, this._info.getPartColor(EquipType.HAIR));
        _loc11_ = this.getIndexByTemplateId(String(_loc9_.TemplateID));
        if (this._layers[_loc11_]) {
          this._layers[_loc11_].dispose();
        }
        this._layers[_loc11_] = _loc10_;
        _loc10_.load($m(this, "__layerComplete"));
      }
      this.__layerComplete(null);
      this._recordStyle = _loc1_;
      this._recordColor = _loc2_;
    }
  }

  getCharacterLoader(param1: ItemTemplateInfo, param2: string = "", param3: string = null): ILayer {
    if (param1.CategoryID == EquipType.HAIR) {
      return this._layerFactory.createLayer(param1, this._info.Sex, param2, BaseLayer.SHOW, false, this._info.getHairType(), param3);
    }
    return this._layerFactory.createLayer(param1, this._info.Sex, param2, BaseLayer.SHOW, false, 1, param3);
  }

  dispose(): void {
    this._content = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._layers.length) {
      this._layers[_loc1_].dispose();
      _loc1_++;
    }
    this._wing = null;
    this._layers = null;
    this._layerFactory = null;
    this._info = null;
    this._callBack = null;
  }

}
$class(BaseCharacterLoader, "ddt.view.character.BaseCharacterLoader", {
  implements: [ICharacterLoader],
  fields(this: BaseCharacterLoader) {
    this._layers ??= null;
    this._layerFactory ??= null;
    this._info ??= null;
    this._recordStyle ??= null;
    this._recordColor ??= null;
    this._content ??= null;
    this._callBack ??= null;
    this._completeCount ??= 0;
    this._wing ??= null;
    this._wing = new MovieClip();
  },
});
