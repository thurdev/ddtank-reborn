// Gerado de `com/pickgliss/loader/BaseLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { getTimer } from "@ddt/flash/utils/functions";
import { Event } from "@ddt/flash/events/Event";
import { LoaderEvent } from "./LoaderEvent";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { ProgressEvent } from "@ddt/flash/events/ProgressEvent";
import { HTTPStatusEvent } from "@ddt/flash/events/HTTPStatusEvent";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { DataAnalyzer } from "./DataAnalyzer";
import type { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class BaseLoader extends EventDispatcher {
  declare loadCompleteMessage: string;
  declare loadErrorMessage: string;
  declare loadProgressMessage: string;
  declare _args: URLVariables;
  declare _id: number;
  declare _isComplete: boolean;
  declare _isSuccess: boolean;
  declare _loader: URLLoader;
  declare _progress: number;
  declare _request: URLRequest;
  declare _url: string;
  declare _isLoading: boolean;
  declare _requestMethod: string;
  declare _currentLoadPath: string;
  declare _currentTryTime: number;
  declare _starTime: number;
  declare analyzer: DataAnalyzer;
  declare domain: ApplicationDomain;

  static readonly BITMAP_LOADER: number = 0;
  static readonly BYTE_LOADER: number = 3;
  static readonly DISPLAY_LOADER: number = 1;
  static readonly TEXT_LOADER: number = 2;
  static readonly MODULE_LOADER: number = 4;
  static readonly COMPRESS_TEXT_LOADER: number = 5;
  static readonly REQUEST_LOADER: number = 6;
  static readonly COMPRESS_REQUEST_LOADER: number = 7;
  static readonly TRY_LOAD_TIMES: number = 3;

  constructor(param1: number, param2: string, param3: URLVariables = null, param4: string = "GET") {
    param1 |= 0;
    super();
    $init(this);
    this._url = param2;
    this._args = param3;
    this._id = param1;
    this._loader = new URLLoader();
    this._requestMethod = param4;
  }

  get args(): URLVariables {
    return this._args;
  }

  get content(): any {
    return this._loader.data;
  }

  getFilePathFromExternal(): void {
    ExternalInterface.call("ExternalLoadStart", this._id, this._url);
  }

  get id(): number {
    return this._id;
  }

  get isComplete(): boolean {
    return this._isComplete;
  }

  get isSuccess(): boolean {
    return this._isSuccess;
  }

  unload(): void {
    this._loader.close();
  }

  loadFromExternal(param1: string): void {
    this.startLoad(param1);
  }

  loadFromBytes(param1: ByteArray): void {
    this._starTime = getTimer();
  }

  loadFromWeb(): void {
    this.startLoad(this._url);
  }

  get progress(): number {
    return this._progress;
  }

  get type(): number {
    return BaseLoader.BYTE_LOADER;
  }

  get url(): string {
    return this._url;
  }

  set url(param1: string) {
    this._url = param1;
  }

  get isLoading(): boolean {
    return this._isLoading;
  }

  set isLoading(param1: boolean) {
    this._isLoading = param1;
  }

  __onDataLoadComplete(param1: Event): void {
    this.removeEvent();
    this._loader.close();
    this.fireCompleteEvent();
  }

  fireCompleteEvent(): void {
    this._progress = 1;
    this.dispatchEvent(new LoaderEvent(LoaderEvent.PROGRESS, this));
    this._isSuccess = true;
    this._isComplete = true;
    this._isLoading = false;
    this.domain = null;
    this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE, this));
  }

  __onIOError(param1: IOErrorEvent): void {
    this.onLoadError();
  }

  __onProgress(param1: ProgressEvent): void {
    this._progress = param1.bytesLoaded / param1.bytesTotal;
    if (this.loadProgressMessage) {
      this.loadProgressMessage = this.loadProgressMessage.replace("{progress}", String(Math.round(this._progress * 100)));
    }
    this.dispatchEvent(new LoaderEvent(LoaderEvent.PROGRESS, this));
  }

  __onStatus(param1: HTTPStatusEvent): void {
    if (param1.status > 399) {
      this.onLoadError();
    }
  }

  addEvent(): void {
    this._loader.addEventListener(Event.COMPLETE, $m(this, "__onDataLoadComplete"));
    this._loader.addEventListener(ProgressEvent.PROGRESS, $m(this, "__onProgress"));
    this._loader.addEventListener(HTTPStatusEvent.HTTP_STATUS, $m(this, "__onStatus"));
    this._loader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onIOError"));
  }

  getLoadDataFormat(): string {
    return URLLoaderDataFormat.BINARY;
  }

  onLoadError(): void {
    if (this._currentTryTime < BaseLoader.TRY_LOAD_TIMES) {
      ++this._currentTryTime;
      this._isLoading = false;
      this.startLoad(this._currentLoadPath);
    }
    else {
      this.removeEvent();
      this._loader.close();
      this._isComplete = true;
      this._isLoading = false;
      this._isSuccess = false;
      this.dispatchEvent(new LoaderEvent(LoaderEvent.LOAD_ERROR, this));
      this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE, this));
    }
  }

  fireErrorEvent(): void {
    this.dispatchEvent(new LoaderEvent(LoaderEvent.LOAD_ERROR, this));
  }

  removeEvent(): void {
    this._loader.removeEventListener(Event.COMPLETE, $m(this, "__onDataLoadComplete"));
    this._loader.removeEventListener(ProgressEvent.PROGRESS, $m(this, "__onProgress"));
    this._loader.removeEventListener(HTTPStatusEvent.HTTP_STATUS, $m(this, "__onStatus"));
    this._loader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onIOError"));
  }

  startLoad(param1: string): void {
    if (this._isLoading) {
      return;
    }
    this.addEvent();
    this._currentLoadPath = param1;
    this._loader.dataFormat = this.getLoadDataFormat();
    this._request = new URLRequest(param1);
    this._request.method = this._requestMethod;
    this._request.data = this._args;
    this._isLoading = true;
    this._loader.load(this._request);
    this._starTime = getTimer();
  }

}
$class(BaseLoader, "com.pickgliss.loader.BaseLoader", {
  fields(this: BaseLoader) {
    this.loadCompleteMessage ??= null;
    this.loadErrorMessage ??= null;
    this.loadProgressMessage ??= null;
    this._args ??= null;
    this._id ??= 0;
    this._isComplete ??= false;
    this._isSuccess ??= false;
    this._loader ??= null;
    this._progress = 0;
    this._request ??= null;
    this._url ??= null;
    this._isLoading ??= false;
    this._requestMethod ??= null;
    this._currentLoadPath ??= null;
    this._currentTryTime = 0;
    this._starTime ??= 0;
    this.analyzer ??= null;
    this.domain ??= null;
  },
  describe: "v:loadCompleteMessage:String;v:loadErrorMessage:String;v:loadProgressMessage:String;v:analyzer:com.pickgliss.loader::DataAnalyzer;v:domain:flash.system::ApplicationDomain;a:args:flash.net::URLVariables:readonly;a:content:*:readonly;a:id:int:readonly;a:isComplete:Boolean:readonly;a:isSuccess:Boolean:readonly;a:progress:Number:readonly;a:type:int:readonly;a:url:String:readwrite;a:isLoading:Boolean:readwrite",
});
