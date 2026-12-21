// Gerado de `im/AddBlackFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { AddFriendFrame } from "./AddFriendFrame";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { IMController } from "./IMController";

export class AddBlackFrame extends AddFriendFrame {
  constructor() {
    super();
  }

  initContainer(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("tank.view.im.AddBlackListFrame.titleText");
    this._alertInfo.submitEnabled = false;
    this.info = this._alertInfo;
    this._inputText = ComponentFactory.Instance.creat("textinput");
    this._inputText.maxChars = AddFriendFrame.MAX_CHAES;
    this.addToContent(this._inputText);
    this._explainText = ComponentFactory.Instance.creat("IM.TextStyle");
    this._explainText.text = LanguageMgr.GetTranslation("tank.view.im.AddFriendFrame.name");
    this.addToContent(this._explainText);
    this._hintText = ComponentFactory.Instance.creat("IM.TextStyleII");
    this._hintText.text = LanguageMgr.GetTranslation("tank.view.im.AddBlackListFrame.chat");
    this.addToContent(this._hintText);
  }

  submit(): void {
    if (this._name == "" || this._name == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IMControl.addNullFriend"));
      return;
    }
    this.hide();
    IMController.Instance.addBlackList(this._name);
  }

  dispose(): void {
    super.dispose();
  }

}
$class(AddBlackFrame, "im.AddBlackFrame", {
  implements: [Disposeable],
});
