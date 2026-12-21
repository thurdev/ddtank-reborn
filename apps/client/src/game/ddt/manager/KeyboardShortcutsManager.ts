// Gerado de `ddt/manager/KeyboardShortcutsManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m } from "@ddt/flash/as3";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { TextField } from "@ddt/flash/text/TextField";
import { TextFieldType } from "@ddt/flash/text/TextFieldType";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { KeyStroke } from "../../org/aswing/KeyStroke";
import { SoundManager } from "./SoundManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BagAndInfoManager } from "../../bagAndInfo/BagAndInfoManager";
import { TaskManager } from "./TaskManager";
import { IMController } from "../../im/IMController";
import { SettingController } from "../../setting/controll/SettingController";
import { GotoPageController } from "../../gotopage/view/GotoPageController";
import { MailManager } from "../../email/manager/MailManager";
import { CalendarManager } from "../../calendar/CalendarManager";
import { StateManager } from "./StateManager";
import { StateType } from "../states/StateType";

export class KeyboardShortcutsManager {
  declare isProhibit_B: boolean;
  declare isProhibit_Q: boolean;
  declare isProhibit_F: boolean;
  declare isProhibit_G: boolean;
  declare isProhibit_H: boolean;
  declare isProhibit_T: boolean;
  declare isProhibit_R: boolean;
  declare isProhibit_S: boolean;
  declare isFullForbid: boolean;
  declare isProhibit_P: boolean;
  declare isAddEvent: boolean;
  declare isForbiddenSection: boolean;
  declare isProhibitNewHand_B: boolean;
  declare isProhibitNewHand_F: boolean;
  declare isProhibitNewHand_T: boolean;
  declare isProhibitNewHand_R: boolean;
  declare isProhibitNewHand_S: boolean;
  declare isProhibitNewHand_H: boolean;
  declare isProhibitNewHand_P: boolean;

