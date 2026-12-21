// Gerado de `quest/InfoCollectViewMail.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each } from "@ddt/flash/as3";
import { InfoCollectView } from "./InfoCollectView";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { SoundManager } from "../ddt/manager/SoundManager";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class InfoCollectViewMail extends InfoCollectView {
  declare DomainArray: any[];

  constructor() {
    super();
    this.Type = 1;
  }

  fillArgs(param1: URLVariables): URLVariables {
    $dset(param1, "mail", param1["input"]);
    return param1;
  }

  modifyView(): void {
    this._inputData.maxChars = 50;
  }

  addLabel(): void {
    this._dataLabel = ComponentFactory.Instance.creat("core.quest.infoCollect.Label");
    this._dataLabel.text = LanguageMgr.GetTranslation("ddt.quest.collectInfo.email");
  }

  updateHelper(param1: string): string {
    if (param1 == "") {
      return "";
    }
    if (param1.indexOf("@") < 0) {
      return "ddt.quest.collectInfo.notValidMailAddress";
    }
    var _loc2_: string = param1.substr(param1.indexOf("@") + 1);
    if (_loc2_.indexOf(".") < 0) {
      return "ddt.quest.collectInfo.notValidMailAddress";
    }
    return "ddt.quest.collectInfo.validMailAddress";
  }

  cansearch(param1: string): boolean {
    var _loc2_: string = null;
    for (_loc2_ of $each(this.DomainArray)) {
      if (_loc2_ == param1) {
        return true;
      }
    }
    return false;
  }

  __onSendBtn(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    if (this._inputData.text.length < 1) {
      this.alert("ddt.quest.collectInfo.noMail");
      return;
    }
    this.sendData();
  }

}
$class(InfoCollectViewMail, "quest.InfoCollectViewMail", {
  fields(this: InfoCollectViewMail) {
    this.DomainArray = ["163.com", "qq.com"];
  },
});
