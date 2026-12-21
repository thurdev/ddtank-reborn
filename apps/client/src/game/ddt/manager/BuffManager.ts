// Gerado de `ddt/manager/BuffManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init, $m, $statics, XML, XMLList, int } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { FightBuffInfo } from "../data/FightBuffInfo";
import { BuffType } from "../data/BuffType";
import { CalendarManager } from "../../calendar/CalendarManager";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "./PathManager";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";

export class BuffManager {
  declare static _buffTemplateInfo: Dictionary;
  static _templateInfoLoaded: boolean = false;
  static _effectLoaded: boolean = false;

  constructor() {
    $init(this);
  }

  static creatBuff(param1: number): FightBuffInfo {
    param1 |= 0;
    var _loc2_: FightBuffInfo = new FightBuffInfo(param1);
    if (BuffType.isLocalBuffByID(param1)) {
      _loc2_.type = BuffType.Local;
      BuffManager.translateDisplayID(_loc2_);
      if (BuffType.isLuckyBuff(param1) && CalendarManager.getInstance().luckyNum >= 0) {
        _loc2_.displayid = CalendarManager.getInstance().luckyNum + 40;
      }
    }
    else {
      _loc2_.displayid = _loc2_.id;
    }
    return _loc2_;
  }

  static translateDisplayID(param1: FightBuffInfo): void {
    switch (param1.id) {
      case BuffType.AddPercentDamage:
        param1.displayid = BuffType.AddDamage;
        break;
      case BuffType.SetDefaultDander:
        param1.displayid = BuffType.TurnAddDander;
        break;
      case BuffType.AddDander:
        param1.displayid = BuffType.TurnAddDander;
        break;
      default:
        param1.displayid = param1.id;
    }
  }

  static startLoadBuffEffect(): void {
    var _loc1_: BuffTemplateInfo = null;
    var _loc2_: URLVariables = null;
    var _loc3_: BaseLoader = null;
    if (!BuffManager._effectLoaded) {
      if (BuffManager._templateInfoLoaded) {
        for (_loc1_ of $each(BuffManager._buffTemplateInfo)) {
          if (_loc1_.EffectPic) {
            LoaderManager.Instance.creatAndStartLoad(PathManager.solvePetSkillEffect(_loc1_.EffectPic), BaseLoader.MODULE_LOADER);
          }
        }
        BuffManager._effectLoaded = true;
      }
      else {
        _loc2_ = new URLVariables();
        $dset(_loc2_, "rnd", Math.random());
        _loc3_ = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("PetSkillElementInfo.xml"), BaseLoader.TEXT_LOADER, _loc2_);
        _loc3_.addEventListener(LoaderEvent.COMPLETE, $m(BuffManager, "onComplete"));
        LoaderManager.Instance.startLoad(_loc3_);
      }
    }
  }

  static onComplete(param1: LoaderEvent): void {
    var _loc3_: XML = null;
    var _loc4_: XMLList = null;
    var _loc5_: XML = null;
    var _loc6_: BuffTemplateInfo = null;
    var _loc2_: BaseLoader = param1.loader;
    _loc2_.removeEventListener(LoaderEvent.COMPLETE, $m(BuffManager, "onComplete"));
    if (_loc2_.isSuccess) {
      _loc3_ = new XML(_loc2_.content);
      _loc4_ = _loc3_.descendants("item");
      for (_loc5_ of $each(_loc4_)) {
        _loc6_ = new BuffTemplateInfo();
        _loc6_.ID = int(_loc5_.attribute("ID"));
        _loc6_.Name = String(_loc5_.attribute("Name"));
        _loc6_.Description = String(_loc5_.attribute("Description"));
        _loc6_.EffectPic = String(_loc5_.attribute("EffectPic"));
        BuffManager._buffTemplateInfo.set(_loc6_.ID, _loc6_);
      }
      BuffManager._templateInfoLoaded = true;
      BuffManager.startLoadBuffEffect();
    }
  }

  static getBuffById(param1: number): BuffTemplateInfo {
    param1 |= 0;
    return BuffManager._buffTemplateInfo.get(param1);
  }

}
$class(BuffManager, "ddt.manager.BuffManager");
$statics(BuffManager, ["_buffTemplateInfo"], () => {
  BuffManager._buffTemplateInfo = new Dictionary();
});

class BuffTemplateInfo {
  declare ID: number;
  declare Name: string;
  declare Description: string;
  declare EffectPic: string;

  constructor() {
    $init(this);
  }

}
$class(BuffTemplateInfo, "ddt.manager.BuffTemplateInfo", {
  fields(this: BuffTemplateInfo) {
    this.ID ??= 0;
    this.Name ??= null;
    this.Description ??= null;
    this.EffectPic ??= null;
  },
  describe: "v:ID:int;v:Name:String;v:Description:String;v:EffectPic:String",
});
