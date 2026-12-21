// Gerado de `hotSpring/player/HotSpringPlayerBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { SceneCharacterPlayerBase } from "../../ddt/view/sceneCharacter/SceneCharacterPlayerBase";
import { SceneCharacterStateSet } from "../../ddt/view/sceneCharacter/SceneCharacterStateSet";
import { SceneCharacterSet } from "../../ddt/view/sceneCharacter/SceneCharacterSet";
import { SceneCharacterActionSet } from "../../ddt/view/sceneCharacter/SceneCharacterActionSet";
import { SceneCharacterLoaderHead } from "../../ddt/view/sceneCharacter/SceneCharacterLoaderHead";
import { SceneCharacterLoaderBody } from "../../ddt/view/sceneCharacter/SceneCharacterLoaderBody";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import { SceneCharacterItem } from "../../ddt/view/sceneCharacter/SceneCharacterItem";
import { SceneCharacterActionItem } from "../../ddt/view/sceneCharacter/SceneCharacterActionItem";
import { SceneCharacterStateItem } from "../../ddt/view/sceneCharacter/SceneCharacterStateItem";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";

export class HotSpringPlayerBase extends SceneCharacterPlayerBase {
  declare _playerInfo: PlayerInfo;
  declare _sceneCharacterStateSet$HotSpringPlayerBase: SceneCharacterStateSet;
  declare _sceneCharacterSetNatural: SceneCharacterSet;
  declare _sceneCharacterSetWater: SceneCharacterSet;
  declare _sceneCharacterLoaderPath: string;
  declare _sceneCharacterActionSetNatural: SceneCharacterActionSet;
  declare _sceneCharacterActionSetWater: SceneCharacterActionSet;
  declare _sceneCharacterLoaderHead: SceneCharacterLoaderHead;
  declare _sceneCharacterLoaderBody: SceneCharacterLoaderBody;
  declare _headBitmapData: BitmapData;
  declare _bodyBitmapData: BitmapData;
  declare _rectangle: Rectangle;
  declare _headMaskAsset: MovieImage;
  declare playerWitdh: number;
  declare playerHeight: number;
  declare _callBack$HotSpringPlayerBase: Function;

  constructor(param1: PlayerInfo, param2: Function = null) {
    super(param2);
    this._playerInfo = param1;
    this._callBack$HotSpringPlayerBase = param2;
    this.initialize$HotSpringPlayerBase();
  }

  initialize$HotSpringPlayerBase(): void {
    this._sceneCharacterStateSet$HotSpringPlayerBase = new SceneCharacterStateSet();
    this._sceneCharacterActionSetNatural = new SceneCharacterActionSet();
    this._sceneCharacterActionSetWater = new SceneCharacterActionSet();
    this.sceneCharacterLoadHead();
  }

  sceneCharacterLoadHead(): void {
    this._sceneCharacterLoaderHead = new SceneCharacterLoaderHead(this._playerInfo);
    this._sceneCharacterLoaderHead.load($m(this, "sceneCharacterLoaderHeadCallBack"));
  }

  sceneCharacterLoaderHeadCallBack(param1: SceneCharacterLoaderHead, param2: boolean = true): void {
    this._headBitmapData = $as(param1.getContent()[0], BitmapData);
    if (param1) {
      param1.dispose();
    }
    param1 = null;
    if (!param2 || !this._headBitmapData) {
      if (this._callBack$HotSpringPlayerBase != null) {
        this._callBack$HotSpringPlayerBase(this, false);
      }
      return;
    }
    this.sceneCharacterStateNatural();
  }

