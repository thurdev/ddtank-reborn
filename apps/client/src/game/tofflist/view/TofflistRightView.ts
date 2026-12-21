// Gerado de `tofflist/view/TofflistRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TofflistStairMenu } from "./TofflistStairMenu";
import { TofflistThirdClassMenu } from "./TofflistThirdClassMenu";
import { TofflistTwoGradeMenu } from "./TofflistTwoGradeMenu";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { TofflistEvent } from "../TofflistEvent";
import { TofflistModel } from "../TofflistModel";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { TofflistController } from "../TofflistController";
import type { TofflistGridBox } from "./TofflistGridBox";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class TofflistRightView extends Sprite {
  declare _contro: TofflistController;
  declare _currentData: any[];
  declare _currentPage: number;
  declare _gridBox: TofflistGridBox;
  declare _pageTxt: FilterFrameText;
  declare _pgdn: BaseButton;
  declare _pgup: BaseButton;
  declare _stairMenu: TofflistStairMenu;
  declare _thirdClassMenu: TofflistThirdClassMenu;
  declare _totalPage: number;
  declare _twoGradeMenu: TofflistTwoGradeMenu;
  declare _upDownTextBg: Bitmap;

  constructor(param1: TofflistController) {
    var $pre__contro: TofflistController = null;
    $pre__contro = param1;
    super(...$pre(new.target, { "_contro": $pre__contro }, []) as []);
    $init(this);
    this.init();
    this.addEvent();
  }

  get gridBox(): TofflistGridBox {
    return this._gridBox;
  }

  dispose(): void {
    this._contro = null;
    this._currentData = null;
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._gridBox = null;
    this._pageTxt = null;
    this._pgdn = null;
    this._pgup = null;
    this._upDownTextBg = null;
    this._stairMenu = null;
    this._twoGradeMenu = null;
    this._thirdClassMenu = null;
  }

  get firstType(): string {
    return this._stairMenu.type;
  }

  orderList(param1: any[]): void {
    if (!param1) {
      return;
    }
    this._currentData = param1;
    this._gridBox.orderList.items(param1);
    this._totalPage = int(Math.ceil((param1 == null ? 0 : param1.length) / 8));
    if (this._currentData && this._currentData.length > 0) {
      this._currentPage = 1;
    }
    else {
      this._currentPage = 1;
    }
    this.checkPageBtn();
  }

  get twoGradeType(): string {
    return this._twoGradeMenu.type;
  }

  __addToStageHandler(param1: Event): void {
    this._stairMenu.type = TofflistStairMenu.PERSONAL;
    this._twoGradeMenu.setParentType(this._stairMenu.type);
  }

  __menuTypeHandler(param1: TofflistEvent): void {
    switch (TofflistModel.firstMenuType) {
      case TofflistStairMenu.PERSONAL:
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this._gridBox.updateStyleXY(0);
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this._gridBox.updateStyleXY(1);
            break;
          case TofflistTwoGradeMenu.ACHIEVEMENTPOINT:
            this._gridBox.updateStyleXY(2);
            break;
          case TofflistTwoGradeMenu.CHARM:
            this._gridBox.updateStyleXY(3);
            break;
          case TofflistTwoGradeMenu.MATCHES:
            this._gridBox.updateStyleXY(4);
        }
        break;
      case TofflistStairMenu.CONSORTIA:
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this._gridBox.updateStyleXY(5);
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this._gridBox.updateStyleXY(6);
            break;
          case TofflistTwoGradeMenu.ASSETS:
            this._gridBox.updateStyleXY(7);
            break;
          case TofflistTwoGradeMenu.CHARM:
            this._gridBox.updateStyleXY(8);
        }
        break;
      case TofflistStairMenu.CROSS_SERVER_PERSONAL:
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this._gridBox.updateStyleXY(9);
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this._gridBox.updateStyleXY(10);
            break;
          case TofflistTwoGradeMenu.ACHIEVEMENTPOINT:
            this._gridBox.updateStyleXY(11);
            break;
          case TofflistTwoGradeMenu.CHARM:
            this._gridBox.updateStyleXY(12);
        }
        break;
      case TofflistStairMenu.CROSS_SERVER_CONSORTIA:
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this._gridBox.updateStyleXY(13);
            break;
          case TofflistTwoGradeMenu.LEVEL:
            this._gridBox.updateStyleXY(14);
            break;
          case TofflistTwoGradeMenu.ASSETS:
            this._gridBox.updateStyleXY(15);
            break;
          case TofflistTwoGradeMenu.CHARM:
            this._gridBox.updateStyleXY(16);
        }
    }
  }

  __pgdnHandler(param1: MouseEvent): void {
    if (!this._currentData) {
      return;
    }
    SoundManager.instance.play("008");
    ++this._currentPage;
    this._gridBox.orderList.items(this._currentData, this._currentPage);
    this.checkPageBtn();
  }

  __pgupHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    --this._currentPage;
    this._gridBox.orderList.items(this._currentData, this._currentPage);
    this.checkPageBtn();
  }

  __searchOrderHandler(param1: TofflistEvent): void {
    var _loc2_: string = null;
    this._contro.clearDisplayContent();
    if (TofflistModel.firstMenuType == TofflistStairMenu.PERSONAL) {
      _loc2_ = "personal";
      if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.BATTLE) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("personalBattleAccumulate", "CelebByDayFightPowerList.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.LEVEL) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("individualGradeDay", "CelebByDayGPList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("individualGradeWeek", "CelebByWeekGPList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("individualGradeAccumulate", "CelebByGPList.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.ACHIEVEMENTPOINT) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("PersonalAchievementPointDay", "CelebByAchievementPointDayList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("PersonalAchievementPointWeek", "CelebByAchievementPointWeekList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("PersonalAchievementPoint", "CelebByAchievementPointList.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.CHARM) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("PersonalCharmvalueDay", "CelebByDayGiftGp.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("PersonalCharmvalueWeek", "CelebByWeekGiftGp.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("PersonalCharmvalue", "CelebByGiftGpList.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.MATCHES) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("personalMatchesWeek", "CelebByWeekLeagueScore.xml", _loc2_);
        }
      }
    }
    else if (TofflistModel.firstMenuType == TofflistStairMenu.CONSORTIA) {
      _loc2_ = "sociaty";
      if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.BATTLE) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("consortiaBattleAccumulate", "CelebByConsortiaFightPower.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.LEVEL) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("consortiaGradeAccumulate", "CelebByConsortiaLevel.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.ASSETS) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("consortiaAssetDay", "CelebByConsortiaDayRiches.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("consortiaAssetWeek", "CelebByConsortiaWeekRiches.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("consortiaAssetAccumulate", "CelebByConsortiaRiches.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.CHARM) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("ConsortiaCharmvalueDay", "CelebByConsortiaDayGiftGp.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("ConsortiaCharmvalueWeek", "CelebByConsortiaWeekGiftGp.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("ConsortiaCharmvalue", "CelebByConsortiaGiftGp.xml", _loc2_);
        }
      }
    }
    else if (TofflistModel.firstMenuType == TofflistStairMenu.CROSS_SERVER_PERSONAL) {
      _loc2_ = "personal";
      if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.BATTLE) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("crossServerPersonalBattleAccumulate", "AreaCelebByDayFightPowerList.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.LEVEL) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("crossServerIndividualGradeDay", "AreaCelebByDayGPList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("crossServerIndividualGradeWeek", "AreaCelebByWeekGPList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("crossServerIndividualGradeAccumulate", "AreaCelebByGPList.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.ACHIEVEMENTPOINT) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("crossServerPersonalAchievementPointDay", "AreaCelebByAchievementPointDayList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("crossServerPersonalAchievementPointWeek", "AreaCelebByAchievementPointWeekList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("crossServerPersonalAchievementPoint", "AreaCelebByAchievementPointList.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.CHARM) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("crossServerPersonalCharmvalueDay", "AreaCelebByGiftGpDayList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("crossServerPersonalCharmvalueWeek", "AreaCelebByGiftGpWeekList.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("crossServerPersonalCharmvalue", "AreaCelebByGiftGpList.xml", _loc2_);
        }
      }
    }
    else if (TofflistModel.firstMenuType == TofflistStairMenu.CROSS_SERVER_CONSORTIA) {
      _loc2_ = "sociaty";
      if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.LEVEL) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("crossServerConsortiaGradeAccumulate", "AreaCelebByConsortiaLevel.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.ASSETS) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("crossServerConsortiaAssetDay", "AreaCelebByConsortiaDayRiches.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("crossServerConsortiaAssetWeek", "AreaCelebByConsortiaWeekRiches.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("crossServerConsortiaAssetAccumulate", "AreaCelebByConsortiaRiches.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.BATTLE) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("crossServerConsortiaBattleAccumulate", "AreaCelebByConsortiaFightPower.xml", _loc2_);
        }
      }
      else if (TofflistModel.secondMenuType == TofflistTwoGradeMenu.CHARM) {
        if (this._thirdClassMenu.type == TofflistThirdClassMenu.DAY) {
          this._contro.loadFormData("crossServerConsortiaCharmvalueDay", "AreaCelebByConsortiaDayGiftGp.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.WEEK) {
          this._contro.loadFormData("crossServerConsortiaCharmvalueWeek", "AreaCelebByConsortiaWeekGiftGp.xml", _loc2_);
        }
        else if (this._thirdClassMenu.type == TofflistThirdClassMenu.TOTAL) {
          this._contro.loadFormData("crossServerConsortiaCharmvalue", "AreaCelebByConsortiaGiftGp.xml", _loc2_);
        }
      }
    }
  }

  __selectChildBarHandler(param1: TofflistEvent): void {
    this._contro.clearDisplayContent();
    this._thirdClassMenu.selectType(this._stairMenu.type, TofflistModel.secondMenuType);
  }

  __selectStairMenuHandler(param1: TofflistEvent): void {
    this._contro.clearDisplayContent();
    this._twoGradeMenu.setParentType(TofflistModel.firstMenuType);
  }

  addEvent(): void {
    this._thirdClassMenu.addEventListener(TofflistEvent.TOFFLIST_TOOL_BAR_SELECT, $m(this, "__searchOrderHandler"));
    this._twoGradeMenu.addEventListener(TofflistEvent.TOFFLIST_TOOL_BAR_SELECT, $m(this, "__selectChildBarHandler"));
    this._stairMenu.addEventListener(TofflistEvent.TOFFLIST_TOOL_BAR_SELECT, $m(this, "__selectStairMenuHandler"));
    TofflistModel.addEventListener(TofflistEvent.TOFFLIST_TYPE_CHANGE, $m(this, "__menuTypeHandler"));
    this._pgup.addEventListener(MouseEvent.CLICK, $m(this, "__pgupHandler"));
    this._pgdn.addEventListener(MouseEvent.CLICK, $m(this, "__pgdnHandler"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
  }

  checkPageBtn(): void {
    if (this._currentPage <= 1) {
      this._pgup.enable = false;
    }
    else {
      this._pgup.enable = true;
    }
    if (this._currentPage < this._totalPage) {
      this._pgdn.enable = true;
    }
    else {
      this._pgdn.enable = false;
    }
    this._pageTxt.text = String(this._currentPage);
  }

  init(): void {
    this._stairMenu = ComponentFactory.Instance.creatCustomObject("tofflist.stairMenu");
    this.addChild(this._stairMenu);
    this._twoGradeMenu = ComponentFactory.Instance.creatCustomObject("tofflist.twoGradeMenu");
    this.addChild(this._twoGradeMenu);
    this._thirdClassMenu = ComponentFactory.Instance.creatCustomObject("tofflist.hirdClassMenu");
    this.addChild(this._thirdClassMenu);
    this._gridBox = ComponentFactory.Instance.creatCustomObject("tofflist.gridBox");
    this.addChild(this._gridBox);
    this._pgup = ComponentFactory.Instance.creatComponentByStylename("toffilist.prePageBtn");
    this.addChild(this._pgup);
    this._pgdn = ComponentFactory.Instance.creatComponentByStylename("toffilist.nextPageBtn");
    this.addChild(this._pgdn);
    this._upDownTextBg = ComponentFactory.Instance.creat("asset.Toffilist.upDownTextBgImgAsset");
    this.addChild(this._upDownTextBg);
    this._pageTxt = ComponentFactory.Instance.creatComponentByStylename("toffilist.pageTxt");
    this.addChild(this._pageTxt);
  }

  removeEvent(): void {
    this._stairMenu.removeEventListener(TofflistEvent.TOFFLIST_TOOL_BAR_SELECT, $m(this, "__selectStairMenuHandler"));
    this._twoGradeMenu.removeEventListener(TofflistEvent.TOFFLIST_TOOL_BAR_SELECT, $m(this, "__selectChildBarHandler"));
    this._thirdClassMenu.removeEventListener(TofflistEvent.TOFFLIST_TOOL_BAR_SELECT, $m(this, "__searchOrderHandler"));
    TofflistModel.removeEventListener(TofflistEvent.TOFFLIST_TYPE_CHANGE, $m(this, "__menuTypeHandler"));
    this._pgup.removeEventListener(MouseEvent.CLICK, $m(this, "__pgupHandler"));
    this._pgdn.removeEventListener(MouseEvent.CLICK, $m(this, "__pgdnHandler"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
  }

}
$class(TofflistRightView, "tofflist.view.TofflistRightView", {
  implements: [Disposeable],
  fields(this: TofflistRightView) {
    this._contro ??= null;
    this._currentData ??= null;
    this._currentPage ??= 0;
    this._gridBox ??= null;
    this._pageTxt ??= null;
    this._pgdn ??= null;
    this._pgup ??= null;
    this._stairMenu ??= null;
    this._thirdClassMenu ??= null;
    this._totalPage ??= 0;
    this._twoGradeMenu ??= null;
    this._upDownTextBg ??= null;
  },
  describe: "a:gridBox:tofflist.view::TofflistGridBox:readonly;a:firstType:String:readonly;a:twoGradeType:String:readonly",
});
