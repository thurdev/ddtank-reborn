// Gerado de `ddt/manager/StateManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BaseStateView } from "../states/BaseStateView";
import { FadingBlock } from "../states/FadingBlock";
import { StateType } from "../states/StateType";
import { SocketManager } from "./SocketManager";
import { QueueManager } from "./QueueManager";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MenoryUtil } from "../utils/MenoryUtil";
import { EnthrallManager } from "./EnthrallManager";
import { ChatBugleView } from "../view/chat/ChatBugleView";
import { MailManager } from "../../email/manager/MailManager";
import { LoaderSavingManager } from "../../com/pickgliss/loader/LoaderSavingManager";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { Stage } from "@ddt/flash/display/Stage";
import type { IStateCreator } from "../states/IStateCreator";

export class StateManager {
  static dic: Dictionary = null;
  static root: Sprite = null;
  static current: BaseStateView = null;
  static next: BaseStateView = null;
  static _currentStateType: string = null;
  static getInGame_Step_1: boolean = false;
  static getInGame_Step_2: boolean = false;
  static getInGame_Step_3: boolean = false;
  static getInGame_Step_4: boolean = false;
  static getInGame_Step_5: boolean = false;
  static getInGame_Step_6: boolean = false;
  static getInGame_Step_7: boolean = false;
  static getInGame_Step_8: boolean = false;
  static _stage: Stage = null;
  static isShowFadingAnimation: boolean = true;
  static fadingBlock: FadingBlock = null;
  static _creator: IStateCreator = null;
  static _data: any = null;
  static _enterType: string = null;

  constructor() {
    $init(this);
  }

  static get currentStateType(): string {
    return StateManager._currentStateType;
  }

  static set currentStateType(param1: string) {
    StateManager._currentStateType = param1;
  }

  static get nextState(): BaseStateView {
    return StateManager.next;
  }

  static setup(param1: Sprite, param2: IStateCreator): void {
    StateManager.dic = new Dictionary();
    StateManager.root = param1;
    StateManager._creator = param2;
    StateManager.fadingBlock = new FadingBlock($m(StateManager, "addNextToStage"), $m(StateManager, "showLoading"));
  }

  static setState(param1: string = "default", param2: any = null, param3: number = 0): void {
    param3 |= 0;
    var _loc4_: BaseStateView = StateManager.getState(param1);
    if (param1 == StateType.ROOM_LIST && StateManager.current.getType() == StateType.MATCH_ROOM) {
      if (StateManager.getInGame_Step_1 && StateManager.getInGame_Step_2) {
        if (StateManager.getInGame_Step_3 && !StateManager.getInGame_Step_4) {
          SocketManager.Instance.out.sendErrorMsg("游戏步骤进行到3之后停止了");
        }
        else if (StateManager.getInGame_Step_4 && !StateManager.getInGame_Step_5) {
          SocketManager.Instance.out.sendErrorMsg("游戏步骤进行到4之后停止了");
        }
        else if (StateManager.getInGame_Step_5 && !StateManager.getInGame_Step_6) {
          SocketManager.Instance.out.sendErrorMsg("游戏步骤进行到5之后停止了");
        }
        else if (StateManager.getInGame_Step_6 && !StateManager.getInGame_Step_7) {
          SocketManager.Instance.out.sendErrorMsg("游戏步骤进行到6之后停止了");
        }
        else if (StateManager.getInGame_Step_7 && !StateManager.getInGame_Step_8) {
          SocketManager.Instance.out.sendErrorMsg("游戏步骤进行到7之后停止了");
        }
        StateManager.getInGame_Step_1 = StateManager.getInGame_Step_2 = StateManager.getInGame_Step_3 = StateManager.getInGame_Step_4 = StateManager.getInGame_Step_5 = StateManager.getInGame_Step_6 = StateManager.getInGame_Step_7 = StateManager.getInGame_Step_8 = false;
      }
    }
    StateManager._data = param2;
    StateManager._enterType = param1;
    if (_loc4_) {
      StateManager.setStateImp(_loc4_);
    }
    else {
      StateManager.createStateAsync(param1, $m(StateManager, "createCallbak"));
    }
  }

  static stopImidily(): void {
    StateManager.fadingBlock.stopImidily();
  }

  static createCallbak(param1: BaseStateView): void {
    if (param1) {
      StateManager.dic.set(param1.getType(), param1);
    }
    StateManager.setStateImp(param1);
  }

  static setStateImp(param1: BaseStateView): boolean {
    if (param1 == null) {
      return false;
    }
    if (param1.getType() != StateManager._enterType) {
      return false;
    }
    StateManager._enterType = "";
    if (param1 == StateManager.current || StateManager.next == param1) {
      StateManager.current.refresh();
      return false;
    }
    if (param1.check(StateManager.currentStateType)) {
      QueueManager.pause();
      StateManager.next = param1;
      if (!StateManager.next.prepared) {
        StateManager.next.prepare();
      }
      ShowTipManager.Instance.removeAllTip();
      LayerManager.Instance.clearnGameDynamic();
      if (StateManager.current) {
        StateManager.fadingBlock.setNextState(StateManager.next);
        StateManager.fadingBlock.update();
      }
      else {
        StateManager.addNextToStage();
      }
      return true;
    }
    return false;
  }

  static addNextToStage(): void {
    QueueManager.resume();
    if (StateManager.current) {
      StateManager.current.leaving(StateManager.next);
    }
    var _loc1_: BaseStateView = StateManager.current;
    StateManager.current = StateManager.next;
    StateManager.currentStateType = StateManager.current.getType();
    StateManager.next = null;
    StateManager.current.enter(_loc1_, StateManager._data);
    MenoryUtil.clearMenory();
    StateManager.root.addChild(StateManager.current.getView());
    StateManager.current.addedToStage();
    if (_loc1_) {
      if (_loc1_.getView().parent) {
        _loc1_.getView().parent.removeChild(_loc1_.getView());
      }
      _loc1_.removedFromStage();
    }
    if (StateManager.current.goBack()) {
      StateManager.fadingBlock.executed = false;
      StateManager.back();
    }
    EnthrallManager.getInstance().updateEnthrallView();
    ChatBugleView.instance.updatePos();
    MailManager.Instance.isOpenFromBag = false;
  }

  static showLoading(): void {
    if (LoaderSavingManager.hasFileToSave) {}
  }

  static back(): void {
    var _loc1_: string = null;
    if (StateManager.current != null) {
      _loc1_ = StateManager.current.getBackType();
      if (_loc1_ != "") {
        StateManager.setState(_loc1_);
      }
    }
  }

  static getState(param1: string): BaseStateView {
    return $as(StateManager.dic.get(param1), BaseStateView);
  }

  static createStateAsync(param1: string, param2: Function): void {
    StateManager._creator.createAsync(param1, param2);
  }

  static isExitGame(param1: string): boolean {
    return param1 != StateType.FIGHTING && param1 != StateType.MISSION_ROOM && param1 != StateType.FIGHT_LIB_GAMEVIEW;
  }

  static isExitRoom(param1: string): boolean {
    return param1 != StateType.FIGHTING && param1 != StateType.MATCH_ROOM && param1 != StateType.MISSION_ROOM && param1 != StateType.DUNGEON_ROOM && param1 != StateType.CHALLENGE_ROOM && param1 != StateType.ROOM_LOADING && param1 != StateType.FIGHT_LIB && param1 != StateType.TRAINER;
  }

}
$class(StateManager, "ddt.manager.StateManager");
