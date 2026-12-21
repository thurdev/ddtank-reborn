// Gerado de `im/IMFriendPhotoCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Loader } from "@ddt/flash/display/Loader";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { Shape } from "@ddt/flash/display/Shape";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PathManager } from "../ddt/manager/PathManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { DesktopManager } from "../ddt/manager/DesktopManager";
import { navigateToURL } from "@ddt/flash/net/functions";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { LoadPlayerWebsiteInfoAnalyze } from "../ddt/data/analyze/LoadPlayerWebsiteInfoAnalyze";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";

export class IMFriendPhotoCell extends Sprite {
  declare _load: Loader;
  declare _url: URLRequest;
  declare _websiteInfo: Dictionary;
  declare _photoFrame: Bitmap;
  declare _mask: Shape;
  declare _name: FilterFrameText;
  declare _loaderContext: LoaderContext;

  constructor() {
    super();
    $init(this);
    this.buttonMode = false;
    this._load = new Loader();
    this._load.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__loadCompleteHandler"));
    this._load.contentLoaderInfo.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loadIoErrorHandler"));
    this._loaderContext = new LoaderContext(true);
    this._photoFrame = ComponentFactory.Instance.creatBitmap("asset.playerTip.PhotoFrame");
    this._name = ComponentFactory.Instance.creatComponentByStylename("playerTip.PhotoNameTxt");
    this.addChild(this._name);
    this._mask = new Shape();
    this._mask.graphics.beginFill(0, 0);
    this._mask.graphics.drawRect(0, 0, 54, 55);
    this._mask.graphics.endFill();
    if (PathManager.CommnuntyMicroBlog() && PathManager.CommnuntySinaSecondMicroBlog()) {
      this.buttonMode = true;
      this.addEvents();
    }
  }

  addEvents(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__photoClick"));
  }

  __photoClick(param1: MouseEvent): void {
    var _loc2_: string = null;
    if (this._websiteInfo.get("personWeb") != null) {
      SoundManager.instance.play("008");
      if (ExternalInterface.available && !DesktopManager.Instance.isDesktop) {
        _loc2_ = "function redict () {window.open(\"" + this._websiteInfo.get("personWeb") + "\", \"_blank\")}";
        ExternalInterface.call(_loc2_);
      }
      else {
        navigateToURL(new URLRequest(encodeURI(this._websiteInfo.get("personWeb"))), "_blank");
      }
    }
  }

  set userID(param1: string) {
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoaderOriginal(PathManager.solveWebPlayerInfoPath(param1), BaseLoader.REQUEST_LOADER);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.LoadingBuddyListFailure");
    _loc2_.analyzer = new LoadPlayerWebsiteInfoAnalyze($m(this, "__returnWebSiteInfoHandler"));
    LoaderManager.Instance.startLoad(_loc2_);
    if (this._name) {
      this._name.text = "";
    }
  }

  __returnWebSiteInfoHandler(param1: LoadPlayerWebsiteInfoAnalyze): void {
    this._websiteInfo = param1.info;
    if (this._websiteInfo.get("tinyHeadUrl") != null && this._websiteInfo.get("tinyHeadUrl") != "") {
      this.loadImage(this._websiteInfo.get("tinyHeadUrl"));
    }
    if (this._websiteInfo.get("userName") != null && this._websiteInfo.get("userName")) {
      if (this._name) {
        this._name.text = this._websiteInfo.get("userName");
      }
    }
  }

  loadImage(param1: string): void {
    this._url = new URLRequest(param1);
    this._load.load(this._url, this._loaderContext);
  }

  __loadCompleteHandler(param1: Event): void {
    this.addChild(this._load.content);
    this._load.content.x = 4;
    this._load.content.y = 5;
    this._load.content.mask = this._mask;
    this.addChild(this._photoFrame);
    this.addChild(this._mask);
  }

  clearSprite(): void {
    while (this.numChildren) {
      this.removeChildAt(0);
    }
    this.graphics.clear();
  }

  __loadIoErrorHandler(param1: IOErrorEvent): void {
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__photoClick"));
    if (this._load && this._load.contentLoaderInfo) {
      this._load.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__loadCompleteHandler"));
      this._load.contentLoaderInfo.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loadIoErrorHandler"));
    }
    if (this._mask && this._mask.parent) {
      this._mask.graphics.clear();
      this._mask.parent.removeChild(this._mask);
    }
    this._mask = null;
    this.clearSprite();
    if (this._name) {
      this._name.dispose();
      this._name = null;
    }
    if (this._photoFrame && this._photoFrame.parent) {
      this._photoFrame.parent.removeChild(this._photoFrame);
    }
    this._photoFrame = null;
    this._url = null;
    this._load = null;
    this._loaderContext = null;
    this._websiteInfo = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(IMFriendPhotoCell, "im.IMFriendPhotoCell", {
  fields(this: IMFriendPhotoCell) {
    this._load ??= null;
    this._url ??= null;
    this._websiteInfo ??= null;
    this._photoFrame ??= null;
    this._mask ??= null;
    this._name ??= null;
    this._loaderContext ??= null;
  },
  describe: "a:userID:String:writeonly",
});
