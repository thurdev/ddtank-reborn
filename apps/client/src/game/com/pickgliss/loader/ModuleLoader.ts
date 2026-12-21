// Gerado de `com/pickgliss/loader/ModuleLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { DisplayLoader } from "./DisplayLoader";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { getDefinitionByName, getTimer } from "@ddt/flash/utils/functions";
import { Event } from "@ddt/flash/events/Event";
import { LoaderSavingManager } from "./LoaderSavingManager";
import { ComponentSetting } from "../ui/ComponentSetting";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { BaseLoader } from "./BaseLoader";
import type { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";

export class ModuleLoader extends DisplayLoader {
  declare _isEqual: boolean;
  declare _name: string;
  declare _isSecondLoad: boolean;

  constructor(param1: number, param2: string, param3: ApplicationDomain) {
    param1 |= 0;
    super(param1, param2);
    this.domain = param3;
  }

  static decry(param1: ByteArray): ByteArray {
    return param1;
  }

  static getDefinition(param1: string): any {
    return getDefinitionByName(param1);
  }

  static hasDefinition(param1: string): boolean {
    return DisplayLoader.Context.applicationDomain.hasDefinition(param1);
  }

  loadFromBytes(param1: ByteArray): void {
    this._starTime = getTimer();
    this._displayLoader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__onContentLoadComplete"));
    this.analyMd5(param1);
  }

  __onDataLoadComplete(param1: Event): void {
    this._loader.close();
    this._displayLoader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__onContentLoadComplete"));
    if (this._loader.data.length == 0) {
      return;
    }
    var _loc2_: ByteArray = this._loader.data;
    LoaderSavingManager.cacheFile(this._url, _loc2_, false);
    this.analyMd5(_loc2_);
  }

  analyMd5(param1: ByteArray): void {
    this.handleModule(param1);
    return;
    var _loc3_: ByteArray = null;
    var _loc2_: string = this.getName();
    if (ComponentSetting.USEMD5 && (ComponentSetting.md5Dic[_loc2_] || this.hasHead(param1))) {
      if (this.compareMD5(param1, _loc2_)) {
        _loc3_ = new ByteArray();
        param1.position = 37;
        param1.readBytes(_loc3_);
        this.handleModule(_loc3_);
      }
      else {
        if (this._isSecondLoad) {
          if (ExternalInterface.available) {
            ExternalInterface.call("alert", this._currentLoadPath + ":is old");
          }
        }
        else {
          this._url = this._url.replace(ComponentSetting.FLASHSITE, ComponentSetting.BACKUP_FLASHSITE);
          this._isLoading = false;
          this.startLoad(this._url);
        }
        this._isSecondLoad = true;
      }
    }
    else {
      this.handleModule(param1);
    }
  }

  getName(): string {
    var _loc1_: string = "";
    var _loc2_: number = 0;
    while (_loc2_ < ComponentSetting.MD5_OBJECT.length) {
      if (this._url.indexOf(ComponentSetting.MD5_OBJECT[_loc2_]) != -1) {
        _loc1_ = this._url.substring(this._url.lastIndexOf("/") + 1, this._url.indexOf(ComponentSetting.MD5_OBJECT[_loc2_]) + ComponentSetting.MD5_OBJECT[_loc2_].length);
      }
      _loc2_++;
    }
    return _loc1_.toLowerCase();
  }

  compareMD5(param1: ByteArray, param2: string): boolean {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc3_: ByteArray = new ByteArray();
    _loc3_.writeUTFBytes(ComponentSetting.md5Dic[param2]);
    _loc3_.position = 0;
    param1.position = 5;
    while (_loc3_.bytesAvailable > 0) {
      _loc4_ = _loc3_.readByte();
      _loc5_ = param1.readByte();
      if (_loc4_ != _loc5_) {
        return false;
      }
    }
    return true;
  }

  hasHead(param1: ByteArray): boolean {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc2_: ByteArray = new ByteArray();
    _loc2_.writeUTFBytes(ComponentSetting.swf_head);
    _loc2_.position = 0;
    param1.position = 0;
    while (_loc2_.bytesAvailable > 0) {
      _loc3_ = _loc2_.readByte();
      _loc4_ = param1.readByte();
      if (_loc3_ != _loc4_) {
        return false;
      }
    }
    return true;
  }

  handleModule(param1: ByteArray): void {
    param1.position = 0;
    if (param1.$get(0) != 67 || param1.$get(1) != 87 || param1.$get(2) != 83) {
      param1 = ModuleLoader.decry(param1);
    }
    if (this.domain != null) {
      this._displayLoader.loadBytes(param1, new LoaderContext(false, this.domain));
    }
    else {
      this._displayLoader.loadBytes(param1, DisplayLoader.Context);
    }
  }

  get type(): number {
    return BaseLoader.MODULE_LOADER;
  }

}
$class(ModuleLoader, "com.pickgliss.loader.ModuleLoader", {
  fields(this: ModuleLoader) {
    this._isEqual ??= false;
    this._name ??= null;
    this._isSecondLoad = false;
  },
  describe: "a:type:int:readonly",
});
