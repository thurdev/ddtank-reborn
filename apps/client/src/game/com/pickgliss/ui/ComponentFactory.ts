// Gerado de `com/pickgliss/ui/ComponentFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init, XML, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentModel } from "./ComponentModel";
import { ClassUtils } from "../utils/ClassUtils";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { StringUtils } from "../utils/StringUtils";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ComponentSetting } from "./ComponentSetting";
import { ObjectUtils } from "../utils/ObjectUtils";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class ComponentFactory {
  declare _allComponents: Dictionary;
  declare _model: ComponentModel;

  static _instance: ComponentFactory = null;
  static COMPONENT_COUNTER: number = 1;

  constructor(param1: ComponentFactoryEnforcer) {
    $init(this);
    this._model = new ComponentModel();
    this._allComponents = new Dictionary();
    ClassUtils.uiSourceDomain = ApplicationDomain.currentDomain;
  }

  static get Instance(): ComponentFactory {
    if (ComponentFactory._instance == null) {
      ComponentFactory._instance = new ComponentFactory(new ComponentFactoryEnforcer());
    }
    return ComponentFactory._instance;
  }

  static parasArgs(param1: string): any[] {
    var _loc2_: any[] = param1.split(",");
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      StringUtils.trim(_loc2_[_loc3_]);
      _loc3_++;
    }
    return _loc2_;
  }

  creat(param1: string, param2: any[] = null): any {
    var _loc3_: any = undefined;
    if (this._model.getComonentStyle(param1)) {
      _loc3_ = this.creatComponentByStylename(param1);
    }
    else if (this._model.getBitmapSet(param1) || ClassUtils.classIsBitmapData(param1)) {
      _loc3_ = this.creatBitmap(param1);
    }
    else if (this._model.getCustomObjectStyle(param1)) {
      _loc3_ = this.creatCustomObject(param1, param2);
    }
    else {
      _loc3_ = ClassUtils.CreatInstance(param1, param2);
    }
    return _loc3_;
  }

  creatBitmap(param1: string): Bitmap {
    var _loc3_: BitmapData = null;
    var _loc4_: Bitmap = null;
    var _loc2_: XML = this._model.getBitmapSet(param1);
    if (_loc2_ == null) {
      if (!ClassUtils.uiSourceDomain.hasDefinition(param1)) {
        throw new Error("Bitmap:" + param1 + " is Not Found!", { cause: 888 });
      }
      _loc3_ = ClassUtils.CreatInstance(param1, [0, 0]);
      _loc4_ = new Bitmap(_loc3_);
      this._model.addBitmapSet(param1, new XML("<bitmapData resourceLink=\'" + param1 + "\' width=\'" + _loc4_.width + "\' height=\'" + _loc4_.height + "\' />"));
    }
    else {
      if (_loc2_.name().toString() == ComponentSetting.BITMAPDATA_TAG_NAME) {
        _loc3_ = this.creatBitmapData(param1);
        _loc4_ = new Bitmap(_loc3_, "auto", String(_loc2_.attribute("smoothing")) == "true");
      }
      else {
        _loc4_ = ClassUtils.CreatInstance(param1);
      }
      ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_);
    }
    return _loc4_;
  }

  creatBitmapData(param1: string): BitmapData {
    var _loc3_: BitmapData = null;
    var _loc2_: XML = this._model.getBitmapSet(param1);
    if (_loc2_ == null) {
      return ClassUtils.CreatInstance(param1, [0, 0]);
    }
    if (_loc2_.name().toString() == ComponentSetting.BITMAPDATA_TAG_NAME) {
      _loc3_ = ClassUtils.CreatInstance(param1, [int(_loc2_.attribute("width")), int(_loc2_.attribute("height"))]);
    }
    else {
      _loc3_ = ClassUtils.CreatInstance(param1)["btimapData"];
    }
    return _loc3_;
  }

  creatComponentByStylename(param1: string, param2: any[] = null): any {
    var _loc3_: XML = this.getComponentStyle(param1);
    var _loc4_: string = String(_loc3_.attribute("classname"));
    var _loc5_: any = ClassUtils.CreatInstance(_loc4_, param2);
    _loc5_.id = this.componentID;
    this._allComponents.set(_loc5_.id, _loc5_);
    if (ClassUtils.classIsComponent(_loc4_)) {
      _loc5_.beginChanges();
      ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_);
      _loc5_.commitChanges();
    }
    else {
      ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_);
    }
    $dset(_loc5_, "stylename", param1);
    return _loc5_;
  }

  getComponentStyle(param1: string): XML {
    var _loc3_: XML = null;
    var _loc2_: XML = this._model.getComonentStyle(param1);
    while (_loc2_.hasOwnProperty("@parentStyle")) {
      _loc3_ = this._model.getComonentStyle(String(_loc2_.attribute("parentStyle")));
      _loc2_.deleteAttribute("parentStyle");
      ObjectUtils.combineXML(_loc2_, _loc3_);
    }
    return _loc2_;
  }

  getCustomStyle(param1: string): XML {
    var _loc3_: XML = null;
    var _loc2_: XML = this._model.getCustomObjectStyle(param1);
    if (_loc2_ == null) {
      return null;
    }
    while (_loc2_ && _loc2_.hasOwnProperty("@parentStyle")) {
      _loc3_ = this._model.getCustomObjectStyle(String(_loc2_.attribute("parentStyle")));
      _loc2_.deleteAttribute("parentStyle");
      ObjectUtils.combineXML(_loc2_, _loc3_);
    }
    return _loc2_;
  }

  creatCustomObject(param1: string, param2: any[] = null): any {
    var _loc3_: XML = this.getCustomStyle(param1);
    var _loc4_: string = String(_loc3_.attribute("classname"));
    var _loc5_: any = ClassUtils.CreatInstance(_loc4_, param2);
    ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_);
    return _loc5_;
  }

  getComponentByID(param1: number): any {
    param1 |= 0;
    return this._allComponents.get(param1);
  }

  checkAllComponentDispose(param1: any[]): void {
    var _loc6_: XML = null;
    var _loc7_: any = undefined;
    var _loc2_: Dictionary = this._model.allComponentStyle;
    var _loc3_: number = param1.length;
    var _loc4_: number = 1;
    var _loc5_: number = 0;
    while (_loc5_ < param1.length) {
      for (_loc6_ of $each(_loc2_)) {
        if (_loc6_.attribute("componentModule") != null && _loc6_.attribute("componentModule").toString() == param1[_loc5_]) {
          for (_loc7_ of $each(this._allComponents)) {
            if (_loc7_ && _loc7_.stylename == _loc6_.attribute("stylename").toString()) {
              _loc4_++;
            }
          }
        }
      }
      _loc5_++;
    }
  }

  removeComponent(param1: number): void {
    param1 |= 0;
    this._allComponents.delete(param1);
  }

  creatFrameFilters(param1: string): any[] {
    var _loc2_: any[] = ComponentFactory.parasArgs(param1);
    var _loc3_: any[] = [];
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_.length) {
      if (_loc2_[_loc4_] == "null") {
        _loc3_.push(null);
      }
      else {
        _loc3_.push(this.creatFilters(_loc2_[_loc4_]));
      }
      _loc4_++;
    }
    return _loc3_;
  }

  creatFilters(param1: string): any[] {
    var _loc2_: any[] = param1.split("|");
    var _loc3_: any[] = [];
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_.length) {
      _loc3_.push(ComponentFactory.Instance.model.getSet(_loc2_[_loc4_]));
      _loc4_++;
    }
    return _loc3_;
  }

  get model(): ComponentModel {
    return this._model;
  }

  setup(param1: XML): void {
    this._model.addComponentSet(param1);
  }

  get componentID(): number {
    return ComponentFactory.COMPONENT_COUNTER++;
  }

}
$class(ComponentFactory, "com.pickgliss.ui.ComponentFactory", {
  fields(this: ComponentFactory) {
    this._allComponents ??= null;
    this._model ??= null;
  },
  describe: "a:model:com.pickgliss.ui::ComponentModel:readonly;a:componentID:int:readonly",
});

class ComponentFactoryEnforcer {
  constructor() {
    $init(this);
  }

}
$class(ComponentFactoryEnforcer, "com.pickgliss.ui.ComponentFactoryEnforcer");
