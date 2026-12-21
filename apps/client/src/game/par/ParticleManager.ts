// Gerado de `par/ParticleManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, $statics, XML, XMLList } from "@ddt/flash/as3";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { EmitterInfo } from "./emitters/EmitterInfo";
import { Emitter } from "./emitters/Emitter";
import { ParticleInfo } from "./particals/ParticleInfo";
import { AbstractLifeEasing } from "./lifeeasing/AbstractLifeEasing";
import { describeType } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { XLine } from "../road7th/math/XLine";
import { ColorLine } from "../road7th/math/ColorLine";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { ShapeManager } from "./ShapeManager";
import type { ModuleLoader } from "../com/pickgliss/loader/ModuleLoader";

export class ParticleManager {
  declare static list: any[];
  static _ready: boolean = false;
  static readonly PARTICAL_XML_PATH: string = "partical.xml";
  static readonly SHAPE_PATH: string = "shape.swf";
  static readonly PARTICAL_LITE: string = "particallite.xml";
  static readonly SHAPE_LITE: string = "shapelite.swf";
  static Domain: ApplicationDomain = null;

  constructor() {
    $init(this);
  }

  static get ready(): boolean {
    return ParticleManager._ready;
  }

  static addEmitterInfo(param1: EmitterInfo): void {
    ParticleManager.list.push(param1);
  }

  static removeEmitterInfo(param1: EmitterInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < ParticleManager.list.length) {
      if (ParticleManager.list[_loc2_] == param1) {
        ParticleManager.list.splice(_loc2_, 1);
        return;
      }
      _loc2_++;
    }
  }

  static creatEmitter(param1: number): Emitter {
    param1 = +param1;
    var _loc2_: EmitterInfo = null;
    var _loc3_: Emitter = null;
    for (_loc2_ of $each(ParticleManager.list)) {
      if (_loc2_.id == param1) {
        _loc3_ = new Emitter();
        _loc3_.info = _loc2_;
        return _loc3_;
      }
    }
    return null;
  }

  static clear(): void {
    ParticleManager.list = new Array();
    ParticleManager._ready = false;
  }

  static load(param1: XML): void {
    var _loc5_: XML = null;
    var _loc6_: EmitterInfo = null;
    var _loc7_: XMLList = null;
    var _loc8_: XML = null;
    var _loc9_: ParticleInfo = null;
    var _loc10_: XMLList = null;
    var _loc11_: AbstractLifeEasing = null;
    var _loc12_: XML = null;
    var _loc2_: XMLList = param1.descendants("emitter");
    var _loc3_: XML = describeType(new ParticleInfo());
    var _loc4_: XML = describeType(new EmitterInfo());
    for (_loc5_ of $each(_loc2_)) {
      _loc6_ = new EmitterInfo();
      ObjectUtils.copyPorpertiesByXML(_loc6_, _loc5_);
      _loc7_ = _loc5_.child("particle");
      for (_loc8_ of $each(_loc7_)) {
        _loc9_ = new ParticleInfo();
        ObjectUtils.copyPorpertiesByXML(_loc9_, _loc8_);
        _loc10_ = _loc8_.child("easing");
        _loc11_ = new AbstractLifeEasing();
        for (_loc12_ of $each(_loc10_)) {
          if (_loc12_.attribute("name").toString() != "colorLine") {
            _loc11_[String(_loc12_.attribute("name"))].line = XLine.parse(String(_loc12_.attribute("value")));
          }
          else {
            _loc11_.colorLine = new ColorLine();
            _loc11_.colorLine.line = XLine.parse(String(_loc12_.attribute("value")));
          }
        }
        _loc9_.lifeEasing = _loc11_;
        _loc6_.particales.push(_loc9_);
      }
      ParticleManager.list.push(_loc6_);
    }
    ParticleManager._ready = true;
  }

  static initPartical(param1: string, param2: string = null): void {
    var _loc3_: string = null;
    var _loc4_: string = null;
    var _loc5_: BaseLoader = null;
    var _loc6_: ModuleLoader = null;
    if (!ParticleManager._ready && param1 != null) {
      ParticleManager.Domain = new ApplicationDomain();
      _loc3_ = param1 + (param2 == "lite" ? ParticleManager.PARTICAL_LITE : ParticleManager.PARTICAL_XML_PATH);
      _loc4_ = param1 + (param2 == "lite" ? ParticleManager.SHAPE_LITE : ParticleManager.SHAPE_PATH);
      _loc5_ = LoaderManager.Instance.creatLoader(_loc3_, BaseLoader.TEXT_LOADER);
      _loc5_.addEventListener(LoaderEvent.COMPLETE, $m(ParticleManager, "__loadComplete"));
      LoaderManager.Instance.startLoad(_loc5_);
      _loc6_ = LoaderManager.Instance.creatLoader(_loc4_, BaseLoader.MODULE_LOADER, null, "GET", ParticleManager.Domain);
      _loc6_.addEventListener(LoaderEvent.COMPLETE, $m(ParticleManager, "__onShapeLoadComplete"));
      LoaderManager.Instance.startLoad(_loc6_);
    }
  }

  static __onShapeLoadComplete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(ParticleManager, "__onShapeLoadComplete"));
    ShapeManager.setup();
  }

  static __loadComplete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(ParticleManager, "__loadComplete"));
    try {
      ParticleManager.load(new XML(param1.loader.content));
      return;
    } catch (err: any) {
      return;
    }
  }

  static save(): XML {
    var _loc2_: EmitterInfo = null;
    var _loc3_: XML = null;
    var _loc4_: ParticleInfo = null;
    var _loc5_: XML = null;
    var _loc1_: XML = new XML("<list></list>");
    for (_loc2_ of $each(ParticleManager.list)) {
      _loc3_ = ObjectUtils.encode("emitter", _loc2_);
      for (_loc4_ of $each(_loc2_.particales)) {
        _loc5_ = ObjectUtils.encode("particle", _loc4_);
        _loc5_.appendChild(ParticleManager.encodeXLine("vLine", _loc4_.lifeEasing.vLine));
        _loc5_.appendChild(ParticleManager.encodeXLine("rvLine", _loc4_.lifeEasing.rvLine));
        _loc5_.appendChild(ParticleManager.encodeXLine("spLine", _loc4_.lifeEasing.spLine));
        _loc5_.appendChild(ParticleManager.encodeXLine("sizeLine", _loc4_.lifeEasing.sizeLine));
        _loc5_.appendChild(ParticleManager.encodeXLine("weightLine", _loc4_.lifeEasing.weightLine));
        _loc5_.appendChild(ParticleManager.encodeXLine("alphaLine", _loc4_.lifeEasing.alphaLine));
        if (_loc4_.lifeEasing.colorLine) {
          _loc5_.appendChild(ParticleManager.encodeXLine("colorLine", _loc4_.lifeEasing.colorLine));
        }
        _loc3_.appendChild(_loc5_);
      }
      _loc1_.appendChild(_loc3_);
    }
    return _loc1_;
  }

  static encodeXLine(param1: string, param2: XLine): XML {
    return new XML("<easing name=\"" + param1 + "\" value=\"" + XLine.ToString(param2.line) + "\" />");
  }

}
$class(ParticleManager, "par.ParticleManager");
$statics(ParticleManager, ["list"], () => {
  ParticleManager.list = new Array();
});
