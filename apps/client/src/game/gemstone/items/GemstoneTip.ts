// Gerado de `gemstone/items/GemstoneTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseTip } from "../../com/pickgliss/ui/tip/BaseTip";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GemstonTipItem } from "./GemstonTipItem";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleItem } from "../../ddt/view/SimpleItem";
import type { GemstoneStaticInfo } from "../info/GemstoneStaticInfo";

export class GemstoneTip extends BaseTip {
  declare _bg: ScaleBitmapImage;
  declare _tempData: any;
  declare _fiSoulName: FilterFrameText;
  declare _quality: SimpleItem;
  declare _type: SimpleItem;
  declare _attack: FilterFrameText;
  declare _defense: FilterFrameText;
  declare _agility: FilterFrameText;
  declare _luck: FilterFrameText;
  declare _grade1: FilterFrameText;
  declare _grade2: FilterFrameText;
  declare _grade3: FilterFrameText;
  declare _forever: FilterFrameText;
  declare _displayList: DisplayObject[];

  constructor() {
    super();
  }

  addChildren(): void {
    super.addChildren();
  }

  set tipData(param1: any) {
    this._tempData = param1;
    if (!this._tempData) {
      return;
    }
    this._displayList = [];
    this.updateView();
  }

  clear(): void {
    var _loc1_: DisplayObject = null;
    while (this.numChildren > 0) {
      _loc1_ = $as(this.getChildAt(0), DisplayObject);
      if (_loc1_.parent) {
        _loc1_.parent.removeChild(_loc1_);
      }
    }
  }

  updateView(): void {
    var txt: any = null;
    var gemstonTipItem: any = null;
    var obj: any = null;
    var i: number = 0;
    this.clear();
    this._bg = ComponentFactory.Instance.creat("core.GoodsTipBg");
    this._bg.width = 300;
    this._bg.height = 200;
    this.tipbackgound = this._bg;
    this._fiSoulName = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipItemNameTxt");
    this._displayList.push(this._fiSoulName);
    var temData: GemstoneStaticInfo[] = $as(this._tempData, "Vector");
    var len: number = temData.length;
    var addAttackStr: string = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.GoldenAddAttack");
    var rdcDamageStr: string = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.GoldenReduceDamage");
    for (i = 0; i < len; ) {
      if (temData[i].attack != 0) {
        obj = {};
        obj.id = temData[i].id;
        if (temData[i].level == 6) {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneAtc", String(temData[i].attack) + addAttackStr);
        }
        else {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.redGemstoneAtc", temData[i].level, String(temData[i].attack));
        }
        this._fiSoulName.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.redGemstone");
        gemstonTipItem = new GemstonTipItem();
        gemstonTipItem.setInfo(obj);
        this._displayList.push(gemstonTipItem);
      }
      else if (temData[i].defence != 0) {
        this._fiSoulName.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.bluGemstone");
        obj = {};
        obj.id = temData[i].id;
        if (temData[i].level == 6) {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneDef", String(temData[i].defence) + rdcDamageStr);
        }
        else {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.bluGemstoneDef", temData[i].level, String(temData[i].defence));
        }
        gemstonTipItem = new GemstonTipItem();
        gemstonTipItem.setInfo(obj);
        this._displayList.push(gemstonTipItem);
      }
      else if (temData[i].agility != 0) {
        this._fiSoulName.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.gesGemstone");
        obj = {};
        obj.id = temData[i].id;
        if (temData[i].level == 6) {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneAgi", String(temData[i].agility) + addAttackStr);
        }
        else {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.gesGemstoneAgi", temData[i].level, String(temData[i].agility));
        }
        gemstonTipItem = new GemstonTipItem();
        gemstonTipItem.setInfo(obj);
        this._displayList.push(gemstonTipItem);
      }
      else if (temData[i].luck != 0) {
        this._fiSoulName.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.yelGemstone");
        obj = {};
        obj.id = temData[i].id;
        if (temData[i].level == 6) {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneLuk", String(temData[i].luck) + rdcDamageStr);
        }
        else {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.yelGemstoneLuk", temData[i].level, String(temData[i].luck));
        }
        gemstonTipItem = new GemstonTipItem();
        gemstonTipItem.setInfo(obj);
        this._displayList.push(gemstonTipItem);
      }
      else if (temData[i].blood != 0) {
        this._fiSoulName.text = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.purpleGemstone");
        obj = {};
        obj.id = temData[i].id;
        if (temData[i].level == 6) {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.goldenGemstoneHp", String(temData[i].blood) + rdcDamageStr);
        }
        else {
          obj.str = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.purpleGemstoneLuk", temData[i].level, String(temData[i].blood));
        }
        gemstonTipItem = new GemstonTipItem();
        gemstonTipItem.setInfo(obj);
        this._displayList.push(gemstonTipItem);
      }
      i++;
    }
    this.initPos();
  }

  get tipData(): any {
    return this._tempData;
  }

  init(): void {
  }

  initPos(): void {
    var _loc2_: number = 0;
    var _loc1_: number = this._displayList.length;
    _loc2_ = 0;
    while (_loc2_ < _loc1_) {
      this._displayList[_loc2_].y = _loc2_ * 30 + 5;
      this._displayList[_loc2_].x = 5;
      this.addChild($as(this._displayList[_loc2_], DisplayObject));
      _loc2_++;
    }
    if (this._displayList.length > 0) {
      this._bg.height = this._displayList[this._displayList.length - 1].y + 40;
    }
    else {
      this._bg.height = 40;
    }
  }

}
$class(GemstoneTip, "gemstone.items.GemstoneTip", {
  fields(this: GemstoneTip) {
    this._bg ??= null;
    this._tempData ??= null;
    this._fiSoulName ??= null;
    this._quality ??= null;
    this._type ??= null;
    this._attack ??= null;
    this._defense ??= null;
    this._agility ??= null;
    this._luck ??= null;
    this._grade1 ??= null;
    this._grade2 ??= null;
    this._grade3 ??= null;
    this._forever ??= null;
    this._displayList ??= null;
  },
  describe: "a:tipData:Object:readwrite",
});
