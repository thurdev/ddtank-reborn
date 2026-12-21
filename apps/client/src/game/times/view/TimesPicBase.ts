// Gerado de `times/view/TimesPicBase.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TimesPicInfo } from "../data/TimesPicInfo";
import { Shape } from "@ddt/flash/display/Shape";
import { Loader } from "@ddt/flash/display/Loader";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { TimesUtils } from "../utils/TimesUtils";
import { TimesController } from "../TimesController";
import { TimesEvent } from "../data/TimesEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TweenMax } from "../../com/greensock/TweenMax";
import { Sine } from "../../com/greensock/easing/Sine";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class TimesPicBase extends Sprite {
  declare _info: TimesPicInfo;
  declare _whiteShape: Shape;
  declare _loadingMc: MovieClip;
  declare _loader: Loader;
  declare _glowFilter: GlowFilter;
  declare _glowFilter2: GlowFilter;
  declare _isSuccess: boolean;

  static readonly SMALL_PIC: number = 0;
  static readonly BIG_PIC: number = 1;
  static readonly CONTENT_PIC: number = 2;
  static readonly JPG: string = ".jpg";
  static readonly PNG: string = ".png";
  static readonly SWF: string = ".swf";

  constructor(param1: TimesPicInfo) {
    super();
    $init(this);
    this._info = param1;
    this.init();
    this.initEvents();
  }

  init(): void {
    this._loader = new Loader();
    this.configMouseInteractive();
    this.createLoadingMc();
  }

  load(): void {
    if (this.isSuccess) {
      return;
    }
    if (this._loader == null) {
      this._loader = new Loader();
    }
    var _loc1_: any = getDefinitionByName("ddt.manager.PathManager");
    if (_loc1_) {
      this._loader.load(new URLRequest(_loc1_.SITE_WEEKLY + "weekly/" + this._info.path));
    }
    else {
      this._loader.load(new URLRequest(this._info.path));
    }
  }

  initEvents(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__picClick"));
    this._loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__onLoadCompleted"));
    this._loader.contentLoaderInfo.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onLoadError"));
  }

  get pic(): DisplayObject {
    return this._loader;
  }

  __onLoadCompleted(param1: Event): void {
    if (this._loader) {
      this._loader.contentLoaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__onLoadCompleted"));
      this._loader.contentLoaderInfo.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onLoadError"));
      if (this._loadingMc && this._loadingMc.parent) {
        this._loadingMc.parent.removeChild(this._loadingMc);
      }
      this._isSuccess = true;
      this.addChild(this._loader);
      this.createFilters();
      if (this._info.fileType == TimesPicBase.SWF) {
        TimesUtils.createCell(this._loader, this._info);
        if (this._info.category == 0 && this._info.page == 0) {
          TimesController.Instance.tryShowTipDisplay(this._info.category, this._info.page);
        }
      }
    }
  }

  get isSuccess(): boolean {
    return this._isSuccess;
  }

  __onLoadError(param1: IOErrorEvent): void {
  }

  __picClick(param1: MouseEvent): void {
    TimesController.Instance.dispatchEvent(new TimesEvent(TimesEvent.PLAY_SOUND));
    switch (this._info.type) {
      case TimesPicInfo.SMALL:
      case TimesPicInfo.BIG:
        TimesController.Instance.dispatchEvent(new TimesEvent(TimesEvent.GOTO_CONTENT, this._info));
    }
  }

  createFilters(): void {
    if (this._info.type == TimesPicInfo.SMALL) {
      this._glowFilter = new GlowFilter(16777011, 1, 0, 0, 1, 1, true);
      this._glowFilter2 = new GlowFilter(16764006, 1, 0, 0, 1, 1, true);
    }
  }

  createLoadingMc(): void {
    this._loadingMc = ComponentFactory.Instance.creatCustomObject("times.PicLoading");
    switch (this.picMode) {
      case TimesPicBase.SMALL_PIC:
        TimesUtils.setPos(this._loadingMc, "times.SmallPicLoadingMcPos");
        break;
      case TimesPicBase.BIG_PIC:
        TimesUtils.setPos(this._loadingMc, "times.BigPicLoadingMcPos");
        break;
      case TimesPicBase.CONTENT_PIC:
        TimesUtils.setPos(this._loadingMc, "times.ContentPicLoadingMcPos");
    }
    this.addChild(this._loadingMc);
  }

  createWhiteBg(): void {
    if (this._whiteShape == null) {
      this._whiteShape = new Shape();
    }
    this._whiteShape.graphics.clear();
    switch (this.picMode) {
      case TimesPicBase.SMALL_PIC:
        this._whiteShape.graphics.beginFill(16777215, 1);
        this._whiteShape.graphics.drawRect(0, 0, 256, 146);
        this._whiteShape.graphics.endFill();
        break;
      case TimesPicBase.BIG_PIC:
        break;
      case TimesPicBase.CONTENT_PIC:
        this._whiteShape.graphics.beginFill(16777215, 1);
        this._whiteShape.graphics.drawRect(0, 0, 256, 146);
        this._whiteShape.graphics.endFill();
    }
    this.addChildAt(this._whiteShape, 0);
  }

  get picMode(): number {
    if (this._info == null) {
      return TimesPicBase.SMALL_PIC;
    }
    switch (this._info.type) {
      case "small":
        return TimesPicBase.SMALL_PIC;
      case "big":
        return TimesPicBase.BIG_PIC;
      default:
        return TimesPicBase.CONTENT_PIC;
    }
  }

  configMouseInteractive(): void {
    switch (this.picMode) {
      case TimesPicBase.SMALL_PIC:
      case TimesPicBase.BIG_PIC:
        this.buttonMode = true;
        this.mouseChildren = false;
        break;
      case TimesPicBase.CONTENT_PIC:
        this.buttonMode = false;
        if (this._info != null && this._info.fileType == TimesPicBase.SWF) {
          this.mouseChildren = true;
        }
        else {
          this.mouseChildren = false;
        }
    }
  }

  set playEffect(param1: boolean) {
    var updateFilter: Function = null;
    updateFilter = null;
    var value: boolean = param1;
    updateFilter = (): void => {
      this.filters = [this._glowFilter2, this._glowFilter];
    };
    if (value && this._glowFilter && this._glowFilter2) {
      this.y -= 5;
      TweenMax.to(this._glowFilter, 0.45, { "startAt": { "blurX": 0, "blurY": 0, "strength": 1 }, "blurX": 8, "blurY": 8, "strength": 2.5, "yoyo": true, "repeat": -1, "ease": $m(Sine, "easeOut"), "onUpdate": updateFilter });
      TweenMax.to(this._glowFilter2, 0.45, { "startAt": { "blurX": 0, "blurY": 0, "strength": 1 }, "blurX": 15, "blurY": 15, "strength": 2.5, "yoyo": true, "repeat": -1, "ease": $m(Sine, "easeOut"), "onUpdate": updateFilter });
      return;
    }
    if (this._glowFilter && this._glowFilter2) {
      this.y += 5;
      TweenMax.killTweensOf(this._glowFilter);
      TweenMax.killTweensOf(this._glowFilter2);
      this.filters = null;
      return;
    }
  }

  dispose(): void {
    if (this._glowFilter) {
      TweenMax.killTweensOf(this._glowFilter);
    }
    if (this._glowFilter2) {
      TweenMax.killTweensOf(this._glowFilter2);
    }
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__picClick"));
    if (this._whiteShape) {
      if (this._whiteShape.parent) {
        this._whiteShape.parent.removeChild(this._whiteShape);
      }
      this._whiteShape.graphics.clear();
      this._whiteShape = null;
    }
    if (this._loader) {
      this._loader.contentLoaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__onLoadCompleted"));
      this._loader.contentLoaderInfo.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onLoadError"));
      if (this._loader.parent) {
        this._loader.parent.removeChild(this._loader);
      }
      this._loader.contentLoaderInfo.loader.unloadAndStop();
      this._loader = null;
    }
    this.filters = null;
    this._glowFilter = null;
    this._glowFilter2 = null;
    if (this._loadingMc && this._loadingMc.parent) {
      if (this._loadingMc.parent) {
        this._loadingMc.parent.removeChild(this._loadingMc);
      }
      this._loadingMc = null;
    }
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TimesPicBase, "times.view.TimesPicBase", {
  implements: [Disposeable],
  fields(this: TimesPicBase) {
    this._info ??= null;
    this._whiteShape ??= null;
    this._loadingMc ??= null;
    this._loader ??= null;
    this._glowFilter ??= null;
    this._glowFilter2 ??= null;
    this._isSuccess ??= false;
  },
  describe: "a:pic:flash.display::DisplayObject:readonly;a:isSuccess:Boolean:readonly;a:playEffect:Boolean:writeonly",
});
