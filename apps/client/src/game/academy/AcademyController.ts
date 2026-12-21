// Gerado de `academy/AcademyController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { AcademyModel } from "./AcademyModel";
import { AcademyView } from "./view/AcademyView";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { AcademyManager } from "../ddt/manager/AcademyManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { ChatManager } from "../ddt/manager/ChatManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { AcademyEvent } from "./AcademyEvent";
import { StateType } from "../ddt/states/StateType";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { AcademyPlayerInfo } from "../ddt/data/player/AcademyPlayerInfo";
import type { AcademyMemberListAnalyze } from "../ddt/data/analyze/AcademyMemberListAnalyze";

export class AcademyController extends BaseStateView {
  declare _model: AcademyModel;
  declare _view: AcademyView;
  declare _chatFrame: Sprite;

  constructor() {
    super();
  }

  prepare(): void {
    super.prepare();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this.init();
    MainToolBar.Instance.show();
    this.loadAcademyMemberList(AcademyManager.ACADEMY, this._model.state, 1, "", true);
    if (PlayerManager.Instance.Self.apprenticeshipState != AcademyManager.NONE_STATE) {
      AcademyManager.Instance.myAcademy();
    }
  }

  init(): void {
    this._model = new AcademyModel();
    this._view = new AcademyView(this);
    this.addChild(this._view);
    ChatManager.Instance.state = ChatManager.CHAT_ACADEMY_VIEW;
    this._chatFrame = ChatManager.Instance.view;
    this.addChild(this._chatFrame);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._view);
    this._view = null;
    this._model = null;
    if (this._chatFrame && this._chatFrame.parent) {
      this._chatFrame.parent.removeChild(this._chatFrame);
    }
  }

  loadAcademyMemberList(param1: boolean = true, param2: boolean = false, param3: number = 1, param4: string = "", param5: boolean = false): void {
    param3 |= 0;
    AcademyManager.Instance.loadAcademyMemberList($m(this, "__loadAcademyMemberList"), param1, param2, param3, param4, 0, true, param5);
  }

  get model(): AcademyModel {
    return this._model;
  }

  set currentAcademyInfo(param1: AcademyPlayerInfo) {
    this._model.info = param1;
    this.dispatchEvent(new AcademyEvent(AcademyEvent.ACADEMY_PLAYER_CHANGE));
  }

  __loadAcademyMemberList(param1: AcademyMemberListAnalyze): void {
    this._model.list = param1.academyMemberList;
    this._model.totalPage = param1.totalPage;
    AcademyManager.Instance.isSelfPublishEquip = param1.isSelfPublishEquip;
    if (param1.isAlter) {
      AcademyManager.Instance.selfIsRegister = param1.selfIsRegister;
    }
    if (param1.selfDescribe && param1.selfDescribe != "") {
      AcademyManager.Instance.selfDescribe = param1.selfDescribe;
    }
    if (this._model.list.length != 0) {
      this.currentAcademyInfo = this._model.list[0];
    }
    this.dispatchEvent(new AcademyEvent(AcademyEvent.ACADEMY_UPDATE_LIST));
  }

  leaving(param1: BaseStateView): void {
    MainToolBar.Instance.hide();
    super.leaving(param1);
    this.dispose();
  }

  getType(): string {
    return StateType.ACADEMY_REGISTRATION;
  }

  getBackType(): string {
    return StateType.MAIN;
  }

}
$class(AcademyController, "academy.AcademyController", {
  fields(this: AcademyController) {
    this._model ??= null;
    this._view ??= null;
    this._chatFrame ??= null;
  },
  describe: "a:model:academy::AcademyModel:readonly;a:currentAcademyInfo:ddt.data.player::AcademyPlayerInfo:writeonly",
});