  sceneCharacterStateNatural(): void {
    var _loc1_: BitmapData = null;
    this._sceneCharacterSetNatural = new SceneCharacterSet();
    var _loc2_: Point[] = [];
    _loc2_.push(new Point(0, 0));
    _loc2_.push(new Point(0, 0));
    _loc2_.push(new Point(0, -1));
    _loc2_.push(new Point(0, 2));
    _loc2_.push(new Point(0, 0));
    _loc2_.push(new Point(0, -1));
    _loc2_.push(new Point(0, 2));
    this._rectangle.x = 0;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.copyPixels(this._headBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetNatural.push(new SceneCharacterItem("NaturalFrontHead", "NaturalFrontAction", _loc1_, 1, 1, this.playerWitdh, this.playerHeight, 1, _loc2_, true, 7));
    this._rectangle.x = this.playerWitdh;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.copyPixels(this._headBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetNatural.push(new SceneCharacterItem("NaturalFrontEyesCloseHead", "NaturalFrontEyesCloseAction", _loc1_, 1, 1, this.playerWitdh, this.playerHeight, 2));
    this._rectangle.x = this.playerWitdh * 2;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight * 2, true, 0);
    _loc1_.copyPixels(this._headBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetNatural.push(new SceneCharacterItem("NaturalBackHead", "NaturalBackAction", _loc1_, 1, 1, this.playerWitdh, this.playerHeight, 6, _loc2_, true, 7));
    this.sceneCharacterLoadBodyNatural();
  }

  sceneCharacterLoadBodyNatural(): void {
    if (this._playerInfo.IsVIP) {
      this._sceneCharacterLoaderPath = "cloth4";
    }
    else {
      this._sceneCharacterLoaderPath = "cloth2";
    }
    this._sceneCharacterLoaderBody = new SceneCharacterLoaderBody(this._playerInfo, this._sceneCharacterLoaderPath);
    this._sceneCharacterLoaderBody.load($m(this, "sceneCharacterLoaderBodyNaturalCallBack"));
  }

  sceneCharacterLoaderBodyNaturalCallBack(param1: SceneCharacterLoaderBody, param2: boolean = true): void {
    var _loc3_: BitmapData = null;
    this._bodyBitmapData = $as(param1.getContent()[0], BitmapData);
    this._sceneCharacterLoaderPath = null;
    if (param1) {
      param1.dispose();
    }
    param1 = null;
    if (!param2 || !this._bodyBitmapData) {
      if (this._callBack$HotSpringPlayerBase != null) {
        this._callBack$HotSpringPlayerBase(this, false);
      }
      return;
    }
    this._rectangle.x = 0;
    this._rectangle.y = 0;
    this._rectangle.width = this._bodyBitmapData.width;
    this._rectangle.height = this.playerHeight;
    _loc3_ = new BitmapData(this._bodyBitmapData.width, this.playerHeight, true, 0);
    _loc3_.copyPixels(this._bodyBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetNatural.push(new SceneCharacterItem("NaturalFrontBody", "NaturalFrontAction", _loc3_, 1, 7, this.playerWitdh, this.playerHeight, 3));
    this._rectangle.x = 0;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc3_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc3_.copyPixels(this._bodyBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetNatural.push(new SceneCharacterItem("NaturalFrontEyesCloseBody", "NaturalFrontEyesCloseAction", _loc3_, 1, 1, this.playerWitdh, this.playerHeight, 4));
    this._rectangle.x = 0;
    this._rectangle.y = this.playerHeight;
    this._rectangle.width = this._bodyBitmapData.width;
    this._rectangle.height = this.playerHeight;
    _loc3_ = new BitmapData(this._bodyBitmapData.width, this.playerHeight, true, 0);
    _loc3_.copyPixels(this._bodyBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetNatural.push(new SceneCharacterItem("NaturalBackBody", "NaturalBackAction", _loc3_, 1, 7, this.playerWitdh, this.playerHeight, 5));
    var _loc4_: SceneCharacterActionItem = new SceneCharacterActionItem("naturalStandFront", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 7, 7], true);
    this._sceneCharacterActionSetNatural.push(_loc4_);
    var _loc5_: SceneCharacterActionItem = new SceneCharacterActionItem("naturalStandBack", [8], false);
    this._sceneCharacterActionSetNatural.push(_loc5_);
    var _loc6_: SceneCharacterActionItem = new SceneCharacterActionItem("naturalWalkFront", [1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6], true);
    this._sceneCharacterActionSetNatural.push(_loc6_);
    var _loc7_: SceneCharacterActionItem = new SceneCharacterActionItem("naturalWalkBack", [9, 9, 9, 10, 10, 10, 11, 11, 11, 12, 12, 12, 13, 13, 13, 14, 14, 14], true);
    this._sceneCharacterActionSetNatural.push(_loc7_);
    var _loc8_: SceneCharacterStateItem = new SceneCharacterStateItem("natural", this._sceneCharacterSetNatural, this._sceneCharacterActionSetNatural);
    this._sceneCharacterStateSet$HotSpringPlayerBase.push(_loc8_);
    this.sceneCharacterStateWater();
  }

  sceneCharacterStateWater(): void {
    var _loc1_: BitmapData = null;
    var _loc2_: Bitmap = null;
    var _loc3_: Sprite = null;
    this._sceneCharacterSetWater = new SceneCharacterSet();
    this._headMaskAsset = ComponentFactory.Instance.creat("asset.HotSpringPlayerBase.headMaskAsset");
    this._headMaskAsset.cacheAsBitmap = true;
    this._rectangle.x = 0;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.copyPixels(this._headBitmapData, this._rectangle, new Point(0, 0));
    _loc2_ = new Bitmap(_loc1_);
    _loc2_.cacheAsBitmap = true;
    _loc2_.mask = this._headMaskAsset;
    _loc3_ = new Sprite();
    _loc3_.addChild(_loc2_);
    _loc3_.addChild(this._headMaskAsset);
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.draw(_loc3_);
    if (_loc2_) {
      _loc2_.bitmapData.dispose();
    }
    _loc2_ = null;
    if (_loc3_ && _loc3_.parent) {
      _loc3_.parent.removeChild(_loc3_);
    }
    _loc3_ = null;
    this._sceneCharacterSetWater.push(new SceneCharacterItem("WaterFrontHead", "WaterFrontAction", _loc1_, 1, 1, this.playerWitdh, this.playerHeight, 1));
    this._rectangle.x = this.playerWitdh;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.copyPixels(this._headBitmapData, this._rectangle, new Point(0, 0));
    _loc2_ = new Bitmap(_loc1_);
    _loc2_.cacheAsBitmap = true;
    _loc2_.mask = this._headMaskAsset;
    _loc3_ = new Sprite();
    _loc3_.addChild(_loc2_);
    _loc3_.addChild(this._headMaskAsset);
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.draw(_loc3_);
    if (_loc2_) {
      _loc2_.bitmapData.dispose();
    }
    _loc2_ = null;
    if (_loc3_ && _loc3_.parent) {
      _loc3_.parent.removeChild(_loc3_);
    }
    _loc3_ = null;
    this._sceneCharacterSetWater.push(new SceneCharacterItem("WaterFrontEyesCloseHead", "WaterFrontEyesCloseAction", _loc1_, 1, 1, this.playerWitdh, this.playerHeight, 2));
    this._rectangle.x = this.playerWitdh * 2;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.copyPixels(this._headBitmapData, this._rectangle, new Point(0, 0));
    _loc2_ = new Bitmap(_loc1_);
    _loc2_.cacheAsBitmap = true;
    _loc2_.mask = this._headMaskAsset;
    _loc3_ = new Sprite();
    _loc3_.addChild(_loc2_);
    _loc3_.addChild(this._headMaskAsset);
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.draw(_loc3_);
    if (_loc2_) {
      _loc2_.bitmapData.dispose();
    }
    _loc2_ = null;
    if (_loc3_ && _loc3_.parent) {
      _loc3_.parent.removeChild(_loc3_);
    }
    _loc3_ = null;
    if (this._headMaskAsset && this._headMaskAsset.parent) {
      this._headMaskAsset.parent.removeChild(this._headMaskAsset);
    }
    this._headMaskAsset = null;
    this._sceneCharacterSetWater.push(new SceneCharacterItem("WaterBackHead", "WaterBackAction", _loc1_, 1, 1, this.playerWitdh, this.playerHeight, 6));
    this.sceneCharacterLoadBodyWater();
  }

  sceneCharacterLoadBodyWater(): void {
    this._sceneCharacterLoaderPath = "cloth3";
    this._sceneCharacterLoaderBody = new SceneCharacterLoaderBody(this._playerInfo, this._sceneCharacterLoaderPath);
    this._sceneCharacterLoaderBody.load($m(this, "sceneCharacterLoaderBodyWaterCallBack"));
  }

  sceneCharacterLoaderBodyWaterCallBack(param1: SceneCharacterLoaderBody, param2: boolean = true): void {
    var _loc3_: BitmapData = null;
    this._bodyBitmapData = $as(param1.getContent()[0], BitmapData);
    this._sceneCharacterLoaderPath = null;
    if (param1) {
      param1.dispose();
    }
    param1 = null;
    if (!param2 || !this._bodyBitmapData) {
      if (this._callBack$HotSpringPlayerBase != null) {
        this._callBack$HotSpringPlayerBase(this, false);
      }
      return;
    }
    this._rectangle.x = 0;
    this._rectangle.y = 0;
    this._rectangle.width = this._bodyBitmapData.width;
    this._rectangle.height = this.playerHeight;
    _loc3_ = new BitmapData(this._bodyBitmapData.width, this.playerHeight, true, 0);
    _loc3_.copyPixels(this._bodyBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetWater.push(new SceneCharacterItem("WaterFrontBody", "WaterFrontAction", _loc3_, 1, 1, this.playerWitdh, this.playerHeight, 3));
    this._rectangle.x = 0;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc3_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc3_.copyPixels(this._bodyBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetWater.push(new SceneCharacterItem("WaterFrontEyesCloseBody", "WaterFrontEyesCloseAction", _loc3_, 1, 1, this.playerWitdh, this.playerHeight, 4));
    this._rectangle.x = 0;
    this._rectangle.y = this.playerHeight;
    this._rectangle.width = this._bodyBitmapData.width;
    this._rectangle.height = this.playerHeight;
    _loc3_ = new BitmapData(this._bodyBitmapData.width, this.playerHeight, true, 0);
    _loc3_.copyPixels(this._bodyBitmapData, this._rectangle, new Point(0, 0));
    this._sceneCharacterSetWater.push(new SceneCharacterItem("WaterBackBody", "WaterBackAction", _loc3_, 1, 0, this.playerWitdh, this.playerHeight, 5));
    var _loc4_: SceneCharacterActionItem = new SceneCharacterActionItem("waterFrontEyes", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1], true);
    this._sceneCharacterActionSetWater.push(_loc4_);
    var _loc5_: SceneCharacterActionItem = new SceneCharacterActionItem("waterStandBack", [2], false);
    this._sceneCharacterActionSetWater.push(_loc5_);
    var _loc6_: SceneCharacterActionItem = new SceneCharacterActionItem("waterBack", [2], false);
    this._sceneCharacterActionSetWater.push(_loc6_);
    var _loc7_: SceneCharacterActionItem = new SceneCharacterActionItem("waterFront", [0], false);
    this._sceneCharacterActionSetWater.push(_loc7_);
    var _loc8_: SceneCharacterStateItem = new SceneCharacterStateItem("water", this._sceneCharacterSetWater, this._sceneCharacterActionSetWater);
    this._sceneCharacterStateSet$HotSpringPlayerBase.push(_loc8_);
    super.sceneCharacterStateSet = this._sceneCharacterStateSet$HotSpringPlayerBase;
  }

  dispose(): void {
    this._playerInfo = null;
    if (this._sceneCharacterSetNatural) {
      this._sceneCharacterSetNatural.dispose();
    }
    this._sceneCharacterSetNatural = null;
    if (this._sceneCharacterSetWater) {
      this._sceneCharacterSetWater.dispose();
    }
    this._sceneCharacterSetWater = null;
    if (this._sceneCharacterLoaderHead) {
      this._sceneCharacterLoaderHead.dispose();
    }
    this._sceneCharacterLoaderHead = null;
    if (this._sceneCharacterLoaderBody) {
      this._sceneCharacterLoaderBody.dispose();
    }
    this._sceneCharacterLoaderBody = null;
    if (this._sceneCharacterActionSetNatural) {
      this._sceneCharacterActionSetNatural.dispose();
    }
    this._sceneCharacterActionSetNatural = null;
    if (this._sceneCharacterActionSetWater) {
      this._sceneCharacterActionSetWater.dispose();
    }
    this._sceneCharacterActionSetWater = null;
    if (this._sceneCharacterStateSet$HotSpringPlayerBase) {
      this._sceneCharacterStateSet$HotSpringPlayerBase.dispose();
    }
    this._sceneCharacterStateSet$HotSpringPlayerBase = null;
    if (this._headBitmapData) {
      this._headBitmapData.dispose();
    }
    this._headBitmapData = null;
    if (this._bodyBitmapData) {
      this._bodyBitmapData.dispose();
    }
    this._bodyBitmapData = null;
    if (this._headMaskAsset && this._headMaskAsset.parent) {
      this._headMaskAsset.parent.removeChild(this._headMaskAsset);
    }
    this._headMaskAsset = null;
    this._sceneCharacterLoaderPath = null;
    this._rectangle = null;
    super.dispose();
  }

}
$class(HotSpringPlayerBase, "hotSpring.player.HotSpringPlayerBase", {
  fields(this: HotSpringPlayerBase) {
    this._playerInfo ??= null;
    this._sceneCharacterStateSet$HotSpringPlayerBase ??= null;
    this._sceneCharacterSetNatural ??= null;
    this._sceneCharacterSetWater ??= null;
    this._sceneCharacterLoaderPath ??= null;
    this._sceneCharacterActionSetNatural ??= null;
    this._sceneCharacterActionSetWater ??= null;
    this._sceneCharacterLoaderHead ??= null;
    this._sceneCharacterLoaderBody ??= null;
    this._headBitmapData ??= null;
    this._bodyBitmapData ??= null;
    this._rectangle ??= null;
    this._headMaskAsset ??= null;
    this.playerWitdh = 120;
    this.playerHeight = 175;
    this._callBack$HotSpringPlayerBase ??= null;
    this._rectangle = new Rectangle();
  },
  describe: "v:playerWitdh:Number;v:playerHeight:Number",
});