  static readonly GAME_PREPARE: number = 1;
  static readonly GAME: number = 2;
  static readonly BAG: number = 3;
  static readonly FRIEND: number = 4;
  static readonly GAME_WAIT: number = 5;
  static _instance: KeyboardShortcutsManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): KeyboardShortcutsManager {
    if (KeyboardShortcutsManager._instance == null) {
      KeyboardShortcutsManager._instance = new KeyboardShortcutsManager();
    }
    return KeyboardShortcutsManager._instance;
  }

  setup(): void {
    if (this.isAddEvent) {
      StageReferance.stage.addEventListener(KeyboardEvent.KEY_UP, $m(this, "__onKeyDown"));
      this.isAddEvent = false;
    }
  }

  __onKeyDown(param1: KeyboardEvent): void {
    if (this.isFullForbid) {
      return;
    }
    if (this.isForbiddenSection) {
      this.getKeyboardShortcutsState();
    }
    if ($is(param1.target, TextField) && ($as(param1.target, TextField)).type == TextFieldType.INPUT) {
      return;
    }
    if (LayerManager.Instance.backGroundInParent) {
      this.closeCurrentFrame(param1.keyCode);
      return;
    }
    switch (param1.keyCode) {
      case KeyStroke.VK_B.getCode():
        if (this.isProhibit_B && this.isProhibitNewHand_B) {
          SoundManager.instance.play("003");
          StageReferance.stage.dispatchEvent(new MouseEvent(MouseEvent.MOUSE_DOWN));
          BagAndInfoManager.Instance.showBagAndInfo();
        }
        break;
      case KeyStroke.VK_Q.getCode():
        if (this.isProhibit_Q) {
          SoundManager.instance.play("003");
          TaskManager.switchVisible();
        }
        break;
      case KeyStroke.VK_F.getCode():
        if (this.isProhibit_F && this.isProhibitNewHand_F) {
          SoundManager.instance.play("003");
          IMController.Instance.switchVisible();
        }
        break;
      case KeyStroke.VK_G.getCode():
        if (this.isProhibit_G) {
          SoundManager.instance.play("003");
          IMController.Instance.alertPrivateFrame();
        }
        break;
      case KeyStroke.VK_H.getCode():
        if (this.isProhibit_H && this.isProhibitNewHand_H) {
          SoundManager.instance.play("003");
          SettingController.Instance.switchVisible();
        }
        break;
      case KeyStroke.VK_T.getCode():
        if (this.isProhibit_T && this.isProhibitNewHand_T) {
          SoundManager.instance.play("003");
          GotoPageController.Instance.switchVisible();
        }
        break;
      case KeyStroke.VK_R.getCode():
        if (this.isProhibit_R && this.isProhibitNewHand_R) {
          SoundManager.instance.play("003");
          MailManager.Instance.switchVisible();
        }
        break;
      case KeyStroke.VK_S.getCode():
        if (this.isProhibit_S && this.isProhibitNewHand_S) {
          SoundManager.instance.play("003");
          CalendarManager.getInstance().open();
        }
        break;
    }
  }

  closeCurrentFrame(param1: number): void {
    param1 >>>= 0;
    switch (param1) {
      case KeyStroke.VK_B.getCode():
        if (this.isProhibit_B && this.isProhibitNewHand_B && BagAndInfoManager.Instance.isShown) {
          SoundManager.instance.play("003");
          BagAndInfoManager.Instance.hideBagAndInfo();
        }
        break;
      case KeyStroke.VK_R.getCode():
        if (this.isProhibit_R && this.isProhibitNewHand_R && MailManager.Instance.isShow) {
          SoundManager.instance.play("003");
          MailManager.Instance.hide();
        }
        break;
      case KeyStroke.VK_H.getCode():
        if (this.isProhibit_H && SettingController.Instance.isShow) {
          SoundManager.instance.play("003");
          SettingController.Instance.hide();
        }
        break;
      case KeyStroke.VK_T.getCode():
        if (this.isProhibit_T && this.isProhibitNewHand_T && GotoPageController.Instance.isShow) {
          SoundManager.instance.play("003");
          GotoPageController.Instance.hide();
        }
        break;
      case KeyStroke.VK_Q.getCode():
        if (this.isProhibit_Q && TaskManager.isShow) {
          SoundManager.instance.play("003");
          TaskManager.switchVisible();
        }
        break;
      case KeyStroke.VK_S.getCode():
        if (this.isProhibit_S && this.isProhibitNewHand_S && CalendarManager.getInstance().isShow) {
          SoundManager.instance.play("003");
          CalendarManager.getInstance().close();
        }
        break;
      case KeyStroke.VK_Q.getCode():
        if (this.isProhibit_Q && TaskManager.isShow) {
          SoundManager.instance.play("003");
          TaskManager.switchVisible();
        }
        break;
    }
  }

  getKeyboardShortcutsState(): void {
    var _loc1_: string = StateManager.currentStateType;
    switch (_loc1_) {
      case StateType.FIGHT_LIB_GAMEVIEW:
      case StateType.FIGHTING:
      case StateType.LODING_TRAINER:
      case StateType.LOGIN:
      case StateType.CHURCH_ROOM:
      case StateType.HOT_SPRING_ROOM:
        this.isProhibit_B = false;
        this.isProhibit_Q = false;
        this.isProhibit_F = false;
        this.isProhibit_H = false;
        this.isProhibit_T = false;
        this.isProhibit_R = false;
        this.isProhibit_S = false;
        this.isProhibit_G = true;
        this.isProhibit_P = false;
        break;
      case StateType.AUCTION:
      case StateType.SHOP:
        this.isProhibit_B = false;
        this.isProhibit_Q = true;
        this.isProhibit_F = true;
        this.isProhibit_H = true;
        this.isProhibit_T = true;
        this.isProhibit_R = true;
        this.isProhibit_S = true;
        this.isProhibit_G = true;
        this.isProhibit_P = true;
        break;
      case StateType.TRAINER:
        this.isProhibit_B = false;
        this.isProhibit_Q = false;
        this.isProhibit_F = false;
        this.isProhibit_H = true;
        this.isProhibit_T = false;
        this.isProhibit_R = false;
        this.isProhibit_S = false;
        this.isProhibit_G = false;
        this.isProhibit_P = false;
        break;
      default:
        this.isProhibit_B = true;
        this.isProhibit_Q = true;
        this.isProhibit_F = true;
        this.isProhibit_H = true;
        this.isProhibit_T = true;
        this.isProhibit_R = true;
        this.isProhibit_S = true;
        this.isProhibit_G = true;
        this.isProhibit_P = true;
        break;
    }
  }

  forbiddenFull(): void {
    this.isFullForbid = true;
  }

  cancelForbidden(): void {
    this.isFullForbid = false;
  }

  forbiddenSection(param1: number, param2: boolean): void {
    param1 |= 0;
    this.isForbiddenSection = param2;
    switch (param1) {
      case KeyboardShortcutsManager.GAME_PREPARE:
        this.isProhibit_B = false;
        this.isProhibit_Q = true;
        this.isProhibit_F = true;
        this.isProhibit_H = false;
        this.isProhibit_T = false;
        this.isProhibit_R = false;
        this.isProhibit_S = false;
        this.isProhibit_P = false;
        break;
      case KeyboardShortcutsManager.GAME:
        this.isProhibit_B = false;
        this.isProhibit_Q = false;
        this.isProhibit_F = false;
        this.isProhibit_H = true;
        this.isProhibit_T = false;
        this.isProhibit_R = false;
        this.isProhibit_S = false;
        this.isProhibit_P = false;
        break;
      case KeyboardShortcutsManager.GAME_WAIT:
        this.isProhibit_B = true;
        this.isProhibit_Q = true;
        this.isProhibit_F = true;
        this.isProhibit_H = true;
        this.isProhibit_T = true;
        this.isProhibit_R = true;
        this.isProhibit_S = true;
        this.isProhibit_P = true;
        break;
    }
  }

  prohibitNewHandBag(param1: boolean): void {
    this.isProhibitNewHand_B = param1;
  }

  prohibitNewHandFriend(param1: boolean): void {
    this.isProhibitNewHand_F = param1;
  }

  prohibitNewHandChannel(param1: boolean): void {
    this.isProhibitNewHand_T = param1;
  }

  prohibitNewHandMail(param1: boolean): void {
    this.isProhibitNewHand_R = param1;
  }

  prohibitNewHandCalendar(param1: boolean): void {
    this.isProhibitNewHand_S = param1;
  }

  prohibitNewHandSeting(param1: boolean): void {
    this.isProhibitNewHand_H = param1;
  }

  prohibitNewHandPetsBag(param1: boolean): void {
    this.isProhibitNewHand_P = param1;
  }

}
$class(KeyboardShortcutsManager, "ddt.manager.KeyboardShortcutsManager", {
  fields(this: KeyboardShortcutsManager) {
    this.isProhibit_B ??= false;
    this.isProhibit_Q ??= false;
    this.isProhibit_F ??= false;
    this.isProhibit_G ??= false;
    this.isProhibit_H ??= false;
    this.isProhibit_T ??= false;
    this.isProhibit_R ??= false;
    this.isProhibit_S ??= false;
    this.isFullForbid ??= false;
    this.isProhibit_P ??= false;
    this.isAddEvent = true;
    this.isForbiddenSection = true;
    this.isProhibitNewHand_B = true;
    this.isProhibitNewHand_F = true;
    this.isProhibitNewHand_T = true;
    this.isProhibitNewHand_R = true;
    this.isProhibitNewHand_S = true;
    this.isProhibitNewHand_H = true;
    this.isProhibitNewHand_P = true;
  },
});
