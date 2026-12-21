// Gerado de `ddt/view/walkcharacter/WalkCharacterLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $statics, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { WalkCharaterLayer } from "./WalkCharaterLayer";
import { ItemManager } from "../../manager/ItemManager";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import { Event } from "@ddt/flash/events/Event";
import type { PlayerInfo } from "../../data/player/PlayerInfo";
import type { ILayer } from "../character/ILayer";

export class WalkCharacterLoader extends EventDispatcher {
  declare _resultBitmapData: BitmapData;
  declare _layers: WalkCharaterLayer[];
  declare _playerInfo: PlayerInfo;
  declare _recordStyle: any[];
  declare _recordColor: any[];
  declare _clothPath: string;

  static readonly CellCharaterWidth: number = 120;
  static readonly CellCharaterHeight: number = 175;
  static readonly standFrams: any[] = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1];
  static readonly backFrame: any[] = [3];
  static readonly walkFrontFrame: any[] = [3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7, 8, 8, 8];
  static readonly walkBackFrame: any[] = [10, 10, 10, 11, 11, 11, 12, 12, 12, 13, 13, 13, 14, 14, 14];
  declare static FrameLabels: any[];
  declare static UsedFrame: any[];
  static readonly Stand: string = "stand";
  static readonly Back: string = "back";
  static readonly WalkFront: string = "walkfront";
  static readonly WalkBack: string = "walkback";

  constructor(param1: PlayerInfo, param2: string) {
    super();
    $init(this);
    this._clothPath = param2;
    this._playerInfo = param1;
  }

  load(): void {
    this._layers = [];
    if (this._playerInfo == null || this._playerInfo.Style == null) {
      return;
    }
    this.initLoaders();
    var _loc1_: number = this._layers.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      this._layers[_loc2_].load($m(this, "layerComplete"));
      _loc2_++;
    }
  }

  initLoaders(): void {
    this._layers = [];
    this._recordStyle = this._playerInfo.Style.split(",");
    this._recordColor = this._playerInfo.Colors.split(",");
    this._layers.push(new WalkCharaterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[5].split("|")[0])), this._recordColor[5]));
    this._layers.push(new WalkCharaterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[2].split("|")[0])), this._recordColor[2]));
    this._layers.push(new WalkCharaterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[3].split("|")[0])), this._recordColor[3]));
    this._layers.push(new WalkCharaterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[4].split("|")[0])), this._recordColor[4], 1, this._playerInfo.Sex, this._clothPath));
    this._layers.push(new WalkCharaterLayer(ItemManager.Instance.getTemplateById(int(this._recordStyle[4].split("|")[0])), this._recordColor[4], 2, this._playerInfo.Sex, this._clothPath));
  }

  layerComplete(param1: ILayer): void {
    var _loc2_: boolean = true;
    var _loc3_: number = 0;
    while (_loc3_ < this._layers.length) {
      if (!this._layers[_loc3_].isComplete) {
        _loc2_ = false;
      }
      _loc3_++;
    }
    if (_loc2_) {
      this.loadComplete();
    }
  }

  loadComplete(): void {
    var eff: BitmapData = null;
    var face: BitmapData = null;
    var hair: BitmapData = null;
    var clothFront: BitmapData = null;
    var clothBack: BitmapData = null;
    eff = null;
    face = null;
    hair = null;
    clothFront = null;
    clothBack = null;
    var drawFrame: Function = (param1: number, param2: number, param3: number, param4: number, param5: number, param6: number = 0): void => {
      param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0; param6 |= 0;
      var _loc7_: Rectangle = new Rectangle();
      _loc7_.width = WalkCharacterLoader.CellCharaterWidth;
      _loc7_.height = WalkCharacterLoader.CellCharaterHeight;
      var _loc8_: Point = new Point();
      _loc8_.x = param1 * WalkCharacterLoader.CellCharaterWidth;
      if (param2 <= 6) {
        _loc7_.x = param4 * WalkCharacterLoader.CellCharaterWidth;
        _loc7_.y = 0;
        _loc8_.y = param6;
        this._resultBitmapData.copyPixels(face, _loc7_, _loc8_, null, null, true);
        _loc7_.x = param3 * WalkCharacterLoader.CellCharaterWidth;
        this._resultBitmapData.copyPixels(hair, _loc7_, _loc8_, null, null, true);
        _loc7_.x = param5 * WalkCharacterLoader.CellCharaterWidth;
        this._resultBitmapData.copyPixels(eff, _loc7_, _loc8_, null, null, true);
        _loc7_.x = param2 * WalkCharacterLoader.CellCharaterWidth;
        _loc8_.y = 0;
        this._resultBitmapData.copyPixels(clothFront, _loc7_, _loc8_, null, null, true);
      }
      else {
        _loc7_.x = (param2 - 7) * WalkCharacterLoader.CellCharaterWidth;
        _loc7_.y = WalkCharacterLoader.CellCharaterHeight;
        this._resultBitmapData.copyPixels(clothBack, _loc7_, _loc8_, null, null, true);
        _loc7_.x = param4 * WalkCharacterLoader.CellCharaterWidth;
        _loc7_.y = 0;
        _loc8_.y = param6;
        this._resultBitmapData.copyPixels(face, _loc7_, _loc8_, null, null, true);
        _loc7_.x = param3 * WalkCharacterLoader.CellCharaterWidth;
        this._resultBitmapData.copyPixels(hair, _loc7_, _loc8_, null, null, true);
        _loc7_.x = param5 * WalkCharacterLoader.CellCharaterWidth;
        this._resultBitmapData.copyPixels(eff, _loc7_, _loc8_, null, null, true);
      }
    };
    eff = DisplayUtils.getDisplayBitmapData(this._layers[2]);
    face = DisplayUtils.getDisplayBitmapData(this._layers[0]);
    hair = DisplayUtils.getDisplayBitmapData(this._layers[1]);
    clothFront = DisplayUtils.getDisplayBitmapData(this._layers[3]);
    clothBack = DisplayUtils.getDisplayBitmapData(this._layers[4]);
    this._resultBitmapData = new BitmapData(WalkCharacterLoader.CellCharaterWidth * 15, WalkCharacterLoader.CellCharaterHeight, true, 16711680);
    drawFrame(0, 0, 0, 0, 0);
    drawFrame(1, 0, 1, 1, 1);
    drawFrame(2, 7, 2, 2, 2);
    drawFrame(3, 1, 0, 0, 0);
    drawFrame(4, 2, 0, 0, 0);
    drawFrame(5, 3, 0, 0, 0, 2);
    drawFrame(6, 4, 0, 0, 0);
    drawFrame(7, 5, 0, 0, 0);
    drawFrame(8, 6, 0, 0, 0, 2);
    drawFrame(9, 8, 2, 2, 2);
    drawFrame(10, 9, 2, 2, 2);
    drawFrame(11, 10, 2, 2, 2, 2);
    drawFrame(12, 11, 2, 2, 2);
    drawFrame(13, 12, 2, 2, 2);
    drawFrame(14, 13, 2, 2, 2, 2);
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  get content(): BitmapData {
    return this._resultBitmapData;
  }

  dispose(): void {
    this._resultBitmapData.dispose();
    var _loc1_: number = 0;
    while (_loc1_ < this._layers.length) {
      this._layers[_loc1_].dispose();
      _loc1_++;
    }
    this._layers = null;
    this._recordStyle = null;
    this._recordColor = null;
    this._playerInfo = null;
  }

}
$class(WalkCharacterLoader, "ddt.view.walkcharacter.WalkCharacterLoader", {
  implements: [Disposeable],
  fields(this: WalkCharacterLoader) {
    this._resultBitmapData ??= null;
    this._layers ??= null;
    this._playerInfo ??= null;
    this._recordStyle ??= null;
    this._recordColor ??= null;
    this._clothPath ??= null;
  },
  describe: "a:content:flash.display::BitmapData:readonly",
});
$statics(WalkCharacterLoader, ["FrameLabels","UsedFrame"], () => {
  WalkCharacterLoader.FrameLabels = [{ "frame": 1, "name": "stand" }, { "frame": WalkCharacterLoader.standFrams.length - 1, "name": "gotoAndPlay(stand)" }, { "frame": WalkCharacterLoader.standFrams.length, "name": "back" }, { "frame": WalkCharacterLoader.standFrams.length + WalkCharacterLoader.backFrame.length, "name": "walkfront" }, { "frame": WalkCharacterLoader.standFrams.length + WalkCharacterLoader.backFrame.length + WalkCharacterLoader.walkFrontFrame.length - 1, "name": "gotoAndPlay(walkfront)" }, { "frame": WalkCharacterLoader.standFrams.length + WalkCharacterLoader.backFrame.length + WalkCharacterLoader.walkFrontFrame.length, "name": "walkback" }, { "frame": WalkCharacterLoader.standFrams.length + WalkCharacterLoader.backFrame.length + WalkCharacterLoader.walkFrontFrame.length + WalkCharacterLoader.walkBackFrame.length - 1, "name": "gotoAndPlay(walkback)" }];
  WalkCharacterLoader.UsedFrame = WalkCharacterLoader.standFrams.concat(WalkCharacterLoader.backFrame, WalkCharacterLoader.walkFrontFrame, WalkCharacterLoader.walkBackFrame);
});
