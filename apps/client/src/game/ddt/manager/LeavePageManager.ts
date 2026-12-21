// Gerado de `ddt/manager/LeavePageManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m } from "@ddt/flash/as3";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { PathManager } from "./PathManager";
import { DesktopManager } from "./DesktopManager";
import { PathInfo } from "../data/PathInfo";
import { navigateToURL } from "@ddt/flash/net/functions";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { PageInterfaceManager } from "./PageInterfaceManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "./LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "./SoundManager";
import { PlayerManager } from "./PlayerManager";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { ChargeMoneyAnalyzer } from "./ChargeMoneyAnalyzer";
import { MessageTipManager } from "./MessageTipManager";
import { StatisticManager } from "./StatisticManager";

export class LeavePageManager {
  constructor() {
    $init(this);
  }

  static leaveToLoginPurely(): void {
    var _loc1_: string = null;
    if (ExternalInterface.available) {
      _loc1_ = "function redict () {top.location.href=\"" + PathManager.solveLogin() + "\"}";
      ExternalInterface.call(_loc1_);
    }
  }

  static leaveToLoginPath(): void {
    var _loc1_: string = null;
    if (DesktopManager.Instance.isDesktop) {
      DesktopManager.Instance.backToLogin();
    }
    else if (PathInfo.ISTOPDERIICT && ExternalInterface.available) {
      _loc1_ = "function redict () {top.location.href=\"" + PathManager.solveLogin() + "\"}";
      ExternalInterface.call(_loc1_);
    }
    else {
      if (ExternalInterface.available) {
        ExternalInterface.call("setFlashCall");
      }
      navigateToURL(new URLRequest(PathManager.solveLogin()), "_self");
    }
  }

  static forcedToLoginPath(param1: string): void {
    if (DesktopManager.Instance.isDesktop) {
      DesktopManager.Instance.backToLogin();
      return;
    }
    PageInterfaceManager.askForFavorite();
    if (ExternalInterface.available) {
      ExternalInterface.call("game_interruption", PathManager.solveLogin(), param1);
    }
  }

  static showFirstFillFrame(): BaseAlerFrame {
    var _loc1_: BaseAlerFrame = null;
    _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("firstrecharge.mainframe.gotoFirstFill"), "", LanguageMgr.GetTranslation("cancel"), true, false, false, 2);
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(LeavePageManager, "__onResponse"));
    return _loc1_;
  }

  static showFillFrame(): BaseAlerFrame {
    var _loc1_: BaseAlerFrame = null;
    _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), "", LanguageMgr.GetTranslation("cancel"), true, false, false, 2);
    _loc1_.addEventListener(FrameEvent.RESPONSE, $m(LeavePageManager, "__onResponse"));
    return _loc1_;
  }

  static __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.target, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(LeavePageManager, "__onResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  static leaveToFillPath(): void {
    SoundManager.instance.play("008");
    ExternalInterface.call("game_pay");
  }

  static sinaWeiBoFill(): boolean {
    var _loc2_: string = null;
    var _loc3_: string = null;
    var _loc4_: any[] = null;
    var _loc1_: boolean = false;
    if (ExternalInterface.available && PathManager.CommnuntyMicroBlog() && PathManager.CommnuntySinaSecondMicroBlog() && PathManager.solveFillJSCommandEnable()) {
      _loc1_ = true;
      _loc2_ = PathManager.solveFillJSCommandValue();
      _loc3_ = _loc2_.substr(0, _loc2_.indexOf("("));
      _loc4_ = _loc2_.substring(_loc2_.indexOf("(") + 1, _loc2_.indexOf(")")).split(",");
      ExternalInterface.call(_loc3_, PlayerManager.Instance.Self.LoginName, _loc4_[1].substring(1, _loc4_[1].length - 1), _loc4_[2].substring(1, _loc4_[2].length - 1), _loc4_[3].substring(1, _loc4_[3].length - 1));
    }
    return _loc1_;
  }

  static chargeMoney(): void {
    var _loc1_: URLVariables = new URLVariables();
    $dset(_loc1_, "userName", PlayerManager.Instance.Self.LoginName);
    $dset(_loc1_, "money", 10000);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ChargeMoneyForTest.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = LanguageMgr.GetTranslation("tank.leavaPageManager.chargeMoney.error");
    _loc2_.analyzer = new ChargeMoneyAnalyzer($m(LeavePageManager, "chargeResult"));
    LoaderManager.Instance.startLoad(_loc2_);
  }

  static chargeResult(param1: ChargeMoneyAnalyzer): void {
    if (param1.result) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.leavaPageManager.chargeMoney.success"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.leavaPageManager.chargeMoney.fail"));
    }
  }

  static setFavorite(param1: boolean): void {
    if (ExternalInterface.available) {
      if (DesktopManager.Instance.isDesktop) {
        return;
      }
      if (!PathManager.solveAllowPopupFavorite()) {
        return;
      }
      if (param1) {
        ExternalInterface.call("setFavorite", PathManager.solveLogin(), StatisticManager.siteName, "3");
      }
      else {
        ExternalInterface.call("setFavorite", PathManager.solveLogin(), StatisticManager.siteName, "2");
      }
    }
  }

}
$class(LeavePageManager, "ddt.manager.LeavePageManager");
