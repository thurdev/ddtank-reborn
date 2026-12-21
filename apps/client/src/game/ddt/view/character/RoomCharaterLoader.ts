// Gerado de `ddt/view/character/RoomCharaterLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, int } from "@ddt/flash/as3";
import { BaseCharacterLoader } from "./BaseCharacterLoader";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ItemManager } from "../../manager/ItemManager";
import { BaseLayer } from "./BaseLayer";
import { Shape } from "@ddt/flash/display/Shape";
import { ShowCharacter } from "./ShowCharacter";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ILayer } from "./ILayer";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";

export class RoomCharaterLoader extends BaseCharacterLoader {
  declare _suit: BitmapData;
  declare _faceUpBmd: BitmapData;
  declare _faceBmd: BitmapData;
  declare showWeapon: boolean;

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
      case "27":
      case "7":
        return 7;
      default:
        return -1;
    }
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

  drawCharacter(): void {
    var _loc3_: Shape = null;
    var _loc4_: BitmapData = null;
    var _loc1_: number = ShowCharacter.BIG_WIDTH;
    var _loc2_: number = ShowCharacter.BIG_HEIGHT;
    if (_loc1_ == 0 || _loc2_ == 0) {
      return;
    }
    if (this._suit) {
      this._suit.dispose();
    }
    this._suit = new BitmapData(_loc1_ * 4, _loc2_, true, 0);
    if (this._faceUpBmd) {
      this._faceUpBmd.dispose();
    }
    this._faceUpBmd = new BitmapData(_loc1_, _loc2_, true, 0);
    if (this._faceBmd) {
      this._faceBmd.dispose();
    }
    this._faceBmd = new BitmapData(_loc1_ * 4, _loc2_, true, 0);
    if (this._info.getShowSuits()) {
      this._suit.draw(this._layers[0].getContent(), null, null, BlendMode.NORMAL);
      if (this._info.WeaponID != 0 && this._info.WeaponID != -1 && this.showWeapon) {
        _loc3_ = new Shape();
        _loc4_ = new BitmapData(_loc1_, _loc2_, true, 0);
        _loc4_.draw(this._layers[7].getContent());
        _loc3_.graphics.beginBitmapFill(_loc4_, null, true, true);
        _loc3_.graphics.drawRect(0, 0, _loc1_ * 4, _loc2_);
        _loc3_.graphics.endFill();
        this._suit.draw(_loc3_, null, null, BlendMode.NORMAL);
        _loc4_.dispose();
      }
    }
    else {
      this._faceUpBmd.draw(this._layers[5].getContent(), null, null, BlendMode.NORMAL);
      this._faceUpBmd.draw(this._layers[4].getContent(), null, null, BlendMode.NORMAL);
      this._faceUpBmd.draw(this._layers[3].getContent(), null, null, BlendMode.NORMAL);
      this._faceUpBmd.draw(this._layers[2].getContent(), null, null, BlendMode.NORMAL);
      this._faceUpBmd.draw(this._layers[1].getContent(), null, null, BlendMode.NORMAL);
      this._faceBmd.draw(this._layers[6].getContent(), null, null, BlendMode.NORMAL);
      if (this._info.WeaponID != 0 && this._info.WeaponID != -1 && this.showWeapon) {
        this._faceUpBmd.draw(this._layers[7].getContent(), null, null, BlendMode.NORMAL);
      }
    }
    this._wing = $as(this._layers[8].getContent(), MovieClip);
  }

  getContent(): any[] {
    return [this._suit, this._faceUpBmd, this._faceBmd, this._wing];
  }

}
$class(RoomCharaterLoader, "ddt.view.character.RoomCharaterLoader", {
  fields(this: RoomCharaterLoader) {
    this._suit ??= null;
    this._faceUpBmd ??= null;
    this._faceBmd ??= null;
    this.showWeapon ??= false;
  },
  describe: "v:showWeapon:Boolean",
});
