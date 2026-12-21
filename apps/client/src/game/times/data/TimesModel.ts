// Gerado de `times/data/TimesModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { TimesPicInfo } from "./TimesPicInfo";
import type { LoaderQueue } from "../../com/pickgliss/loader/LoaderQueue";

export class TimesModel {
  declare smallPicInfos: TimesPicInfo[];
  declare bigPicInfos: TimesPicInfo[];
  declare contentInfos: any[];
  declare webPath: string;
  declare edition: number;
  declare editor: string;
  declare nextDate: string;
  declare isDailyGotten: boolean;
  declare isShowEgg: boolean;
  declare smallPicWidth: number;
  declare smallPicHeight: number;
  declare _thumbnailQueue: LoaderQueue;
  declare _thumbnailLoaders: any[];

  static readonly SMALL_PIC_WIDTH: number = 250;
  static readonly SMALL_PIC_HEIGHT: number = 140;

  constructor() {
    $init(this);
  }

  init(): void {
    this.smallPicInfos = [];
    this.bigPicInfos = [];
  }

  dispose(): void {
    var _loc4_: number = 0;
    var _loc1_: number = 0;
    while (_loc1_ < this.smallPicInfos.length) {
      this.smallPicInfos[_loc1_] = null;
      _loc1_++;
    }
    this.smallPicInfos = null;
    var _loc2_: number = 0;
    while (_loc2_ < this.bigPicInfos.length) {
      this.bigPicInfos[_loc2_] = null;
      _loc2_++;
    }
    this.bigPicInfos = null;
    var _loc3_: number = 0;
    while (_loc3_ < this.contentInfos.length) {
      _loc4_ = 0;
      while (_loc4_ < this.contentInfos[_loc3_].length) {
        $dset(this.contentInfos[_loc3_], _loc4_, null);
        _loc4_++;
      }
      _loc3_++;
    }
    this.contentInfos = null;
    ObjectUtils.disposeObject(this._thumbnailQueue);
    this._thumbnailQueue = null;
  }

}
$class(TimesModel, "times.data.TimesModel", {
  implements: [Disposeable],
  fields(this: TimesModel) {
    this.smallPicInfos ??= null;
    this.bigPicInfos ??= null;
    this.contentInfos ??= null;
    this.webPath ??= null;
    this.edition ??= 0;
    this.editor ??= null;
    this.nextDate ??= null;
    this.isDailyGotten ??= false;
    this.isShowEgg ??= false;
    this.smallPicWidth = 250;
    this.smallPicHeight = 140;
    this._thumbnailQueue ??= null;
    this._thumbnailLoaders ??= null;
  },
  describe: "v:smallPicInfos:__AS3__.vec::Vector.<times.data::TimesPicInfo>;v:bigPicInfos:__AS3__.vec::Vector.<times.data::TimesPicInfo>;v:contentInfos:Array;v:webPath:String;v:edition:int;v:editor:String;v:nextDate:String;v:isDailyGotten:Boolean;v:isShowEgg:Boolean;v:smallPicWidth:int;v:smallPicHeight:int",
});
