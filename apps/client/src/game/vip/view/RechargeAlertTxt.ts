// Gerado de `vip/view/RechargeAlertTxt.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { VipSetting } from "../data/VipSetting";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class RechargeAlertTxt extends Sprite {
  declare _bg: DisplayObject;
  declare _title: FilterFrameText;
  declare _content: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creat("asset.vip.rechargeLVBg");
    this.addChild(this._bg);
    this._title = ComponentFactory.Instance.creat("VipRechargeLV.titleTxt");
    this.addChild(this._title);
    this._content = ComponentFactory.Instance.creat("VipRechargeLV.contentTxt");
    this.addChild(this._content);
  }

  set AlertContent(param1: number) {
    param1 |= 0;
    this._title.text = this.getAlertTitle(param1);
    this._content.text = this.getAlertTxt(param1);
    this._bg.height = 280;
  }

  getAlertTxt(param1: number): string {
    param1 |= 0;
    var _loc2_: string = "";
    switch (param1) {
      case 1:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param0")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
        break;
      case 2:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param1")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
        break;
      case 3:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param1")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
        break;
      case 4:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param2")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
        break;
      case 5:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param2")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
        break;
      case 6:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param2")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
        break;
      case 7:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param2")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
        break;
      case 8:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param2")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
        break;
      case 9:
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent1Param2")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent2", VipSetting.expTimesVIPRechargeArray[param1 - 1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent3Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent4") + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent5Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent6Param")) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent7", VipSetting.vipTimesVIPRechargeArray[param1 - 1]) + "\n";
        _loc2_ += LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8", LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param1"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param2"), LanguageMgr.GetTranslation("tank.vip.rechargeAlertContent8Param3")) + "\n";
    }
    return _loc2_;
  }

  getAlertTitle(param1: number): string {
    param1 |= 0;
    var _loc2_: string = "";
    switch (param1) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
      case 6:
      case 7:
      case 8:
        _loc2_ = LanguageMgr.GetTranslation("tank.vip.rechargeAlertTitle", param1 + 1);
        break;
      case 9:
        _loc2_ = LanguageMgr.GetTranslation("tank.vip.rechargeAlertEndTitle", param1);
    }
    return _loc2_;
  }

  dispose(): void {
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
      this._title = null;
    }
    if (this._content) {
      ObjectUtils.disposeObject(this._content);
      this._content = null;
    }
  }

}
$class(RechargeAlertTxt, "vip.view.RechargeAlertTxt", {
  implements: [Disposeable],
  fields(this: RechargeAlertTxt) {
    this._bg ??= null;
    this._title ??= null;
    this._content ??= null;
  },
  describe: "a:AlertContent:int:writeonly",
});
