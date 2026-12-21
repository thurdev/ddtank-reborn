// Gerado de `farm/player/FarmPlayerBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { SceneCharacterPlayerBase } from "../../ddt/view/sceneCharacter/SceneCharacterPlayerBase";
import { SceneCharacterStateSet } from "../../ddt/view/sceneCharacter/SceneCharacterStateSet";
import { SceneCharacterActionSet } from "../../ddt/view/sceneCharacter/SceneCharacterActionSet";
import { SceneCharacterSet } from "../../ddt/view/sceneCharacter/SceneCharacterSet";
import { SceneCharacterLoaderHead } from "../../ddt/view/sceneCharacter/SceneCharacterLoaderHead";
import { FarmSceneCharacterLoaderLayer } from "./FarmSceneCharacterLoaderLayer";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { SceneCharacterItem } from "../../ddt/view/sceneCharacter/SceneCharacterItem";
import { SceneCharacterActionItem } from "../../ddt/view/sceneCharacter/SceneCharacterActionItem";
import { SceneCharacterStateItem } from "../../ddt/view/sceneCharacter/SceneCharacterStateItem";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class FarmPlayerBase extends SceneCharacterPlayerBase {
  declare playerWitdh: number;
  declare playerHeight: number;
  declare _loadComplete$FarmPlayerBase: boolean;
  declare _playerInfo: PlayerInfo;
  declare _callBack$FarmPlayerBase: Function;
  declare _sceneCharacterStateSet$FarmPlayerBase: SceneCharacterStateSet;
  declare _sceneCharacterActionSetNatural: SceneCharacterActionSet;
  declare _defaultSceneCharacterStateSet: SceneCharacterStateSet;
  declare _defaultSceneCharacterActionSetNatural: SceneCharacterActionSet;
  declare _defaultSceneCharacterSetNatural: SceneCharacterSet;
  declare _sceneCharacterSetNatural: SceneCharacterSet;
  declare _sceneCharacterLoaderHead: SceneCharacterLoaderHead;
  declare _sceneCharacterLoaderBody: FarmSceneCharacterLoaderLayer;
  declare _headBitmapData: BitmapData;
  declare _bodyBitmapData: BitmapData;
  declare _rectangle: Rectangle;

  constructor(param1: PlayerInfo, param2: Function = null) {
    super(param2);
    this._playerInfo = param1;
    this._callBack$FarmPlayerBase = param2;
    this.initialize$FarmPlayerBase();
  }

  initialize$FarmPlayerBase(): void {
    this._sceneCharacterStateSet$FarmPlayerBase = new SceneCharacterStateSet();
    this._sceneCharacterActionSetNatural = new SceneCharacterActionSet();
    this._defaultSceneCharacterStateSet = new SceneCharacterStateSet();
    this._defaultSceneCharacterActionSetNatural = new SceneCharacterActionSet();
    this.sceneCharacterLoadHead();
  }

  sceneCharacterLoadHead(): void {
    this._sceneCharacterLoaderHead = new SceneCharacterLoaderHead(this._playerInfo);
    this._sceneCharacterLoaderHead.load($m(this, "sceneCharacterLoaderHeadCallBack"));
    if (!this._loadComplete$FarmPlayerBase) {
      this._headBitmapData = ComponentFactory.Instance.creatBitmapData("game.player.defaultPlayerCharacter");
      this.showDefaultCharacter();
    }
  }

  showDefaultCharacter(): void {
    var _loc1_: BitmapData = null;
    this._defaultSceneCharacterSetNatural = new SceneCharacterSet();
    if (!this._rectangle) {
      this._rectangle = new Rectangle();
    }
    this._rectangle.x = 0;
    this._rectangle.y = 0;
    this._rectangle.width = this.playerWitdh;
    this._rectangle.height = this.playerHeight;
    _loc1_ = new BitmapData(this.playerWitdh, this.playerHeight, true, 0);
    _loc1_.copyPixels(this._headBitmapData, this._rectangle, new Point(25, 20));
    this._defaultSceneCharacterSetNatural.push(new SceneCharacterItem("NaturalFrontHead", "NaturalFrontAction", _loc1_, 1, 1, this.playerWitdh, this.playerHeight, 1));
    var _loc2_: SceneCharacterActionItem = new SceneCharacterActionItem("naturalStandFront", [0], false);
    this._defaultSceneCharacterActionSetNatural.push(_loc2_);
    var _loc3_: SceneCharacterActionItem = new SceneCharacterActionItem("naturalStandBack", [0], false);
    this._defaultSceneCharacterActionSetNatural.push(_loc3_);
    var _loc4_: SceneCharacterActionItem = new SceneCharacterActionItem("naturalWalkFront", [0], false);
    this._defaultSceneCharacterActionSetNatural.push(_loc4_);
    var _loc5_: SceneCharacterActionItem = new SceneCharacterActionItem("naturalWalkBack", [0], false);
    this._defaultSceneCharacterActionSetNatural.push(_loc5_);
    var _loc6_: SceneCharacterStateItem = new SceneCharacterStateItem("natural", this._defaultSceneCharacterSetNatural, this._defaultSceneCharacterActionSetNatural);
    this._defaultSceneCharacterStateSet.push(_loc6_);
    super.loadComplete = false;
    this.isDefaultCharacter = true;
    super.sceneCharacterStateSet = this._defaultSceneCharacterStateSet;
  }

  sceneCharacterLoaderHeadCallBack(param1: SceneCharacterLoaderHead, param2: boolean = true): void {
    this._headBitmapData = $as(param1.getContent()[0], BitmapData);
    if (param1) {
      param1.dispose();
    }
    if (!param2 || !this._headBitmapData) {
      if (this._callBack$FarmPlayerBase != null) {
        this._callBack$FarmPlayerBase(this, false, -1);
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
    if (!this._rectangle) {
      this._rectangle = new Rectangle();
    }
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
    this._sceneCharacterLoaderBody = new FarmSceneCharacterLoaderLayer(this._playerInfo);
    this._sceneCharacterLoaderBody.load($m(this, "sceneCharacterLoaderBodyNaturalCallBack"));
  }

  sceneCharacterLoaderBodyNaturalCallBack(param1: FarmSceneCharacterLoaderLayer, param2: boolean): void {
    var _loc3_: BitmapData = null;
    this._loadComplete$FarmPlayerBase = true;
    if (!this._sceneCharacterSetNatural) {
      return;
    }
    this._bodyBitmapData = $as(param1.getContent()[0], BitmapData);
    if (param1) {
      param1.dispose();
    }
    if (!param2 || !this._bodyBitmapData) {
      if (this._callBack$FarmPlayerBase != null) {
        this._callBack$FarmPlayerBase(this, false, -1);
      }
      return;
    }
    if (!this._rectangle) {
      this._rectangle = new Rectangle();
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
    this._sceneCharacterStateSet$FarmPlayerBase.push(_loc8_);
    super.loadComplete = true;
    this.isDefaultCharacter = false;
    super.sceneCharacterStateSet = this._sceneCharacterStateSet$FarmPlayerBase;
    this.disposeDefaultSource();
  }

  disposeDefaultSource(): void {
    if (this._defaultSceneCharacterStateSet) {
      this._defaultSceneCharacterStateSet.dispose();
    }
    this._defaultSceneCharacterStateSet = null;
    if (this._defaultSceneCharacterSetNatural) {
      this._defaultSceneCharacterSetNatural.dispose();
    }
    this._defaultSceneCharacterSetNatural = null;
    if (this._defaultSceneCharacterActionSetNatural) {
      this._defaultSceneCharacterActionSetNatural.dispose();
    }
    this._defaultSceneCharacterActionSetNatural = null;
  }

  dispose(): void {
    this.disposeDefaultSource();
    this._playerInfo = null;
    this._callBack$FarmPlayerBase = null;
    if (this._sceneCharacterSetNatural) {
      this._sceneCharacterSetNatural.dispose();
    }
    this._sceneCharacterSetNatural = null;
    if (this._sceneCharacterActionSetNatural) {
      this._sceneCharacterActionSetNatural.dispose();
    }
    this._sceneCharacterActionSetNatural = null;
    if (this._sceneCharacterStateSet$FarmPlayerBase) {
      this._sceneCharacterStateSet$FarmPlayerBase.dispose();
    }
    this._sceneCharacterStateSet$FarmPlayerBase = null;
    ObjectUtils.disposeObject(this._sceneCharacterLoaderBody);
    this._sceneCharacterLoaderBody = null;
    ObjectUtils.disposeObject(this._sceneCharacterLoaderHead);
    this._sceneCharacterLoaderHead = null;
    if (this._headBitmapData) {
      this._headBitmapData.dispose();
    }
    this._headBitmapData = null;
    if (this._bodyBitmapData) {
      this._bodyBitmapData.dispose();
    }
    this._bodyBitmapData = null;
    this._rectangle = null;
    super.dispose();
  }

}
$class(FarmPlayerBase, "farm.player.FarmPlayerBase", {
  fields(this: FarmPlayerBase) {
    this.playerWitdh = 120;
    this.playerHeight = 175;
    this._loadComplete$FarmPlayerBase = false;
    this._playerInfo ??= null;
    this._callBack$FarmPlayerBase ??= null;
    this._sceneCharacterStateSet$FarmPlayerBase ??= null;
    this._sceneCharacterActionSetNatural ??= null;
    this._defaultSceneCharacterStateSet ??= null;
    this._defaultSceneCharacterActionSetNatural ??= null;
    this._defaultSceneCharacterSetNatural ??= null;
    this._sceneCharacterSetNatural ??= null;
    this._sceneCharacterLoaderHead ??= null;
    this._sceneCharacterLoaderBody ??= null;
    this._headBitmapData ??= null;
    this._bodyBitmapData ??= null;
    this._rectangle ??= null;
    this._rectangle = new Rectangle();
  },
  describe: "v:playerWitdh:Number;v:playerHeight:Number",
});
