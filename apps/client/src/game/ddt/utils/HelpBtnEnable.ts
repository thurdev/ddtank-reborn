// Gerado de `ddt/utils/HelpBtnEnable.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PlayerManager } from "../manager/PlayerManager";
import { LanguageMgr } from "../manager/LanguageMgr";
import { MessageTipManager } from "../manager/MessageTipManager";
import { Helpers } from "./Helpers";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ITipedDisplay } from "../../com/pickgliss/ui/core/ITipedDisplay";

export class HelpBtnEnable {
  declare _hasForbiddenDic: Dictionary;

  static instance: HelpBtnEnable = null;

  constructor(param1: inner) {
    $init(this);
  }

  static getInstance(): HelpBtnEnable {
    if (!HelpBtnEnable.instance) {
      HelpBtnEnable.instance = new HelpBtnEnable(new inner());
    }
    return HelpBtnEnable.instance;
  }

  showTipsByGrade(param1: number, param2: string, param3: boolean = true): boolean {
    param1 |= 0;
    if (PlayerManager.Instance.Self.Grade < param1) {
      if (param3) {
        param2 = LanguageMgr.GetTranslation(param2, param1);
      }
      MessageTipManager.getInstance().show(param2);
      return false;
    }
    return true;
  }

  addMouseOverTips(param1: ITipedDisplay, param2: number, param3: string = "tips.open", param4: boolean = true, param5: boolean = true, param6: boolean = true): void {
    param2 |= 0;
    if (PlayerManager.Instance.Self.Grade < param2 && param6) {
      param5 && Helpers.grey($as(param1, DisplayObject));
      this._hasForbiddenDic.set(param1.name, true);
      if (param4) {
        param3 = LanguageMgr.GetTranslation(param3, param2);
      }
      param1.tipData = param3;
      param1.tipDirctions = "7,0";
      param1.tipStyle = "ddt.view.tips.OneLineTip";
      ShowTipManager.Instance.addTip(param1);
      ($as(param1, InteractiveObject)).addEventListener(MouseEvent.CLICK, $m(this, "onClick"), false, 1);
      if ($is(param1, BaseButton)) {
        ($as(param1, BaseButton)).enable = false;
      }
      ($as(param1, InteractiveObject)).mouseEnabled = true;
    }
    else {
      this.removeMouseOverTips(param1);
    }
  }

  removeMouseOverTips(param1: ITipedDisplay): void {
    if (param1 == null) {
      return;
    }
    Helpers.colorful($as(param1, DisplayObject));
    this._hasForbiddenDic.delete(param1.name);
    ShowTipManager.Instance.removeTip(param1);
    ($as(param1, InteractiveObject)).removeEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    if ($is(param1, BaseButton)) {
      ($as(param1, BaseButton)).enable = true;
    }
  }

  onClick(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
  }

  isForbidden(param1: ITipedDisplay): boolean {
    if (this._hasForbiddenDic.get(param1.name)) {
      return true;
    }
    return false;
  }

}
$class(HelpBtnEnable, "ddt.utils.HelpBtnEnable", {
  fields(this: HelpBtnEnable) {
    this._hasForbiddenDic ??= null;
    this._hasForbiddenDic = new Dictionary();
  },
});

class inner {
  constructor() {
    $init(this);
  }

}
$class(inner, "ddt.utils.inner");
