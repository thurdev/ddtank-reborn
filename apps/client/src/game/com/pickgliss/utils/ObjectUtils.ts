// Gerado de `com/pickgliss/utils/ObjectUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, $is, $keys, XML, XMLList } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Disposeable } from "../ui/core/Disposeable";
import { getQualifiedClassName, describeType } from "@ddt/flash/utils/functions";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class ObjectUtils {
  static _copyAbleTypes: string[] = null;
  static _descriptOjbXMLs: Dictionary = null;

  constructor() {
    $init(this);
  }

  static cloneSimpleObject(param1: any): any {
    var _loc2_: ByteArray = new ByteArray();
    _loc2_.writeObject(param1);
    _loc2_.position = 0;
    return _loc2_.readObject();
  }

  static copyPorpertiesByXML(param1: any, param2: XML): void {
    var item: XML = null;
    var propname: string = null;
    var value: string = null;
    var object: any = param1;
    var data: XML = param2;
    var attr: XMLList = data.attributes();
    for (item of $each(attr)) {
      propname = item.name().toString();
      if (object.hasOwnProperty(propname)) {
        try {
          value = item.toString();
          if (value == "false") {
            $dset(object, propname, false);
          }
          else {
            $dset(object, propname, value);
          }
        } catch (e: any) {
          continue;
        }
      }
    }
  }

  static copyProperties(param1: any, param2: any): void {
    var _loc4_: XMLList = null;
    var _loc6_: XML = null;
    var _loc7_: XML = null;
    var _loc8_: string = null;
    var _loc9_: string = null;
    var _loc10_: string = null;
    var _loc11_: string = null;
    if (ObjectUtils._descriptOjbXMLs == null) {
      ObjectUtils._descriptOjbXMLs = new Dictionary();
    }
    var _loc3_: string[] = ObjectUtils.getCopyAbleType();
    var _loc5_: XML = ObjectUtils.describeTypeSave(param2);
    _loc4_ = _loc5_.child("variable");
    for (_loc6_ of $each(_loc4_)) {
      _loc8_ = String(_loc6_.attribute("type"));
      if (_loc3_.indexOf(_loc8_) != -1) {
        _loc9_ = String(_loc6_.attribute("name"));
        if (param1.hasOwnProperty(_loc9_)) {
          $dset(param1, _loc9_, param2[_loc9_]);
        }
      }
    }
    _loc4_ = _loc5_.child("accessor");
    for (_loc7_ of $each(_loc4_)) {
      _loc10_ = String(_loc7_.attribute("type"));
      if (_loc3_.indexOf(_loc10_) != -1) {
        _loc11_ = String(_loc7_.attribute("name"));
        try {
          $dset(param1, _loc11_, param2[_loc11_]);
        } catch (err: any) {
        }
      }
    }
  }

  static disposeAllChildren(param1: DisplayObjectContainer): void {
    var _loc2_: DisplayObject = null;
    if (param1 == null) {
      return;
    }
    while (param1.numChildren > 0) {
      _loc2_ = param1.getChildAt(0);
      ObjectUtils.disposeObject(_loc2_);
    }
  }

  static removeChildAllChildren(param1: DisplayObjectContainer): void {
    while (param1.numChildren > 0) {
      param1.removeChildAt(0);
    }
  }

  static disposeObject(param1: any): void {
    var _loc2_: DisplayObject = null;
    var _loc3_: Bitmap = null;
    var _loc4_: BitmapData = null;
    var _loc5_: DisplayObject = null;
    if (param1 == null) {
      return;
    }
    if ($is(param1, Disposeable)) {
      if ($is(param1, DisplayObject)) {
        _loc2_ = $as(param1, DisplayObject);
        if (_loc2_.parent) {
          _loc2_.parent.removeChild(_loc2_);
        }
      }
      (param1 as Disposeable).dispose();
    }
    else if ($is(param1, Bitmap)) {
      _loc3_ = (param1 as Bitmap);
      if (_loc3_.parent) {
        _loc3_.parent.removeChild(_loc3_);
      }
      _loc3_.bitmapData.dispose();
    }
    else if ($is(param1, BitmapData)) {
      _loc4_ = (param1 as BitmapData);
      _loc4_.dispose();
    }
    else if ($is(param1, DisplayObject)) {
      _loc5_ = (param1 as DisplayObject);
      if (_loc5_.parent) {
        _loc5_.parent.removeChild(_loc5_);
      }
    }
  }

  static getCopyAbleType(): string[] {
    if (ObjectUtils._copyAbleTypes == null) {
      ObjectUtils._copyAbleTypes = [];
      ObjectUtils._copyAbleTypes.push("int");
      ObjectUtils._copyAbleTypes.push("uint");
      ObjectUtils._copyAbleTypes.push("String");
      ObjectUtils._copyAbleTypes.push("Boolean");
      ObjectUtils._copyAbleTypes.push("Number");
    }
    return ObjectUtils._copyAbleTypes;
  }

  static describeTypeSave(param1: any): XML {
    var _loc2_: XML = null;
    var _loc3_: string = getQualifiedClassName(param1);
    if (ObjectUtils._descriptOjbXMLs.get(_loc3_) != null) {
      _loc2_ = ObjectUtils._descriptOjbXMLs.get(_loc3_);
    }
    else {
      _loc2_ = describeType(param1);
      ObjectUtils._descriptOjbXMLs.set(_loc3_, _loc2_);
    }
    return _loc2_;
  }

  static encode(param1: string, param2: any): XML {
    var value: any = null;
    var key: string = null;
    var v: XML = null;
    var node: string = param1;
    var object: any = param2;
    var temp: string = "<" + node + " ";
    var classInfo: XML = ObjectUtils.describeTypeSave(object);
    if (classInfo.attribute("name").toString() == "Object") {
      for (key of $keys(object)) {
        value = object[key];
        if (!($is(value, "Function"))) {
          temp += ObjectUtils.encodingProperty(key, value);
        }
      }
    }
    else {
      for (v of $each(classInfo.descendants("*").filter(($filterItem: any) => $filterItem.name() == "variable" || $filterItem.name() == "accessor"))) {
        temp += ObjectUtils.encodingProperty(v.attribute("name").toString(), object[v.attribute("name").toString()]);
      }
    }
    temp += "/>";
    return new XML(temp);
  }

  static encodingProperty(param1: string, param2: any): string {
    if ($is(param2, "Array")) {
      return "";
    }
    return ObjectUtils.escapeString(param1) + "=\"" + String(param2) + "\" ";
  }

  static escapeString(param1: string): string {
    var _loc3_: string = null;
    var _loc6_: string = null;
    var _loc7_: string = null;
    var _loc2_: string = "";
    var _loc4_: number = param1.length;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc3_ = param1.charAt(_loc5_);
      switch (_loc3_) {
        case "\"":
          _loc2_ += "\\\"";
          break;
        case "/":
          _loc2_ += "\\/";
          break;
        case "\\":
          _loc2_ += "\\\\";
          break;
        case "\b":
          _loc2_ += "\\b";
          break;
        case "\f":
          _loc2_ += "\\f";
          break;
        case "\n":
          _loc2_ += "\\n";
          break;
        case "\r":
          _loc2_ += "\\r";
          break;
        case "\t":
          _loc2_ += "\\t";
          break;
        default:
          if (_loc3_ < " ") {
            _loc6_ = _loc3_.charCodeAt(0).toString(16);
            _loc7_ = _loc6_.length == 2 ? "00" : "000";
            _loc2_ += "\\u" + _loc7_ + _loc6_;
          }
          else {
            _loc2_ += _loc3_;
          }
          break;
      }
      _loc5_++;
    }
    return _loc2_;
  }

  static modifyVisibility(param1: boolean, ...rest: any[]): void {
    var _loc3_: number = 0;
    while (_loc3_ < rest.length) {
      ($as(rest[_loc3_], DisplayObject)).visible = param1;
      _loc3_++;
    }
  }

  static copyPropertyByRectangle(param1: DisplayObject, param2: Rectangle): void {
    param1.x = param2.x;
    param1.y = param2.y;
    if (param2.width != 0) {
      param1.width = param2.width;
    }
    if (param2.height != 0) {
      param1.height = param2.height;
    }
  }

  static combineXML(param1: XML, param2: XML): void {
    var _loc4_: XML = null;
    var _loc5_: string = null;
    var _loc6_: string = null;
    if (param2 == null || param1 == null) {
      return;
    }
    var _loc3_: XMLList = param2.attributes();
    for (_loc4_ of $each(_loc3_)) {
      _loc5_ = _loc4_.name().toString();
      _loc6_ = _loc4_.toString();
      if (!param1.hasOwnProperty("@" + _loc5_)) {
        param1["@" + _loc5_] = _loc6_;
      }
    }
  }

}
$class(ObjectUtils, "com.pickgliss.utils.ObjectUtils");
