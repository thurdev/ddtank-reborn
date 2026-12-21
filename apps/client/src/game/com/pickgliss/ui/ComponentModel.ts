// Gerado de `com/pickgliss/ui/ComponentModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, XML, XMLList, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Shader } from "@ddt/flash/display/Shader";
import { ShaderFilter } from "@ddt/flash/filters/ShaderFilter";
import { ComponentFactory } from "./ComponentFactory";
import { ClassUtils } from "../utils/ClassUtils";
import { ObjectUtils } from "../utils/ObjectUtils";
import type { LoaderEvent } from "../loader/LoaderEvent";
import type { BaseLoader } from "../loader/BaseLoader";

export class ComponentModel {
  declare _allTipStyles: string[];
  declare _bitmapSets: Dictionary;
  declare _componentStyle: Dictionary;
  declare _currentComponentSet: XML;
  declare _customObjectStyle: Dictionary;
  declare _loadedComponentSet: string[];
  declare _shaderData: Dictionary;
  declare _styleSets: Dictionary;

  constructor() {
    $init(this);
    this._componentStyle = new Dictionary();
    this._customObjectStyle = new Dictionary();
    this._styleSets = new Dictionary();
    this._allTipStyles = [];
    this._shaderData = new Dictionary();
    this._bitmapSets = new Dictionary();
    this._loadedComponentSet = [];
  }

  get allComponentStyle(): Dictionary {
    return this._componentStyle;
  }

  addBitmapSet(param1: string, param2: XML): void {
    this._bitmapSets.set(param1, param2);
  }

  addComponentSet(param1: XML): void {
    if (this._loadedComponentSet.indexOf(String(param1.attribute("name"))) != -1) {
      return;
    }
    this._currentComponentSet = param1;
    this._loadedComponentSet.push(String(this._currentComponentSet.attribute("name")));
    this.paras();
  }

  get allTipStyles(): string[] {
    return this._allTipStyles;
  }

  getBitmapSet(param1: string): XML {
    return this._bitmapSets.get(param1);
  }

  getComonentStyle(param1: string): XML {
    return this._componentStyle.get(param1);
  }

  getCustomObjectStyle(param1: string): XML {
    return this._customObjectStyle.get(param1);
  }

  getSet(param1: string): any {
    return this._styleSets.get(param1);
  }

  __onShaderLoadComplete(param1: LoaderEvent): void {
    var _loc7_: any[] = null;
    var _loc2_: any = this.findShaderDataByLoader(param1.loader);
    var _loc3_: Shader = new Shader(_loc2_.loader.content);
    var _loc4_: ShaderFilter = new ShaderFilter(_loc3_);
    var _loc5_: any[] = ComponentFactory.parasArgs(String(_loc2_.xml.attribute("paras")));
    var _loc6_: number = 0;
    while (_loc6_ < _loc5_.length) {
      _loc7_ = String(_loc5_[_loc6_]).split(":");
      if (_loc4_.shader.data.hasOwnProperty(_loc7_[0])) {
        _loc4_.shader.data[_loc7_[0]].value = [int(_loc7_[1])];
      }
      _loc6_++;
    }
    this._styleSets.set(String(_loc2_.xml.attribute("shadername")), _loc4_);
  }

  findShaderDataByLoader(param1: BaseLoader): any {
    var _loc2_: any = null;
    for (_loc2_ of $each(this._shaderData)) {
      if (_loc2_.loader == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  paras(): void {
    this.parasSets(this._currentComponentSet.descendants("set"));
    this.parasComponent(this._currentComponentSet.descendants("component"));
    this.parasCustomObject(this._currentComponentSet.descendants("custom"));
    if (this._currentComponentSet.hasOwnProperty("tips")) {
      this.parasTipStyle(this._currentComponentSet.child("tips"));
    }
    if (this._currentComponentSet.child("shaderFilters").length() > 0) {}
    this.parasBitmapDataSets(this._currentComponentSet.descendants("bitmapData"));
    this.parasBitmapSets(this._currentComponentSet.descendants("bitmap"));
  }

  parasBitmapDataSets(param1: XMLList): void {
    var _loc2_: number = 0;
    while (_loc2_ < param1.length()) {
      this._bitmapSets.set(String(param1[_loc2_].attribute("resourceLink")), param1[_loc2_]);
      _loc2_++;
    }
  }

  parasBitmapSets(param1: XMLList): void {
    var _loc2_: number = 0;
    while (_loc2_ < param1.length()) {
      this._bitmapSets.set(String(param1[_loc2_].attribute("resourceLink")), param1[_loc2_]);
      _loc2_++;
    }
  }

  parasComponent(param1: XMLList): void {
    var _loc3_: Error = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length()) {
      if (this._componentStyle.get(String(param1[_loc2_].attribute("stylename"))) != null) {
        throw new Error("样式重名。。。请注意检查!!!!!!!!" + String(param1[_loc2_].attribute("stylename")));
      }
      param1[_loc2_].setAttribute("componentModule", this._currentComponentSet.attribute("name"));
      this._componentStyle.set(String(param1[_loc2_].attribute("stylename")), param1[_loc2_]);
      _loc2_++;
    }
  }

  parasCustomObject(param1: XMLList): void {
    var _loc3_: Error = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length()) {
      if (this._customObjectStyle.get(String(param1[_loc2_].attribute("stylename"))) != null) {
        throw new Error("样式重名。。。请注意检查!!!!!!!!" + String(param1[_loc2_].attribute("stylename")));
      }
      this._customObjectStyle.set(String(param1[_loc2_].attribute("stylename")), param1[_loc2_]);
      _loc2_++;
    }
  }

  parasSets(param1: XMLList): void {
    var _loc2_: number = 0;
    while (_loc2_ < param1.length()) {
      if (String(param1[_loc2_].attribute("type")) == ClassUtils.COLOR_MATIX_FILTER) {
        this._styleSets.set(String(param1[_loc2_].attribute("stylename")), ClassUtils.CreatInstance(String(param1[_loc2_].attribute("type")), [ComponentFactory.parasArgs(String(param1[_loc2_].attribute("args")))]));
      }
      else {
        this._styleSets.set(String(param1[_loc2_].attribute("stylename")), ClassUtils.CreatInstance(String(param1[_loc2_].attribute("type")), ComponentFactory.parasArgs(String(param1[_loc2_].attribute("args")))));
      }
      ObjectUtils.copyPorpertiesByXML(this._styleSets.get(String(param1[_loc2_].attribute("stylename"))), param1[_loc2_]);
      _loc2_++;
    }
  }

  parasTipStyle(param1: XMLList): void {
    var _loc2_: any[] = String(param1[0].attribute("alltips")).split(",");
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if (this._allTipStyles.indexOf(_loc2_[_loc3_]) == -1) {
        this._allTipStyles.push(_loc2_[_loc3_]);
      }
      _loc3_++;
    }
  }

}
$class(ComponentModel, "com.pickgliss.ui.ComponentModel", {
  fields(this: ComponentModel) {
    this._allTipStyles ??= null;
    this._bitmapSets ??= null;
    this._componentStyle ??= null;
    this._currentComponentSet ??= null;
    this._customObjectStyle ??= null;
    this._loadedComponentSet ??= null;
    this._shaderData ??= null;
    this._styleSets ??= null;
  },
  describe: "a:allComponentStyle:flash.utils::Dictionary:readonly;a:allTipStyles:__AS3__.vec::Vector.<String>:readonly",
});
