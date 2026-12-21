// Gerado de `ddt/view/enthrall/Validate17173.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { EnthrallManager } from "../../manager/EnthrallManager";
import { navigateToURL } from "@ddt/flash/net/functions";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class Validate17173 extends Frame {
  declare _bg: Bitmap;
  declare _okBtn: TextButton;

  constructor() {
    super();
    this.addEvent();
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
  }

  init(): void {
    super.init();
    this._bg = ComponentFactory.Instance.creat("asset.core.view.enthrall.Alert");
    this.addToContent(this._bg);
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("core.simplebt");
    this._okBtn.y = this._bg.y + this._bg.height + 20;
    this._okBtn.x = 165;
    this._okBtn.text = LanguageMgr.GetTranslation("tank.view.enthrallCheckFrame.checkBtn");
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__check"));
    this.addToContent(this._okBtn);
    this.titleText = LanguageMgr.GetTranslation("tank.view.enthrallCheckFrame.checkTitle");
  }

  __check(param1: MouseEvent): void {
    if (ExternalInterface.available) {
      ExternalInterface.call("setFlashCall");
    }
    if (EnthrallManager.getInstance().interfaceID == 1) {
      navigateToURL(new URLRequest("http://mygame.17173.com/ddt/fcm/"), "_blank");
    }
    else if (EnthrallManager.getInstance().interfaceID == 2) {
      navigateToURL(new URLRequest("http://fcm.duowan.com"), "_blank");
    }
    else if (EnthrallManager.getInstance().interfaceID == 3) {
      navigateToURL(new URLRequest("http://www.kaixin001.com/interface/realid.php?newpage=1"), "_blank");
    }
    else if (EnthrallManager.getInstance().interfaceID == 4) {
      navigateToURL(new URLRequest("http://youxi.baidu.com/i/my_info.xhtml?gid=108"), "_blank");
    }
    else if (EnthrallManager.getInstance().interfaceID == 5) {
      navigateToURL(new URLRequest("http://account.changyou.com/quickRegister/QuickRegDetail.jsp"), "_blank");
    }
    this.dispose();
  }

  clear(): void {
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.hide();
    }
  }

  hide(): void {
    this.clear();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  dispose(): void {
    this.hide();
    this.removeEvent();
    this._okBtn.dispose();
    this._bg = null;
    super.dispose();
  }

}
$class(Validate17173, "ddt.view.enthrall.Validate17173", {
  fields(this: Validate17173) {
    this._bg ??= null;
    this._okBtn ??= null;
  },
});
