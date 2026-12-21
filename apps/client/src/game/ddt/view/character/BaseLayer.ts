// Gerado de `ddt/view/character/BaseLayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ILayer } from "./ILayer";
import { LoaderQueue } from "../../../com/pickgliss/loader/LoaderQueue";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { ColorTransform } from "@ddt/flash/geom/ColorTransform";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { BitmapUtils } from "../../utils/BitmapUtils";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { PathManager } from "../../manager/PathManager";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { BitmapLoader } from "../../../com/pickgliss/loader/BitmapLoader";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";

export class BaseLayer extends Sprite {
  declare _queueLoader: LoaderQueue;
  declare _info: ItemTemplateInfo;
  declare _colors: any[];
  declare _gunBack: boolean;
  declare _hairType: string;
  declare _currentEdit: number;
  declare _callBack: Function;
  declare _color: string;
  declare _defaultLayer: number;
  declare _bitmaps: Bitmap[];
  declare _isAllLoadSucceed: boolean;
  declare _pic: string;
  declare _isComplete: boolean;

  static readonly ICON: string = "icon";
  static readonly SHOW: string = "show";
  static readonly GAME: string = "game";
  static readonly CONSORTIA: string = "consortia";
  static readonly STATE: string = "state";

  constructor(param1: ItemTemplateInfo, param2: string = "", param3: boolean = false, param4: number = 1, param5: string = null) {
    param4 |= 0;
    var $pre__info: ItemTemplateInfo = null;
    $pre__info = param1;
    var $pre__color: string = null;
    $pre__color = param2 == null ? "" : param2;
    var $pre__gunBack: boolean = false;
    $pre__gunBack = param3;
    var $pre__hairType: string = null;
    $pre__hairType = param4 == 1 ? "B" : "A";
    var $pre__pic: string = null;
    $pre__pic = param5 == null || String(param5) == "undefined" ? $pre__info.Pic : param5;
    super(...$pre(new.target, { "_info": $pre__info, "_color": $pre__color, "_gunBack": $pre__gunBack, "_hairType": $pre__hairType, "_pic": $pre__pic }, []) as []);
    $init(this);
    this.init();
  }

  init(): void {
    this._queueLoader = new LoaderQueue();
    this._bitmaps = [];
    this._colors = [];
    this.initLoaders();
  }

  initLoaders(): void {
    var _loc1_: number = 0;
    var _loc2_: string = null;
    var _loc3_: BitmapLoader = null;
    if (this._info != null) {
      _loc1_ = 0;
      while (_loc1_ < this._info.Property8.length) {
        _loc2_ = this.getUrl(int(this._info.Property8.charAt(_loc1_)));
        _loc3_ = LoaderManager.Instance.creatLoader(_loc2_, BaseLoader.BITMAP_LOADER);
        this._queueLoader.addLoader(_loc3_);
        _loc1_++;
      }
      this._defaultLayer = 0;
      this._currentEdit = uint(this._queueLoader.length);
    }
  }

  initColors(param1: string): void {
    var _loc3_: number = 0;
    var _loc4_: ColorTransform = null;
    var _loc5_: Bitmap = null;
    this._colors = param1.split("|");
    if (this._bitmaps.length == 0) {
      return;
    }
    while (this.numChildren > 0) {
      this.removeChildAt(0);
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._bitmaps.length) {
      if (this._bitmaps[_loc2_]) {
        this.addChild(this._bitmaps[_loc2_]);
        this._bitmaps[_loc2_].visible = false;
      }
      _loc2_++;
    }
    if (this._bitmaps[this._defaultLayer]) {
      this._bitmaps[this._defaultLayer].visible = true;
    }
    if (this._colors.length == this._bitmaps.length) {
      _loc3_ = 0;
      while (_loc3_ < this._colors.length) {
        if (!StringHelper.isNullOrEmpty(this._colors[_loc3_]) && this._colors[_loc3_].toString() != "undefined" && this._colors[_loc3_].toString() != "null") {
          if (this._bitmaps[_loc3_] != null) {
            this._bitmaps[_loc3_].visible = true;
            this._bitmaps[_loc3_].transform.colorTransform = BitmapUtils.getColorTransfromByColor(this._colors[_loc3_]);
            _loc4_ = BitmapUtils.getHightlightColorTransfrom(this._colors[_loc3_]);
            _loc5_ = new Bitmap(this._bitmaps[_loc3_].bitmapData, "auto", true);
            if (_loc4_) {
              _loc5_.transform.colorTransform = _loc4_;
            }
            _loc5_.blendMode = BlendMode.HARDLIGHT;
            this.addChild(_loc5_);
          }
        }
        else if (this._bitmaps[_loc3_] != null) {
          this._bitmaps[_loc3_].transform.colorTransform = new ColorTransform();
        }
        _loc3_++;
      }
    }
  }

