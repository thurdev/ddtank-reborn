// Gerado de `worldboss/view/WorldBossRoomTotalInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { WorldBossManager } from "../WorldBossManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { RankingPersonInfo } from "../player/RankingPersonInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";

export class WorldBossRoomTotalInfoView extends Sprite {
  declare _totalInfoBg: ScaleBitmapImage;
  declare _totalInfo_time: FilterFrameText;
  declare _totalInfo_yourSelf: FilterFrameText;
  declare _totalInfo_timeTxt: FilterFrameText;
  declare _totalInfo_yourSelfTxt: FilterFrameText;
  declare _txtArr: any[];
  declare _show_totalInfoBtnIMG: ScaleFrameImage;
  declare _open_show: boolean;
  declare _show_totalInfoBtn: SimpleBitmapButton;

  constructor() {
    super();
    $init(this);
    this._txtArr = new Array();
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._totalInfoBg = ComponentFactory.Instance.creat("worldBossRoom.totalInfoBg");
    this.addChild(this._totalInfoBg);
    this.creatTxtInfo();
    this._show_totalInfoBtn = ComponentFactory.Instance.creatComponentByStylename("worldBossRoom.showTotalBtn");
    this.addChild(this._show_totalInfoBtn);
    this._open_show = true;
    this._show_totalInfoBtnIMG = ComponentFactory.Instance.creatComponentByStylename("asset.worldBossRoom.showTotalBtnIMG");
    this._show_totalInfoBtnIMG.setFrame(1);
    this._show_totalInfoBtn.addChild(this._show_totalInfoBtnIMG);
  }

  creatTxtInfo(): void {
    var _loc2_: FilterFrameText = null;
    this._totalInfo_time = ComponentFactory.Instance.creat("worldBossRoom.totalInfo.time");
    this._totalInfo_yourSelf = ComponentFactory.Instance.creat("worldBossRoom.totalInfo.yourself");
    this._totalInfo_timeTxt = ComponentFactory.Instance.creat("worldBossRoom.totalInfo.timeTxt");
    this._totalInfo_yourSelfTxt = ComponentFactory.Instance.creat("worldBossRoom.totalInfo.yourselfTxt");
    this.addChild(this._totalInfo_time);
    this.addChild(this._totalInfo_yourSelf);
    this.addChild(this._totalInfo_timeTxt);
    this.addChild(this._totalInfo_yourSelfTxt);
    this._totalInfo_timeTxt.text = LanguageMgr.GetTranslation("worldboss.totalInfo.time");
    this._totalInfo_yourSelfTxt.text = LanguageMgr.GetTranslation("worldboss.totalInfo.yourself");
    var _loc1_: number = 0;
    while (_loc1_ < 20) {
      if (_loc1_ < 3) {
        _loc2_ = ComponentFactory.Instance.creat("worldBossRoom.rankingTxt.No" + (_loc1_ + 1));
      }
      else if (_loc1_ < 10) {
        _loc2_ = ComponentFactory.Instance.creat("worldBossRoom.rankingTxt.NoOtherLeft");
      }
      else if (_loc1_ < 13) {
        _loc2_ = ComponentFactory.Instance.creat("worldBossRoom.rankingTxt.No" + (_loc1_ + 1));
      }
      else {
        _loc2_ = ComponentFactory.Instance.creat("worldBossRoom.rankingTxt.NoOtherRight");
      }
      _loc2_.y += int(_loc1_ % 10) * 24;
      this.addChild(_loc2_);
      this._txtArr.push(_loc2_);
      _loc1_++;
    }
    if (WorldBossManager.Instance.bossInfo.fightOver) {
      this._txtArr[0].text = LanguageMgr.GetTranslation("worldboss.ranking.over");
    }
    else {
      this._txtArr[0].text = LanguageMgr.GetTranslation("worldbossRoom.ranking.proploading");
    }
  }

  addEvent(): void {
    this._show_totalInfoBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showTotalInfo"));
  }

  removeEvent(): void {
    this._show_totalInfoBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showTotalInfo"));
  }

  __showTotalInfo(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._show_totalInfoBtnIMG.setFrame(!!this._open_show ? int(2) : int(1));
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__totalViewShowOrHide"));
  }

  __totalViewShowOrHide(param1: Event): void {
    if (this._open_show) {
      this.x += 20;
      if (this.x >= StageReferance.stageWidth - 25) {
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "__totalViewShowOrHide"));
        this.x = StageReferance.stageWidth - 46;
        this._open_show = !this._open_show;
      }
    }
    else {
      this.x -= 20;
      if (this.x <= StageReferance.stageWidth - this.width) {
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "__totalViewShowOrHide"));
        this.x = 760;
        this._open_show = !this._open_show;
      }
    }
  }

  updata_yourSelf_damage(): void {
    this._totalInfo_yourSelf.text = PlayerManager.Instance.Self.damageScores.toString();
  }

  setTimeCount(param1: number): void {
    param1 |= 0;
    this._totalInfo_time.text = this.setFormat(int(param1 / 3600)) + ":" + this.setFormat(int(param1 / 60 % 60)) + ":" + this.setFormat(int(param1 % 60));
  }

  updataRanking(param1: any[]): void {
    var _loc3_: RankingPersonInfo = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = $as(param1[_loc2_], RankingPersonInfo);
      this._txtArr[_loc2_].text = _loc2_ + 1 + "." + _loc3_.name;
      this._txtArr[_loc2_ + 10].text = _loc3_.damage;
      _loc2_++;
    }
  }

  testshowRanking(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      this._txtArr[_loc1_].text = _loc1_ + 1 + ".哈王00" + _loc1_;
      this._txtArr[_loc1_ + 10].text = (9 - _loc1_) * 3 * 10000 + "(2.152%)";
      _loc1_++;
    }
  }

  restTimeInfo(): void {
    this._totalInfo_time.text = "00:00:00";
  }

  setFormat(param1: number): string {
    param1 |= 0;
    var _loc2_: string = param1.toString();
    if (param1 < 10) {
      _loc2_ = "0" + _loc2_;
    }
    return _loc2_;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._totalInfoBg = null;
    this._totalInfo_time = null;
    this._totalInfo_yourSelf = null;
    this._totalInfoBg = null;
    this._totalInfoBg = null;
    this._show_totalInfoBtn = null;
    this._show_totalInfoBtnIMG = null;
    this._txtArr = null;
  }

}
$class(WorldBossRoomTotalInfoView, "worldboss.view.WorldBossRoomTotalInfoView", {
  implements: [Disposeable],
  fields(this: WorldBossRoomTotalInfoView) {
    this._totalInfoBg ??= null;
    this._totalInfo_time ??= null;
    this._totalInfo_yourSelf ??= null;
    this._totalInfo_timeTxt ??= null;
    this._totalInfo_yourSelfTxt ??= null;
    this._txtArr ??= null;
    this._show_totalInfoBtnIMG ??= null;
    this._open_show = true;
    this._show_totalInfoBtn ??= null;
  },
});
