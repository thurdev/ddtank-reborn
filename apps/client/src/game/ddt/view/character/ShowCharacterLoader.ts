// Gerado de `ddt/view/character/ShowCharacterLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, int } from "@ddt/flash/as3";
import { BaseCharacterLoader } from "./BaseCharacterLoader";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ItemManager } from "../../manager/ItemManager";
import { BaseLayer } from "./BaseLayer";
import { EquipType } from "../../data/EquipType";
import { ShowCharacter } from "./ShowCharacter";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ILayer } from "./ILayer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShowCharacterLoader extends BaseCharacterLoader {
  declare _contentWithoutWeapon: BitmapData;
  declare _needMultiFrames: boolean;

  constructor(param1: PlayerInfo) {
    super(param1);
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
    this.loadPart(7);
    this.loadPart(1);
    this.loadPart(0);
    this.loadPart(3);
    this.loadPart(4);
    this.loadPart(2);
    this.loadPart(5);
    this.laodArm();
    this.loadPart(8);
  }

  loadPart(param1: number): void {
    param1 |= 0;
    if (this._recordStyle[param1].split("|")[0] > 0) {
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[param1].split("|")[0])), this._info.Sex, this._recordColor[param1], BaseLayer.SHOW, param1 == 2, this._info.getHairType()));
    }
  }

  laodArm(): void {
    if (this._recordStyle[6].split("|")[0] > 0) {
      this._layers.push(this._layerFactory.createLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[6].split("|")[0])), this._info.Sex, this._recordColor[6], BaseLayer.SHOW, false, this._info.getHairType(), this._recordStyle[6].split("|")[1]));
    }
  }

  getIndexByTemplateId(param1: string): number {
    var _loc2_: number = super.getIndexByTemplateId(param1);
    if (_loc2_ == -1) {
      if (int(param1.charAt(0)) == EquipType.ARM) {
        return 7;
      }
      return -1;
    }
    return _loc2_;
  }

  set needMultiFrames(param1: boolean) {
    this._needMultiFrames = param1;
  }

  drawCharacter(): void {
    var _loc3_: DisplayObject = null;
    var _loc6_: ILayer = null;
    var _loc1_: number = ShowCharacter.BIG_WIDTH;
    var _loc2_: number = ShowCharacter.BIG_HEIGHT;
    if (this._needMultiFrames) {
      _loc1_ *= 2;
    }
    if (this._content) {
      this._content.dispose();
    }
    if (this._contentWithoutWeapon) {
      this._contentWithoutWeapon.dispose();
    }
    this._content = new BitmapData(_loc1_, _loc2_, true, 0);
    this._contentWithoutWeapon = new BitmapData(_loc1_, _loc2_, true, 0);
    var _loc4_: Matrix = new Matrix();
    _loc4_.identity();
    _loc4_.translate(_loc1_ / 2, 0);
    for (var _loc5_: number = this._layers.length - 1; _loc5_ >= 0; _loc5_--) {
      if (this._info.getShowSuits()) {
        if (_loc5_ != 0 && _loc5_ != 8 && _loc5_ != 7) {
          continue;
        }
      }
      else if (_loc5_ == 0) {
        continue;
      }
      _loc6_ = this._layers[_loc5_];
      if (_loc6_.info.CategoryID != EquipType.ARM && _loc6_.info.CategoryID != EquipType.TEMPWEAPON) {
        if (_loc6_.info.CategoryID == EquipType.WING) {
          this._wing = $as(_loc6_.getContent(), MovieClip);
        }
        else if (_loc6_.info.CategoryID != EquipType.FACE && _loc6_.info.CategoryID != EquipType.SUITS) {
          this._contentWithoutWeapon.draw(_loc6_.getContent(), null, null, BlendMode.NORMAL);
          if (this._needMultiFrames) {
            this._contentWithoutWeapon.draw(_loc6_.getContent(), _loc4_, null, BlendMode.NORMAL);
          }
        }
        else {
          this._contentWithoutWeapon.draw(_loc6_.getContent(), null, null, BlendMode.NORMAL);
        }
      }
      else if (this._info.WeaponID != 0 && this._info.WeaponID != -1) {
        _loc3_ = _loc6_.getContent();
      }
    }
    this._content.draw(this._contentWithoutWeapon);
    if (_loc3_ != null) {
      this._content.draw(_loc3_);
    }
  }

  dispose(): void {
    super.dispose();
    this._content = null;
    this._contentWithoutWeapon = null;
  }

  destory(): void {
    this._content.dispose();
    this._contentWithoutWeapon.dispose();
    this.dispose();
  }

  getContent(): any[] {
    return [this._content, this._contentWithoutWeapon, this._wing];
  }

}
$class(ShowCharacterLoader, "ddt.view.character.ShowCharacterLoader", {
  fields(this: ShowCharacterLoader) {
    this._contentWithoutWeapon ??= null;
    this._needMultiFrames = false;
  },
  describe: "a:needMultiFrames:Boolean:writeonly",
});
