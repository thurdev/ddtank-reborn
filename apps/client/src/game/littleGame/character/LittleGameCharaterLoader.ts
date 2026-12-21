// Gerado de `littleGame/character/LittleGameCharaterLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { LittleGameCharacterLayer } from "./LittleGameCharacterLayer";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { EquipType } from "../../ddt/data/EquipType";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { ILayer } from "../../ddt/view/character/ILayer";

export class LittleGameCharaterLoader {
  declare _playerInfo: PlayerInfo;
  declare _loaders: LittleGameCharacterLayer[];
  declare _recordStyle: any[];
  declare _recordColor: any[];
  declare _head: BitmapData;
  declare _body: BitmapData;
  declare hasClothColor: boolean;
  declare hasFaceColor: boolean;
  declare _callBack: Function;

  static readonly HAIR_LAYER: number = 2;
  static readonly EAR_LAYER: number = 3;
  static boyCloth: BitmapData = null;
  static girlCloth: BitmapData = null;
  static effect: BitmapData = null;
  static specialHeads: BitmapData[] = null;

  constructor(info: PlayerInfo, littleGameId: number = 1) {
    littleGameId |= 0;
    $init(this);
    this._playerInfo = info;
    this._loaders = [];
    this._recordStyle = this._playerInfo.Style.split(",");
    this._recordColor = this._playerInfo.Colors.split(",");
    this.hasFaceColor = Boolean(this._recordColor[5]);
    this.hasClothColor = Boolean(this._recordColor[4]);
    this._loaders.push(new LittleGameCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[4].split("|")[0])), this._recordColor[4], this._playerInfo.Sex, littleGameId));
    this._loaders.push(new LittleGameCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._recordColor[5], this._playerInfo.Sex, littleGameId));
    this._loaders.push(new LittleGameCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[2].split("|")[0])), this._recordColor[2], this._playerInfo.Sex, littleGameId));
    this._loaders.push(new LittleGameCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[3].split("|")[0])), this._recordColor[3], this._playerInfo.Sex, littleGameId));
    if (LittleGameCharaterLoader.effect == null) {
      this._loaders.push(new LittleGameCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._recordColor[5], this._playerInfo.Sex, littleGameId, EquipType.EFFECT, 1));
    }
    if (LittleGameCharaterLoader.specialHeads == null || this.hasFaceColor) {
      LittleGameCharaterLoader.specialHeads = [];
      this._loaders.push(new LittleGameCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._recordColor[5], this._playerInfo.Sex, littleGameId, EquipType.FACE, 1));
      this._loaders.push(new LittleGameCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._recordColor[5], this._playerInfo.Sex, littleGameId, EquipType.FACE, 2));
      this._loaders.push(new LittleGameCharacterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._recordColor[5], this._playerInfo.Sex, littleGameId, EquipType.FACE, 3));
    }
  }

  load(callBack: Function): void {
    this._callBack = callBack;
    for (var i: number = 0; i < this._loaders.length; i++) {
      this._loaders[i].load($m(this, "onComplete"));
    }
  }

  onComplete(layer: ILayer): void {
    var isAllLayerComplete: boolean = true;
    for (var i: number = 0; i < this._loaders.length; i++) {
      if (!this._loaders[i].isComplete) {
        isAllLayerComplete = false;
      }
    }
    if (isAllLayerComplete) {
      this.drawCharacter();
      this.loadComplete();
    }
  }

  drawCharacter(): void {
    this._head = this.drawHeadByFace(1);
    if (this._playerInfo.Sex) {
      if (LittleGameCharaterLoader.boyCloth) {
        if (!this.hasClothColor) {
          this._body = LittleGameCharaterLoader.boyCloth;
        }
        else {
          this._body = new BitmapData(this._loaders[0].width, this._loaders[0].height, true, 0);
          this._body.draw(this._loaders[0], null, null, BlendMode.NORMAL);
        }
      }
      else {
        this._body = new BitmapData(this._loaders[0].width, this._loaders[0].height, true, 0);
        this._body.draw(this._loaders[0], null, null, BlendMode.NORMAL);
        if (!this.hasClothColor) {
          LittleGameCharaterLoader.boyCloth = this._body;
        }
      }
    }
    else if (LittleGameCharaterLoader.girlCloth) {
      if (!this.hasClothColor) {
        this._body = LittleGameCharaterLoader.girlCloth;
      }
      else {
        this._body = new BitmapData(this._loaders[0].width, this._loaders[0].height, true, 0);
        this._body.draw(this._loaders[0], null, null, BlendMode.NORMAL);
      }
    }
    else {
      this._body = new BitmapData(this._loaders[0].width, this._loaders[0].height, true, 0);
      this._body.draw(this._loaders[0], null, null, BlendMode.NORMAL);
      if (!this.hasClothColor) {
        LittleGameCharaterLoader.girlCloth = this._body;
      }
    }
    if (LittleGameCharaterLoader.effect == null) {
      LittleGameCharaterLoader.effect = new BitmapData(this._loaders[4].width, this._loaders[4].height, true, 0);
      LittleGameCharaterLoader.effect.draw(this._loaders[4], null, null, BlendMode.NORMAL);
    }
    if (LittleGameCharaterLoader.specialHeads.length == 0) {
      if (!this.hasFaceColor) {
        LittleGameCharaterLoader.specialHeads.push(this.drawHeadByFace(this._loaders.length - 3));
        LittleGameCharaterLoader.specialHeads.push(this.drawHeadByFace(this._loaders.length - 2));
        LittleGameCharaterLoader.specialHeads.push(this.drawHeadByFace(this._loaders.length - 1));
      }
    }
  }

  drawHeadByFace(faceLayer: number): BitmapData {
    faceLayer |= 0;
    var head: BitmapData = new BitmapData(this._loaders[faceLayer].width, this._loaders[faceLayer].height, true, 0);
    var layer: LittleGameCharacterLayer = this._loaders[faceLayer];
    head.draw(layer.getContent(), null, null, BlendMode.NORMAL);
    layer = this._loaders[LittleGameCharaterLoader.HAIR_LAYER];
    head.draw(layer.getContent(), null, null, BlendMode.NORMAL);
    layer = this._loaders[LittleGameCharaterLoader.EAR_LAYER];
    head.draw(layer.getContent(), null, null, BlendMode.NORMAL);
    return head;
  }

  getContent(): BitmapData[] {
    var result: BitmapData[] = [];
    result.push(this._head);
    result.push(this._body);
    result.push(LittleGameCharaterLoader.effect);
    if (this.hasFaceColor) {
      result.push(this.drawHeadByFace(this._loaders.length - 3));
      result.push(this.drawHeadByFace(this._loaders.length - 2));
      result.push(this.drawHeadByFace(this._loaders.length - 1));
    }
    else {
      result.push(LittleGameCharaterLoader.specialHeads[0]);
      result.push(LittleGameCharaterLoader.specialHeads[1]);
      result.push(LittleGameCharaterLoader.specialHeads[2]);
    }
    return result;
  }

  loadComplete(): void {
    if (this._callBack != null) {
      this._callBack();
    }
  }

  dispose(): void {
    var layer: LittleGameCharacterLayer = null;
    for (layer of $each(this._loaders)) {
      layer.dispose();
    }
    this._loaders == null;
    this._head = null;
    this._body = null;
    this._playerInfo = null;
  }

}
$class(LittleGameCharaterLoader, "littleGame.character.LittleGameCharaterLoader", {
  fields(this: LittleGameCharaterLoader) {
    this._playerInfo ??= null;
    this._loaders ??= null;
    this._recordStyle ??= null;
    this._recordColor ??= null;
    this._head ??= null;
    this._body ??= null;
    this.hasClothColor = false;
    this.hasFaceColor = false;
    this._callBack ??= null;
  },
});
