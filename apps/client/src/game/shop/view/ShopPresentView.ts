// Gerado de `shop/view/ShopPresentView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ChatFriendListPanel } from "../../ddt/view/chat/ChatFriendListPanel";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ShopController } from "../ShopController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";

export class ShopPresentView extends Sprite {
  declare _frame: BaseAlerFrame;
  declare _friendList: ChatFriendListPanel;
  declare _comBtn: BaseButton;
  declare _controller: ShopController;
  declare _bg: Bitmap;
  declare _nameTxt: FilterFrameText;
  declare _textArea: TextArea;

  constructor() {
    super();
    $init(this);
  }

  setup(param1: ShopController): void {
    this._controller = param1;
    this.init();
  }

  init(): void {
    this._friendList = new ChatFriendListPanel();
    this._frame = ComponentFactory.Instance.creatComponentByStylename("shop.PresentViewFrame");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.shop.PresentBg");
    this._comBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PresentViewCombo");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("shop.PresentViewFriendName");
    this._textArea = ComponentFactory.Instance.creatComponentByStylename("shop.PresentViewTextArea");
    var _loc1_: AlertInfo = new AlertInfo("", LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    _loc1_.moveEnable = false;
    this._frame.info = _loc1_;
    PositionUtils.setPos(this._friendList, "shop.PresentViewFriendListPos");
    this._nameTxt.maxChars = 25;
    this._friendList.visible = false;
    this._friendList.setup($m(this, "doSelected"));
    this._textArea.maxChars = 300;
    this._frame.addToContent(this._bg);
    this._frame.addToContent(this._nameTxt);
    this._frame.addToContent(this._textArea);
    this._frame.addToContent(this._friendList);
    this._frame.addToContent(this._comBtn);
    this._comBtn.addEventListener(MouseEvent.CLICK, $m(this, "__comBtnClickHandler"));
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this.addChild(this._frame);
  }

  __comBtnClickHandler(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    this._friendList.visible = true;
    this._frame.addToContent(this._friendList);
  }

  __frameEventHandler(param1: FrameEvent): void {
    var _loc2_: string = null;
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        _loc2_ = FilterWordManager.filterWrod(this._textArea.text);
        if (this._nameTxt.text == "") {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIPresentView.give"));
          return;
        }
        if (FilterWordManager.IsNullorEmpty(this._nameTxt.text)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIPresentView.space"));
          return;
        }
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
          return;
        }
        this._controller.presentItems(this._controller.model.allItems, _loc2_, this._nameTxt.text);
        this._controller.model.clearAllitems();
        break;
    }
    this.dispose();
  }

  doSelected(param1: string, param2: number = 0): void {
    param2 = +param2;
    this._nameTxt.text = param1;
    if (this._friendList.parent) {
      this._friendList.parent.removeChild(this._friendList);
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this._comBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__comBtnClickHandler"));
    this._frame.dispose();
    this._frame = null;
    this._friendList = null;
    this._comBtn = null;
    this._bg = null;
    this._nameTxt = null;
    this._textArea = null;
  }

}
$class(ShopPresentView, "shop.view.ShopPresentView", {
  fields(this: ShopPresentView) {
    this._frame ??= null;
    this._friendList ??= null;
    this._comBtn ??= null;
    this._controller ??= null;
    this._bg ??= null;
    this._nameTxt ??= null;
    this._textArea ??= null;
  },
});
