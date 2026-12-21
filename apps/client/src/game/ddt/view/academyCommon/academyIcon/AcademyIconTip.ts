// Gerado de `ddt/view/academyCommon/academyIcon/AcademyIconTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ITip } from "../../../../com/pickgliss/ui/tip/ITip";
import { PlayerInfo } from "../../../data/player/PlayerInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../manager/PlayerManager";
import { AcademyManager } from "../../../manager/AcademyManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class AcademyIconTip extends Sprite {
  declare _tipData: PlayerInfo;
  declare _contentLabel: TextFormat;
  declare _bg: ScaleBitmapImage;
  declare _textFrameArray: FilterFrameText[];

  static readonly MAX_HEIGHT: number = 70;
  static readonly MIN_HEIGHT: number = 22;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyIcon.academyIconTipsBG");
    this.addChild(this._bg);
    this._textFrameArray = [];
    var _loc1_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyIcon.contentTxt");
    this.addChild(_loc1_);
    this._textFrameArray.push(_loc1_);
    var _loc2_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyIcon.contentTxtII");
    this.addChild(_loc2_);
    this._textFrameArray.push(_loc2_);
    var _loc3_: FilterFrameText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyIcon.contentTxtIII");
    this.addChild(_loc3_);
    this._textFrameArray.push(_loc3_);
    this._contentLabel = ComponentFactory.Instance.model.getSet("academyCommon.academyIcon.contentLabelTF");
  }

  get tipData(): any {
    return this._tipData;
  }

  set tipData(param1: any) {
    this._tipData = $as(param1, PlayerInfo);
    if (this._tipData) {
      this.update();
    }
  }

  get tipWidth(): number {
    return 0;
  }

  set tipWidth(param1: number) {
    param1 |= 0;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  update(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc1_: boolean = PlayerManager.Instance.Self.ID == this._tipData.ID;
    this._textFrameArray[0].visible = this._textFrameArray[1].visible = this._textFrameArray[2].visible = false;
    if (this._tipData.apprenticeshipState == AcademyManager.MASTER_STATE || this._tipData.apprenticeshipState == AcademyManager.MASTER_FULL_STATE) {
      _loc2_ = 0;
      while (_loc2_ <= (this._tipData.getMasterOrApprentices().length >= 3 ? 2 : this._tipData.getMasterOrApprentices().length)) {
        if (this._tipData.getMasterOrApprentices().list[_loc2_] && this._tipData.getMasterOrApprentices().list[_loc2_] != "") {
          this._textFrameArray[_loc2_].text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.master", this._tipData.getMasterOrApprentices().list[_loc2_]);
          this._textFrameArray[_loc2_].setTextFormat(this._contentLabel, 0, this._tipData.getMasterOrApprentices().list[_loc2_].length);
          this._textFrameArray[_loc2_].visible = true;
        }
        else {
          _loc3_ = 3 - this._tipData.getMasterOrApprentices().length;
          this._textFrameArray[_loc2_].text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.masterExplanation", _loc3_);
          this._textFrameArray[_loc2_].visible = true;
        }
        _loc2_++;
      }
    }
    else if (this._tipData.apprenticeshipState == AcademyManager.APPRENTICE_STATE) {
      if (this._tipData.getMasterOrApprentices().list[0] && this._tipData.getMasterOrApprentices().list[0] != "") {
        this._textFrameArray[0].text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.Apprentice", this._tipData.getMasterOrApprentices().list[0]);
        this._textFrameArray[0].setTextFormat(this._contentLabel, 0, this._tipData.getMasterOrApprentices().list[0].length);
        this._textFrameArray[0].visible = true;
      }
      else if (!_loc1_) {
        this._textFrameArray[0].text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.ApprenticeExplanation");
        this._textFrameArray[0].visible = true;
      }
      this._textFrameArray[1].visible = this._textFrameArray[2].visible = false;
    }
    else if (this._tipData.ID == PlayerManager.Instance.Self.ID && this._tipData.apprenticeshipState == AcademyManager.NONE_STATE) {
      this._textFrameArray[0].text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.ApprenticeNull");
      this._textFrameArray[0].visible = true;
      this._textFrameArray[1].visible = this._textFrameArray[2].visible = false;
    }
    else {
      if (this._tipData.Grade >= AcademyManager.ACADEMY_LEVEL_MIN) {
        if (!_loc1_) {
          _loc4_ = 3 - this._tipData.getMasterOrApprentices().length;
          this._textFrameArray[0].text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.masterExplanation", _loc4_);
          this._textFrameArray[0].visible = true;
        }
      }
      else if (!_loc1_) {
        this._textFrameArray[0].text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.ApprenticeExplanation");
        this._textFrameArray[0].visible = true;
      }
      this._textFrameArray[1].visible = this._textFrameArray[2].visible = false;
    }
    this.updateBgSize();
  }

  updateBgSize(): void {
    var _loc1_: boolean = PlayerManager.Instance.Self.ID == this._tipData.ID;
    this._bg.width = this.getMaxWidth();
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    while (_loc3_ < this._textFrameArray.length) {
      if (this._textFrameArray[_loc3_].visible) {
        _loc2_++;
      }
      _loc3_++;
    }
    this._bg.height = _loc2_ * AcademyIconTip.MIN_HEIGHT;
  }

  getApprenticesNum(): string {
    var _loc1_: number = 3 - this._tipData.getMasterOrApprentices().length;
    switch (_loc1_) {
      case 1:
        return LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.1");
      case 2:
        return LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.2");
      case 3:
        return LanguageMgr.GetTranslation("ddt.view.academyCommon.academyIcon.AcademyIconTip.3");
      default:
        return "";
    }
  }

  getMaxWidth(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._textFrameArray.length) {
      if (this._textFrameArray[_loc2_].visible && this._textFrameArray[_loc2_].width > _loc1_) {
        _loc1_ = int(this._textFrameArray[_loc2_].width);
      }
      _loc2_++;
    }
    return _loc1_ + 10;
  }

  dispose(): void {
    var _loc1_: number = 0;
    if (this._textFrameArray) {
      _loc1_ = 0;
      while (_loc1_ < this._textFrameArray.length) {
        this._textFrameArray[_loc1_].dispose();
        this._textFrameArray[_loc1_] = null;
        _loc1_++;
      }
    }
    if (this._bg) {
      this._bg.dispose();
      this._bg = null;
    }
    this._contentLabel = null;
  }

}
$class(AcademyIconTip, "ddt.view.academyCommon.academyIcon.AcademyIconTip", {
  implements: [Disposeable, ITip],
  fields(this: AcademyIconTip) {
    this._tipData ??= null;
    this._contentLabel ??= null;
    this._bg ??= null;
    this._textFrameArray ??= null;
  },
  describe: "a:tipData:Object:readwrite;a:tipWidth:int:readwrite",
});
