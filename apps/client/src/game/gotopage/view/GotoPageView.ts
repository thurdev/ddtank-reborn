// Gerado de `gotopage/view/GotoPageView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import { GotoPageController } from "./GotoPageController";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { WeakGuildManager } from "../../trainer/controller/WeakGuildManager";
import { Step } from "../../trainer/data/Step";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { StateManager } from "../../ddt/manager/StateManager";
import { StateType } from "../../ddt/states/StateType";
import { ComponentSetting } from "../../com/pickgliss/ui/ComponentSetting";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { AcademyManager } from "../../ddt/manager/AcademyManager";
import { DailyRecordControl } from "../../ddt/dailyRecord/DailyRecordControl";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SettingController } from "../../setting/controll/SettingController";
import { EliteGameController } from "../../eliteGame/EliteGameController";
import { FarmModelController } from "../../farm/FarmModelController";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import type { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LeagueShowFrame } from "./LeagueShowFrame";

export class GotoPageView extends BaseAlerFrame {
  declare btnList: SimpleBitmapButton[];
  declare _btnListContainer: SimpleTileList;

  constructor() {
    super();
    this.initView();
  }

  dispose(): void {
    GotoPageController.Instance.isShow = false;
    if (this.btnList) {
      this.clearBtn();
    }
    ObjectUtils.disposeObject(this._btnListContainer);
    this.btnList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

  initView(): void {
    this.info = new AlertInfo(LanguageMgr.GetTranslation("tank.view.ChannelList.FastMenu.titleText"));
    this._info.showSubmit = false;
    this._info.showCancel = false;
    this._info.moveEnable = false;
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.gotopage.icon");
    this.addToContent(_loc1_);
    this._btnListContainer = ComponentFactory.Instance.creatCustomObject("gotopage.btnListContainer", [2]);
    this.addToContent(this._btnListContainer);
    this.creatBtn();
  }

  creatBtn(): void {
    var _loc2_: SimpleBitmapButton = null;
    var _loc1_: number = 0;
    _loc2_ = null;
    this.btnList = [];
    _loc1_ = 0;
    while (_loc1_ < 10) {
      _loc2_ = ComponentFactory.Instance.creat("gotopage.btn");
      _loc2_.alpha = 0;
      _loc2_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandle"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandle"));
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandle"));
      this._btnListContainer.addChild(_loc2_);
      this.btnList.push(_loc2_);
      _loc1_++;
    }
  }

  clearBtn(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      if (this.btnList[_loc1_]) {
        this.btnList[_loc1_].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandle"));
        this.btnList[_loc1_].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__outHandle"));
        this.btnList[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandle"));
        ObjectUtils.disposeObject(this.btnList[_loc1_]);
      }
      this.btnList[_loc1_] = null;
      _loc1_++;
    }
  }

  __overHandle(param1: MouseEvent): void {
    param1.currentTarget.alpha = 1;
  }

  __outHandle(param1: MouseEvent): void {
    param1.currentTarget.alpha = 0;
  }

  __clickHandle(param1: MouseEvent): void {
    var _loc3_: LeagueShowFrame = null;
    param1.stopImmediatePropagation();
    var _loc2_: number = this.btnList.indexOf($as(param1.currentTarget, SimpleBitmapButton));
    SoundManager.instance.play("047");
    switch (_loc2_) {
      case 0:
        if (!WeakGuildManager.Instance.checkOpen(Step.GAME_ROOM_OPEN, 2)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 2));
          return;
        }
        StateManager.setState(StateType.ROOM_LIST);
        ComponentSetting.SEND_USELOG_ID(117);
        break;
      case 1:
        if (!WeakGuildManager.Instance.checkOpen(Step.DUNGEON_OPEN, 8)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 8));
          return;
        }
        if (!PlayerManager.Instance.checkEnterDungeon) {
          return;
        }
        StateManager.setState(StateType.DUNGEON_LIST);
        ComponentSetting.SEND_USELOG_ID(118);
        break;
      case 2:
        if (!WeakGuildManager.Instance.checkOpen(Step.CONSORTIA_OPEN, 7)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 7));
          return;
        }
        StateManager.setState(StateType.CONSORTIA);
        ComponentSetting.SEND_USELOG_ID(113);
        break;
      case 3:
        if (PlayerManager.Instance.Self.Grade < AcademyManager.TARGET_PLAYER_MIN_LEVEL) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 6));
          return;
        }
        if (PlayerManager.Instance.Self.apprenticeshipState == AcademyManager.NONE_STATE) {
          StateManager.setState(StateType.ACADEMY_REGISTRATION);
        }
        else {
          StateManager.setState(StateType.ACADEMY_REGISTRATION);
        }
        ComponentSetting.SEND_USELOG_ID(119);
        break;
      case 4:
        if (!WeakGuildManager.Instance.checkOpen(Step.AUCTION_OPEN, 14)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 14));
          return;
        }
        StateManager.setState(StateType.AUCTION);
        ComponentSetting.SEND_USELOG_ID(114);
        break;
      case 5:
        DailyRecordControl.Instance.alertDailyFrame();
        break;
      case 6:
        _loc3_ = ComponentFactory.Instance.creatComponentByStylename("gotopage.leagueShowFrame");
        LayerManager.Instance.addToLayer(_loc3_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
        break;
      case 7:
        SettingController.Instance.switchVisible();
        break;
      case 8:
        EliteGameController.Instance.alertPreview();
        break;
      case 9:
        if (PlayerManager.Instance.Self.Grade < AcademyManager.FARM_PLAYER_MIN_LEVEL) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 25));
          return;
        }
        FarmModelController.instance.goFarm(PlayerManager.Instance.Self.ID, PlayerManager.Instance.Self.NickName);
    }
    this.dispatchEvent(new FrameEvent(FrameEvent.CLOSE_CLICK));
  }

}
$class(GotoPageView, "gotopage.view.GotoPageView", {
  fields(this: GotoPageView) {
    this.btnList ??= null;
    this._btnListContainer ??= null;
  },
});
