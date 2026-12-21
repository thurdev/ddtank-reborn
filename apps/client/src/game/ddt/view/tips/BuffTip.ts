// Gerado de `ddt/view/tips/BuffTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, int } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { BuffTipInfo } from "./BuffTipInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../manager/LanguageMgr";
import type { ScaleBitmapImage } from "../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class BuffTip extends BaseTip {
  declare _tempData: any;
  declare _bg: ScaleBitmapImage;
  declare lefttime_txt: Bitmap;
  declare name_txt: FilterFrameText;
  declare describe_txt: FilterFrameText;
  declare days_txt: Bitmap;
  declare day_txt: FilterFrameText;
  declare hours_txt: Bitmap;
  declare hour_txt: FilterFrameText;
  declare mins_txt: Bitmap;
  declare min_txt: FilterFrameText;
  declare _activeSp: Sprite;
  declare _timegap: number;
  declare _active: boolean;
  declare _free: boolean;

  constructor() {
    super();
  }

  drawNameField(): void {
    this.name_txt = ComponentFactory.Instance.creat("core.TNameTxt");
    this._activeSp.addChild(this.name_txt);
  }

  init(): void {
    this._activeSp = new Sprite();
    this._bg = ComponentFactory.Instance.creat("asset.core.tip.buffTipBg");
    this.describe_txt = ComponentFactory.Instance.creat("core.DesTxt");
    this.drawNameField();
    this.lefttime_txt = ComponentFactory.Instance.creat("asset.core.bufftip.LTime");
    this.days_txt = ComponentFactory.Instance.creat("asset.core.bufftip.Day");
    this.day_txt = ComponentFactory.Instance.creat("core.CommonTxt");
    this.hours_txt = ComponentFactory.Instance.creat("asset.core.bufftip.Hour");
    this.hour_txt = ComponentFactory.Instance.creat("core.CommonTxt");
    this.mins_txt = ComponentFactory.Instance.creat("asset.core.bufftip.Min");
    this.min_txt = ComponentFactory.Instance.creat("core.CommonTxt");
    this._activeSp.addChild(this.days_txt);
    this._activeSp.addChild(this.day_txt);
    this._activeSp.addChild(this.hours_txt);
    this._activeSp.addChild(this.hour_txt);
    this._activeSp.addChild(this.mins_txt);
    this._activeSp.addChild(this.min_txt);
    this._activeSp.addChild(this.lefttime_txt);
    this._activeSp.mouseEnabled = false;
    this._activeSp.mouseChildren = false;
    this.describe_txt.mouseEnabled = false;
    this.describe_txt.multiline = true;
    this.describe_txt.wordWrap = true;
    this.describe_txt.width = 170;
    this._timegap = 3;
    super.init();
    this.tipbackgound = this._bg;
  }

  addChildren(): void {
    super.addChildren();
    this.addChild(this.describe_txt);
    this.describe_txt.mouseEnabled = false;
    this.addChild(this._activeSp);
    this._activeSp.mouseEnabled = false;
    this._activeSp.mouseChildren = false;
  }

  set tipData(param1: any) {
    this._tempData = param1;
    if ($is(param1, BuffTipInfo)) {
      this.visible = true;
      this.setShow(param1.isActive, param1.isFree, param1.day, param1.hour, param1.min, param1.describe);
    }
    else {
      this.visible = false;
    }
  }

  get tipData(): any {
    return this._tempData;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this.name_txt);
    this.name_txt = null;
    ObjectUtils.disposeObject(this.days_txt);
    this.days_txt = null;
    ObjectUtils.disposeObject(this.day_txt);
    this.day_txt = null;
    ObjectUtils.disposeObject(this.hours_txt);
    this.hours_txt = null;
    ObjectUtils.disposeObject(this.hour_txt);
    this.hour_txt = null;
    ObjectUtils.disposeObject(this.mins_txt);
    this.mins_txt = null;
    ObjectUtils.disposeObject(this.min_txt);
    this.min_txt = null;
    if (this.lefttime_txt) {
      ObjectUtils.disposeObject(this.lefttime_txt);
    }
    this.lefttime_txt = null;
    if (this._activeSp) {
      ObjectUtils.disposeObject(this._activeSp);
    }
    this._activeSp = null;
    ObjectUtils.disposeObject(this.describe_txt);
    this.describe_txt = null;
    super.dispose();
  }

  setShow(param1: boolean, param2: boolean, param3: number, param4: number, param5: number, param6: string): void {
    param3 |= 0; param4 |= 0; param5 |= 0;
    this._active = param1;
    if (param1) {
      this._activeSp.visible = true;
      this.describe_txt.visible = false;
      if (param2) {
        this.showFree(true);
        this.name_txt.text = LanguageMgr.GetTranslation("tank.view.buffControl.buffButton.freeCard");
        this.day_txt.text = LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.forever");
        this.day_txt.x = this.lefttime_txt.x + this.lefttime_txt.width + this._timegap * 2;
      }
      else {
        this.showFree(false);
        this.name_txt.text = this._tempData.name;
        this.day_txt.text = String(param3);
        this.hour_txt.text = String(param4);
        this.min_txt.text = String(param5);
        this.day_txt.x = this.lefttime_txt.x + this.lefttime_txt.width + this._timegap;
        this.days_txt.x = this.day_txt.x + this.day_txt.width + this._timegap;
        this.hour_txt.x = this.days_txt.x + this.days_txt.width + this._timegap;
        this.hours_txt.x = this.hour_txt.x + this.hour_txt.width + this._timegap;
        this.min_txt.x = this.hours_txt.x + this.hours_txt.width + this._timegap;
        this.mins_txt.x = this.min_txt.x + this.min_txt.width + this._timegap;
      }
    }
    else {
      this.describe_txt.text = param6;
      this._activeSp.visible = false;
      this.describe_txt.visible = true;
    }
    this.updateWH();
  }

  updateWH(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this._tempData.isActive) {
      if (this._tempData.isFree) {
        _loc1_ = int(Math.abs(this.name_txt.x) * 2 + this.name_txt.width);
        _loc2_ = int(this.day_txt.x + this.day_txt.width + this.name_txt.x);
        this._bg.width = _loc1_ > _loc2_ ? Number(Number(_loc1_)) : Number(Number(_loc2_));
      }
      else {
        this._bg.width = int(this.min_txt.x + this.min_txt.width + this.mins_txt.width + 4);
      }
      this._bg.height = this._activeSp.height + Math.abs(this.name_txt.y) * 2;
    }
    else {
      this._bg.width = Math.abs(this.describe_txt.x) * 2 + this.describe_txt.width;
      this._bg.height = Math.abs(this.describe_txt.y) * 2 + this.describe_txt.height;
    }
    this._width = this._bg.width;
    this._height = this._bg.height;
  }

  showFree(param1: boolean): void {
    this.days_txt.visible = !param1;
    this.hours_txt.visible = !param1;
    this.hour_txt.visible = !param1;
    this.mins_txt.visible = !param1;
    this.min_txt.visible = !param1;
  }

}
$class(BuffTip, "ddt.view.tips.BuffTip", {
  fields(this: BuffTip) {
    this._tempData ??= null;
    this._bg ??= null;
    this.lefttime_txt ??= null;
    this.name_txt ??= null;
    this.describe_txt ??= null;
    this.days_txt ??= null;
    this.day_txt ??= null;
    this.hours_txt ??= null;
    this.hour_txt ??= null;
    this.mins_txt ??= null;
    this.min_txt ??= null;
    this._activeSp ??= null;
    this._timegap ??= 0;
    this._active ??= false;
    this._free ??= false;
  },
  describe: "a:tipData:Object:readwrite",
});
