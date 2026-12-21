// Gerado de `bagAndInfo/info/PlayerInfoEffortHonorView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { NewTitleManager } from "../../newTitle/NewTitleManager";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { NewTitleEvent } from "../../newTitle/event/NewTitleEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { NewTitleControl } from "../../newTitle/NewTitleControl";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { ComboBox } from "../../com/pickgliss/ui/controls/ComboBox";

export class PlayerInfoEffortHonorView extends Sprite {
  declare _nameChoose: ComboBox;
  declare _honorArray: any[];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._nameChoose = ComponentFactory.Instance.creatComponentByStylename("personInfoViewNameChoose");
    this.addChild(this._nameChoose);
    this._nameChoose.button.addEventListener(MouseEvent.CLICK, $m(this, "__buttonClick"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    NewTitleManager.instance.addEventListener("selectTitle", $m(this, "__onSelectTitle"));
    this.setlist(EffortManager.Instance.getHonorArray());
    this.update();
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("honor") == true) {
      if (PlayerManager.Instance.Self.honor != "") {
        this._nameChoose.textField.text = PlayerManager.Instance.Self.honor;
        NewTitleManager.instance.dispatchEvent(new NewTitleEvent("setSelectTitle"));
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("newTitleView.useTitleSuccessTxt", this._nameChoose.textField.text));
      }
      else {
        this._nameChoose.textField.text = LanguageMgr.GetTranslation("bagAndInfo.info.PlayerInfoEffortHonorView.selecting");
      }
    }
  }

  __buttonClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    NewTitleControl.instance.show();
  }

  update(): void {
    if (PlayerManager.Instance.Self.honor != "") {
      this._nameChoose.textField.text = PlayerManager.Instance.Self.honor;
    }
    else {
      this._nameChoose.textField.text = LanguageMgr.GetTranslation("bagAndInfo.info.PlayerInfoEffortHonorView.selecting");
    }
  }

  __onSelectTitle(event: NewTitleEvent): void {
    var _loc2_: string = event.data[0];
    if (_loc2_) {
      SocketManager.Instance.out.sendReworkRank(_loc2_);
    }
    else {
      SocketManager.Instance.out.sendReworkRank("");
      this._nameChoose.textField.text = LanguageMgr.GetTranslation("bagAndInfo.info.PlayerInfoEffortHonorView.selecting");
    }
  }

  setlist(param1: any[]): void {
    this._honorArray = [];
    this._honorArray = param1;
    if (!this._honorArray) {
      return;
    }
  }

  dispose(): void {
    NewTitleManager.instance.removeEventListener("selectTitle", $m(this, "__onSelectTitle"));
    this._nameChoose.button.removeEventListener(MouseEvent.CLICK, $m(this, "__buttonClick"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this._nameChoose.dispose();
    this._nameChoose = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PlayerInfoEffortHonorView, "bagAndInfo.info.PlayerInfoEffortHonorView", {
  implements: [Disposeable],
  fields(this: PlayerInfoEffortHonorView) {
    this._nameChoose ??= null;
    this._honorArray ??= null;
  },
});
