// Gerado de `ddt/manager/AcademyFrameManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SimpleMessger } from "../view/academyCommon/data/SimpleMessger";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";
import { AcademyManager } from "./AcademyManager";
import { PlayerManager } from "./PlayerManager";
import { PreviewFrameManager } from "./PreviewFrameManager";
import { LanguageMgr } from "./LanguageMgr";
import type { AcademyRegisterFrame } from "../view/academyCommon/register/AcademyRegisterFrame";
import type { MyAcademyMasterFrame } from "../view/academyCommon/myAcademy/MyAcademyMasterFrame";
import type { MyAcademyApprenticeFrame } from "../view/academyCommon/myAcademy/MyAcademyApprenticeFrame";
import type { AcademyMasterMainFrame } from "../view/academyCommon/recommend/AcademyMasterMainFrame";
import type { AcademyApprenticeMainFrame } from "../view/academyCommon/recommend/AcademyApprenticeMainFrame";
import type { AcademyRequestMasterFrame } from "../view/academyCommon/academyRequest/AcademyRequestMasterFrame";
import type { AcademyAnswerMasterFrame } from "../view/academyCommon/academyRequest/AcademyAnswerMasterFrame";
import type { AcademyAnswerApprenticeFrame } from "../view/academyCommon/academyRequest/AcademyAnswerApprenticeFrame";
import type { ApprenticeGraduate } from "../view/academyCommon/graduate/ApprenticeGraduate";
import type { MasterGraduate } from "../view/academyCommon/graduate/MasterGraduate";
import type { BasePlayer } from "../data/player/BasePlayer";
import type { AcademyRequestApprenticeFrame } from "../view/academyCommon/academyRequest/AcademyRequestApprenticeFrame";

export class AcademyFrameManager {
  declare _academyRegisterFrame: AcademyRegisterFrame;
  declare _myAcademyMasterFrame: MyAcademyMasterFrame;
  declare _myAcademyApprenticeFrame: MyAcademyApprenticeFrame;
  declare _academyMasterMainFrame: AcademyMasterMainFrame;
  declare _academyApprenticeMainFrame: AcademyApprenticeMainFrame;
  declare _academyRequestMasterFrame: AcademyRequestMasterFrame;
  declare _academyAnswerMasterFrame: AcademyAnswerMasterFrame;
  declare _academyAnswerApprenticeFrame: AcademyAnswerApprenticeFrame;
  declare _apprenticeGraduate: ApprenticeGraduate;
  declare _masterGraduate: MasterGraduate;

