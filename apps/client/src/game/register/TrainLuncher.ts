// Gerado de `register/TrainLuncher.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class, XML, int, trace } from "@ddt/flash/as3";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { Loader } from "@ddt/flash/display/Loader";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { SecurityErrorEvent } from "@ddt/flash/events/SecurityErrorEvent";
import { getTimer, getDefinitionByName } from "@ddt/flash/utils/functions";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { RegisterState } from "./RegisterState";
import { ProgressEvent } from "@ddt/flash/events/ProgressEvent";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { ComponentSetting } from "../com/pickgliss/ui/ComponentSetting";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { LoaderInfo } from "@ddt/flash/display/LoaderInfo";
import { GameLuncher } from "./GameLuncher";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class TrainLuncher {
  declare _stage: DisplayObjectContainer;
  declare _config: XML;
  declare _nickname: string;
  declare _sex: string;
  declare _trainLoader: Loader;
  declare _trainDomain: ApplicationDomain;
  declare SmallLoading: any;
  declare _train: any;
  declare _loadTime: number;
  declare _loadComplete: boolean;
  declare _startLunch: boolean;
  declare _startLoad: boolean;
  declare dataLoader: URLLoader;
  declare _flashSite: string;
  declare _backup: string;
  declare _isSecondLoad: boolean;

  static EnterGameMode: number = 1;
  static readonly TrainDefinition: string = "road7th.Trainer";
  static TrainPath: string = "3.png";
  static readonly LoginProgress: number = 0;
  static readonly RegisterProgress: number = 0;
  static readonly TrainCoreProgress: number = 10;
  static readonly TrainerPercent: number = 34;
  static readonly ResterPercent: number = 36;
  static readonly TrainProgress: number = 30;

  constructor() {
    $init(this);
  }

  startLoad(config: XML): void {
    this._config = config;
    this._startLoad = true;
    this._flashSite = String(this._config.child("FLASHSITE").attribute("value"));
    this._backup = String(this._config.child("BACKUP_FLASHSITE").attribute("value"));
    TrainLuncher.TrainPath = this._config.child("FLASHSITE").attribute("value") + TrainLuncher.TrainPath + "?rn=" + Math.random();
    this.dataLoader = new URLLoader();
    this.dataLoader.dataFormat = URLLoaderDataFormat.BINARY;
    this.dataLoader.addEventListener(Event.COMPLETE, $m(this, "__trainDataComplete"));
    this.dataLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loaderError"));
    this.dataLoader.addEventListener(SecurityErrorEvent.SECURITY_ERROR, $m(this, "__loaderError"));
    this._loadTime = getTimer();
    this.dataLoader.load(new URLRequest(TrainLuncher.TrainPath));
  }

  lunch(stage: DisplayObjectContainer, config: XML, nickname: string, sex: string): void {
    this._startLunch = true;
    this.SmallLoading = getDefinitionByName(RegisterState.SmallLoadingDefinition);
    this._stage = stage;
    this._config = config;
    this._nickname = nickname;
    this._sex = sex;
    if (!this._startLoad) {
      this.startLoad(this._config);
      this.dataLoader.addEventListener(ProgressEvent.PROGRESS, $m(this, "__trainProgress"));
      this.SmallLoading.Instance.show(false, true);
    }
    else if (this._loadComplete) {
      this._train.lunch(this._stage, this._config, this.SmallLoading, this._nickname, this._sex, TrainLuncher.TrainProgress, $m(this, "loadComplete"), $m(this, "trainComplete"), this._loadTime, null, TrainLuncher.EnterGameMode);
    }
    else {
      this.dataLoader.addEventListener(ProgressEvent.PROGRESS, $m(this, "__trainProgress"));
      this.SmallLoading.Instance.show(false, true);
    }
  }

  dataloaderRemoveEvent(): void {
    this.dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__trainDataComplete"));
    this.dataLoader.removeEventListener(ProgressEvent.PROGRESS, $m(this, "__trainProgress"));
    this.dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loaderError"));
    this.dataLoader.removeEventListener(SecurityErrorEvent.SECURITY_ERROR, $m(this, "__loaderError"));
  }

  __trainDataComplete(event: Event): void {
    var bytes: ByteArray = (this.dataLoader.data as ByteArray);
    this.analyMd5(bytes);
  }

  analyMd5(content: ByteArray): void {
    var temp: ByteArray = null;
    this.loadContent(content);
    return;
    if (Boolean(ComponentSetting.md5Dic["3.png"]) || this.hasHead(content)) {
      if (this.compareMD5(content)) {
        temp = new ByteArray();
        content.position = 37;
        content.readBytes(temp);
        this.loadContent(temp);
      }
      else {
        if (this._isSecondLoad) {
          if (ExternalInterface.available) {
            ExternalInterface.call("alert", TrainLuncher.TrainPath + ":is old");
          }
        }
        else {
          TrainLuncher.TrainPath = TrainLuncher.TrainPath.replace(this._flashSite, this._backup);
          this.dataLoader.load(new URLRequest(TrainLuncher.TrainPath));
        }
        this._isSecondLoad = true;
      }
    }
    else {
      this.loadContent(content);
    }
  }

  compareMD5(temp: ByteArray): boolean {
    var source: number = 0;
    var target: number = 0;
    var md5Bytes: ByteArray = new ByteArray();
    md5Bytes.writeUTFBytes(ComponentSetting.md5Dic["3.png"]);
    md5Bytes.position = 0;
    temp.position = 5;
    while (md5Bytes.bytesAvailable > 0) {
      source = md5Bytes.readByte();
      target = temp.readByte();
      if (source != target) {
        return false;
      }
    }
    return true;
  }

  hasHead(temp: ByteArray): boolean {
    var source: number = 0;
    var target: number = 0;
    var road7Byte: ByteArray = new ByteArray();
    road7Byte.writeUTFBytes(ComponentSetting.swf_head);
    road7Byte.position = 0;
    temp.position = 0;
    while (road7Byte.bytesAvailable > 0) {
      source = road7Byte.readByte();
      target = temp.readByte();
      if (source != target) {
        return false;
      }
    }
    return true;
  }

  loadContent(bytes: ByteArray): void {
    this.dataloaderRemoveEvent();
    this._trainLoader = new Loader();
    this._trainLoader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__trainComplete"));
    this._trainLoader.loadBytes(bytes, new LoaderContext(false, this._trainDomain));
  }

  __loaderError(event: Event): void {
    trace("train_loadererror:" + event);
  }

  __trainProgress(event: ProgressEvent): void {
    if (RegisterState.HAS_REGISTERED) {
      this.SmallLoading.Instance.progress = int(event.bytesLoaded / event.bytesTotal * TrainLuncher.TrainerPercent) + TrainLuncher.ResterPercent;
    }
    else {
      this.SmallLoading.Instance.progress = int(event.bytesLoaded / event.bytesTotal * TrainLuncher.TrainCoreProgress) + TrainLuncher.LoginProgress + TrainLuncher.RegisterProgress;
    }
  }

  __trainComplete(event: Event): void {
    this._loadComplete = true;
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__trainComplete"));
    var trainClass: any = $as(this._trainDomain.getDefinition(TrainLuncher.TrainDefinition), "Class");
    this._train = new trainClass();
    this._loadTime = getTimer() - this._loadTime;
    if (this._startLunch) {
      this._train.lunch(this._stage, this._config, this.SmallLoading, this._nickname, this._sex, TrainLuncher.TrainProgress, $m(this, "loadComplete"), $m(this, "trainComplete"), this._loadTime, ComponentSetting.md5Dic, TrainLuncher.EnterGameMode);
    }
    else {
      this._train.startLoad(this._config, ComponentSetting.md5Dic, TrainLuncher.EnterGameMode);
    }
  }

  loadComplete(): void {
    GameLuncher.loadCore();
  }

  trainComplete(): void {
    GameLuncher.lunch();
    this.dispose();
  }

  dispose(): void {
    if (this._train != null) {
      this._train.dispose();
    }
    this._train = null;
    this._trainLoader.unloadAndStop();
    this._trainLoader = null;
    this._trainDomain = null;
    this._stage = null;
    this._config = null;
    this._nickname = null;
    this._sex = null;
    TrainLuncher.TrainPath = null;
  }

}
$class(TrainLuncher, "register.TrainLuncher", {
  implements: [Disposeable],
  fields(this: TrainLuncher) {
    this._stage ??= null;
    this._config ??= null;
    this._nickname ??= null;
    this._sex ??= null;
    this._trainLoader ??= null;
    this._trainDomain = ApplicationDomain.currentDomain;
    this.SmallLoading ??= undefined;
    this._train ??= undefined;
    this._loadTime ??= 0;
    this._loadComplete = false;
    this._startLunch = false;
    this._startLoad = false;
    this.dataLoader ??= null;
    this._flashSite ??= null;
    this._backup ??= null;
    this._isSecondLoad = false;
  },
});