  getContent(): DisplayObject {
    return this;
  }

  setColor(param1: any): boolean {
    if (this._info == null || param1 == null) {
      return false;
    }
    this._color = String(param1);
    this.initColors(param1);
    return true;
  }

  get info(): ItemTemplateInfo {
    return this._info;
  }

  set info(param1: ItemTemplateInfo) {
    if (this.info == param1) {
      return;
    }
    this.clear();
    this._info = param1;
    if (this._info) {
      this.initLoaders();
      this.load(this._callBack);
    }
  }

  set currentEdit(param1: number) {
    param1 |= 0;
    this._currentEdit = uint(param1);
    if (this._currentEdit > this._bitmaps.length) {
      this._currentEdit = uint(this._bitmaps.length);
    }
    else if (this._currentEdit < 1) {
      this._currentEdit = 1;
    }
  }

  get currentEdit(): number {
    return this._currentEdit;
  }

  dispose(): void {
    this.clear();
    this._info = null;
    this._callBack = null;
    this._bitmaps = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  clearBitmap(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bitmaps = [];
  }

  clear(): void {
    if (this._queueLoader) {
      this._queueLoader.removeEventListener(Event.COMPLETE, $m(this, "__loadComplete"));
      this._queueLoader.dispose();
      this._queueLoader = null;
    }
    this.clearBitmap();
    this._colors = [];
  }

  load(param1: Function): void {
    this._callBack = param1;
    if (this._info == null) {
      this.loadCompleteCallBack();
      return;
    }
    this._queueLoader.addEventListener(Event.COMPLETE, $m(this, "__loadComplete"));
    this._queueLoader.start();
  }

  getUrl(param1: number): string {
    param1 |= 0;
    return PathManager.solveGoodsPath(this._info.CategoryID, this._pic, this._info.NeedSex == 1, BaseLayer.SHOW, this._hairType, String(param1), this._info.Level, this._gunBack, int(this._info.Property1));
  }

  __loadComplete(param1: Event): void {
    this.reSetBitmap();
    this._queueLoader.removeEventListener(Event.COMPLETE, $m(this, "__loadComplete"));
    this._queueLoader.removeEvent();
    this.initColors(this._color);
    this.loadCompleteCallBack();
  }

  reSetBitmap(): void {
    var _loc1_: number = 0;
    this.clearBitmap();
    _loc1_ = 0;
    while (_loc1_ < this._queueLoader.loaders.length) {
      this._bitmaps.push(this._queueLoader.loaders[_loc1_].content);
      if (this._bitmaps[_loc1_]) {
        this._bitmaps[_loc1_].smoothing = true;
        this._bitmaps[_loc1_].visible = false;
        this.addChild(this._bitmaps[_loc1_]);
      }
      _loc1_++;
    }
  }

  loadCompleteCallBack(): void {
    this._isComplete = true;
    if (this._callBack != null) {
      this._callBack(this);
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  __onBitmapError(param1: LoaderEvent): void {
    this._isAllLoadSucceed = false;
  }

  get isAllLoadSucceed(): boolean {
    return this._isAllLoadSucceed;
  }

  get isComplete(): boolean {
    return this._isComplete;
  }

}
$class(BaseLayer, "ddt.view.character.BaseLayer", {
  implements: [ILayer],
  fields(this: BaseLayer) {
    this._queueLoader ??= null;
    this._info ??= null;
    this._colors ??= null;
    this._gunBack ??= false;
    this._hairType ??= null;
    this._currentEdit ??= 0;
    this._callBack ??= null;
    this._color ??= null;
    this._defaultLayer ??= 0;
    this._bitmaps ??= null;
    this._isAllLoadSucceed = true;
    this._pic ??= null;
    this._isComplete ??= false;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:readwrite;a:currentEdit:int:readwrite;a:isAllLoadSucceed:Boolean:readonly;a:isComplete:Boolean:readonly",
});