  static _instance: AcademyFrameManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): AcademyFrameManager {
    if (AcademyFrameManager._instance == null) {
      AcademyFrameManager._instance = new AcademyFrameManager();
    }
    return AcademyFrameManager._instance;
  }

  showRegisterFrame(param1: boolean): void {
    this._academyRegisterFrame = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame");
    this._academyRegisterFrame.isAmend(param1);
    this._academyRegisterFrame.show();
  }

  showMyAcademyMasterFrame(): void {
    if (this._myAcademyMasterFrame) {
      this._myAcademyMasterFrame.dispose();
      this._myAcademyMasterFrame = null;
    }
    this._myAcademyMasterFrame = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyMasterFrame");
    this._myAcademyMasterFrame.show();
    this._myAcademyMasterFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__clearMyAcademyMasterFrame"));
  }

  __clearMyAcademyMasterFrame(param1: FrameEvent): void {
    this._myAcademyMasterFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__clearMyAcademyMasterFrame"));
    this._myAcademyMasterFrame.dispose();
    this._myAcademyMasterFrame = null;
  }

  showMyAcademyApprenticeFrame(): void {
    if (this._myAcademyApprenticeFrame) {
      this._myAcademyApprenticeFrame.dispose();
      this._myAcademyApprenticeFrame = null;
    }
    this._myAcademyApprenticeFrame = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyApprenticeFrame");
    this._myAcademyApprenticeFrame.show();
    this._myAcademyApprenticeFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__clearMyAcademyApprenticeFrame"));
  }

  __clearMyAcademyApprenticeFrame(param1: FrameEvent): void {
    this._myAcademyApprenticeFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__clearMyAcademyApprenticeFrame"));
    this._myAcademyApprenticeFrame.dispose();
    this._myAcademyApprenticeFrame = null;
  }

  showAcademyMasterMainFrame(): void {
    this._academyMasterMainFrame = ComponentFactory.Instance.creatComponentByStylename("academyCommon.AcademyMasterMainFrame");
    this._academyMasterMainFrame.show();
    this._academyMasterMainFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__clearAcademyMasterMainFrame"));
  }

  __clearAcademyMasterMainFrame(param1: FrameEvent): void {
    this._academyMasterMainFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__clearAcademyMasterMainFrame"));
    this._academyMasterMainFrame.dispose();
    this._academyMasterMainFrame = null;
  }

  showAcademyApprenticeMainFrame(): void {
    this._academyApprenticeMainFrame = ComponentFactory.Instance.creatComponentByStylename("academyCommon.AcademyApprenticeMainFrame");
    this._academyApprenticeMainFrame.show();
    this._academyApprenticeMainFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__clearAcademyApprenticeMainFrame"));
  }

  __clearAcademyApprenticeMainFrame(param1: FrameEvent): void {
    this._academyApprenticeMainFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__clearAcademyApprenticeMainFrame"));
    this._academyApprenticeMainFrame.dispose();
    this._academyApprenticeMainFrame = null;
  }

  showAcademyRequestMasterFrame(param1: BasePlayer): void {
    this._academyRequestMasterFrame = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.AcademyRequestMasterFrame");
    this._academyRequestMasterFrame.show();
    this._academyRequestMasterFrame.setInfo(param1);
  }

  showAcademyRequestApprenticeFrame(param1: BasePlayer): void {
    var _loc2_: AcademyRequestApprenticeFrame = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.AcademyRequestApprenticeFrame");
    _loc2_.show();
    _loc2_.setInfo(param1);
  }

  showAcademyAnswerMasterFrame(param1: number, param2: string, param3: string): void {
    param1 |= 0;
    var _loc4_: SimpleMessger = null;
    if (StateManager.currentStateType != StateType.FIGHT_LIB_GAMEVIEW && StateManager.currentStateType != StateType.FIGHTING && StateManager.currentStateType != StateType.LITTLEGAME) {
      this._academyAnswerMasterFrame = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.AcademyAnswerMasterFrame");
      this._academyAnswerMasterFrame.show();
      this._academyAnswerMasterFrame.setMessage(param1, param2, param3);
    }
    else {
      _loc4_ = new SimpleMessger(param1, param2, param3, SimpleMessger.ANSWER_MASTER);
      AcademyManager.Instance.messgers.push(_loc4_);
    }
  }

  showAcademyAnswerApprenticeFrame(param1: number, param2: string, param3: string): void {
    param1 |= 0;
    var _loc4_: SimpleMessger = null;
    if (StateManager.currentStateType != StateType.FIGHT_LIB_GAMEVIEW && StateManager.currentStateType != StateType.FIGHTING && StateManager.currentStateType != StateType.LITTLEGAME) {
      this._academyAnswerApprenticeFrame = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.AcademyAnswerApprenticeFrame");
      this._academyAnswerApprenticeFrame.show();
      this._academyAnswerApprenticeFrame.setMessage(param1, param2, param3);
    }
    else {
      _loc4_ = new SimpleMessger(param1, param2, param3, SimpleMessger.ANSWER_APPRENTICE);
      AcademyManager.Instance.messgers.push(_loc4_);
    }
  }

  showApprenticeGraduate(): void {
    if (StateManager.currentStateType == StateType.FIGHT_LIB || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW || StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.LITTLEGAME) {
      return;
    }
    this._apprenticeGraduate = ComponentFactory.Instance.creatComponentByStylename("academyCommon.graduate.apprenticeGraduate");
    this._apprenticeGraduate.show();
  }

  showMasterGraduate(param1: string): void {
    if (StateManager.currentStateType == StateType.FIGHT_LIB || StateManager.currentStateType == StateType.FIGHT_LIB_GAMEVIEW || StateManager.currentStateType == StateType.FIGHTING || StateManager.currentStateType == StateType.LITTLEGAME) {
      return;
    }
    this._masterGraduate = ComponentFactory.Instance.creatComponentByStylename("academyCommon.graduate.masterGraduate");
    this._masterGraduate.setName(param1);
    this._masterGraduate.show();
  }

  showAcademyPreviewFrame(): void {
    var _loc1_: boolean = PlayerManager.Instance.Self.apprenticeshipState != AcademyManager.MASTER_FULL_STATE && PlayerManager.Instance.Self.apprenticeshipState != AcademyManager.APPRENTICE_STATE;
    if (PlayerManager.Instance.Self.Grade >= 20) {
      PreviewFrameManager.Instance.createsPreviewFrame(LanguageMgr.GetTranslation("ddt.manager.showAcademyPreviewFrame.masterFree"), "asset.PreviewFrame.PreviewContent", "view.common.apprenticeAcademyPreviewFrame", "view.common.masterAcademyPreviewFrame.PreviewScroll", $m(AcademyManager.Instance, "recommends"), _loc1_);
    }
    else {
      PreviewFrameManager.Instance.createsPreviewFrame(LanguageMgr.GetTranslation("ddt.manager.showAcademyPreviewFrame.masterFree"), "asset.PreviewFrame.PreviewContent", "view.common.masterAcademyPreviewFrame", "view.common.masterAcademyPreviewFrame.PreviewScroll", $m(AcademyManager.Instance, "recommends"), _loc1_);
    }
  }

  showRecommendAcademyPreviewFrame(): void {
    if (PlayerManager.Instance.Self.Grade >= 20) {
      PreviewFrameManager.Instance.createsPreviewFrame(LanguageMgr.GetTranslation("ddt.manager.showAcademyPreviewFrame.masterFree"), "asset.PreviewFrame.PreviewContent", "view.common.apprenticeAcademyPreviewFrame", "view.common.masterAcademyPreviewFrame.PreviewScroll");
    }
    else {
      PreviewFrameManager.Instance.createsPreviewFrame(LanguageMgr.GetTranslation("ddt.manager.showAcademyPreviewFrame.masterFree"), "asset.PreviewFrame.PreviewContent", "view.common.masterAcademyPreviewFrame", "view.common.masterAcademyPreviewFrame.PreviewScroll");
    }
  }

}
$class(AcademyFrameManager, "ddt.manager.AcademyFrameManager", {
  fields(this: AcademyFrameManager) {
    this._academyRegisterFrame ??= null;
    this._myAcademyMasterFrame ??= null;
    this._myAcademyApprenticeFrame ??= null;
    this._academyMasterMainFrame ??= null;
    this._academyApprenticeMainFrame ??= null;
    this._academyRequestMasterFrame ??= null;
    this._academyAnswerMasterFrame ??= null;
    this._academyAnswerApprenticeFrame ??= null;
    this._apprenticeGraduate ??= null;
    this._masterGraduate ??= null;
  },
});
