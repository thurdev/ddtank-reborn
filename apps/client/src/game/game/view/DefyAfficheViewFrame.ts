// Gerado de `game/view/DefyAfficheViewFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { Event } from "@ddt/flash/events/Event";
import { PathManager } from "../../ddt/manager/PathManager";
import { ExternalInterfaceManager } from "../../ddt/manager/ExternalInterfaceManager";
import { ServerManager } from "../../ddt/manager/ServerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { RoomInfo } from "../../room/model/RoomInfo";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";

export class DefyAfficheViewFrame extends Frame {
  declare _defyAfficheTitBg: Bitmap;
  declare _defyAffichebtn: TextButton;
  declare _defyAffichebtn1: TextButton;
  declare _roomInfo: RoomInfo;
  declare _str: string;
  declare _textInput: TextInput;
  declare _titText: FilterFrameText;
  declare _titleInfoText: FilterFrameText;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._defyAfficheTitBg = null;
    this._defyAffichebtn = null;
    this._defyAffichebtn1 = null;
    this._textInput = null;
    this._titText = null;
    this._titleInfoText = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  inputCheck(): boolean {
    if (this._textInput.text != "") {
      if (FilterWordManager.isGotForbiddenWords(this._textInput.text, "name")) {
        MessageTipManager.getInstance().show("O anúncio contém caracteres proibidos");
        return false;
      }
    }
    return true;
  }

  set roomInfo(param1: RoomInfo) {
    this._roomInfo = param1;
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __alertSendDefy(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertSendDefy"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
        if (PlayerManager.Instance.Self.Money < 500) {
          _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.view.transfer.StoreIITransferBG.point"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND);
          _loc2_.moveEnable = false;
          _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__leaveToFill"));
          return;
        }
        this.handleString();
        this._str += this._textInput.text;
        SocketManager.Instance.out.sendDefyAffiche(this._str);
        this.dispose();
        break;
    }
  }

  __cancelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

  __leaveToFill(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertSendDefy"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
        LeavePageManager.leaveToFillPath();
    }
  }

  __okClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this.inputCheck()) {
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.DefyAfficheView.hint"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND);
    _loc2_.moveEnable = false;
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertSendDefy"));
  }

  __texeInput(param1: Event): void {
    var _loc2_: string = String(30 - this._textInput.text.length);
    this._titText.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.afficheTitText", _loc2_);
  }

  handleString(): void {
    var _loc1_: number = 0;
    this._str = "";
    this._str = "[" + PlayerManager.Instance.Self.NickName + "]";
    this._str += LanguageMgr.GetTranslation("tank.view.DefyAfficheView.afficheCaput");
    if (this._roomInfo.defyInfo) {
      _loc1_ = 0;
      while (_loc1_ < this._roomInfo.defyInfo[1].length) {
        this._str += "[" + this._roomInfo.defyInfo[1][_loc1_] + "]";
        _loc1_++;
      }
    }
    this._str += LanguageMgr.GetTranslation("tank.view.DefyAfficheView.afficheLast");
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._textInput.textField.addEventListener(Event.CHANGE, $m(this, "__texeInput"));
    this._defyAffichebtn.addEventListener(MouseEvent.CLICK, $m(this, "__okClick"));
    this._defyAffichebtn1.addEventListener(MouseEvent.CLICK, $m(this, "__cancelClick"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._defyAffichebtn.removeEventListener(MouseEvent.CLICK, $m(this, "__okClick"));
    this._defyAffichebtn1.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelClick"));
  }

  initView(): void {
    var _loc1_: SelfInfo = null;
    if (PathManager.solveExternalInterfaceEnabel()) {
      _loc1_ = PlayerManager.Instance.Self;
      ExternalInterfaceManager.sendToAgent(10, _loc1_.ID, _loc1_.NickName, ServerManager.Instance.zoneName);
    }
    this.titleText = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.affiche");
    this._defyAfficheTitBg = ComponentFactory.Instance.creatBitmap("asset.game.defyAfficheTitBg");
    this.addToContent(this._defyAfficheTitBg);
    this._titText = ComponentFactory.Instance.creatComponentByStylename("game.view.titleText");
    this._titText.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.afficheTitText", "12");
    this.addToContent(this._titText);
    this._titleInfoText = ComponentFactory.Instance.creatComponentByStylename("game.view.titleInfoText");
    this._titleInfoText.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.afficheInfoText");
    this.addToContent(this._titleInfoText);
    this._textInput = ComponentFactory.Instance.creatComponentByStylename("game.defyAfficheTextInput");
    this._textInput.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.afficheInfo");
    this.addToContent(this._textInput);
    this._defyAffichebtn = ComponentFactory.Instance.creatComponentByStylename("game.defyAffichebtn");
    this._defyAffichebtn.text = LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm");
    this.addToContent(this._defyAffichebtn);
    this._defyAffichebtn1 = ComponentFactory.Instance.creatComponentByStylename("game.defyAffichebtn1");
    this._defyAffichebtn1.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.cancel");
    this.addToContent(this._defyAffichebtn1);
  }

}
$class(DefyAfficheViewFrame, "game.view.DefyAfficheViewFrame", {
  fields(this: DefyAfficheViewFrame) {
    this._defyAfficheTitBg ??= null;
    this._defyAffichebtn ??= null;
    this._defyAffichebtn1 ??= null;
    this._roomInfo ??= null;
    this._str ??= null;
    this._textInput ??= null;
    this._titText ??= null;
    this._titleInfoText ??= null;
  },
  describe: "a:roomInfo:room.model::RoomInfo:writeonly",
});
