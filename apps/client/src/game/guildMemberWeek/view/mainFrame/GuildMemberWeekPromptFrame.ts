// Gerado de `guildMemberWeek/view/mainFrame/GuildMemberWeekPromptFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { GuildMemberWeekManager } from "../../manager/GuildMemberWeekManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class GuildMemberWeekPromptFrame extends BaseAlerFrame {
  declare _txt: FilterFrameText;
  declare _Rankingtxt: FilterFrameText;
  declare _YesButton: TextButton;

  constructor() {
    super();
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._txt = ComponentFactory.Instance.creatComponentByStylename("guildMemberWeek.alert.txt");
    this._Rankingtxt = ComponentFactory.Instance.creatComponentByStylename("guildMemberWeek.alertRanking.txt");
    this._Rankingtxt.text = String(GuildMemberWeekManager.instance.model.MyRanking);
    this._YesButton = ComponentFactory.Instance.creatComponentByStylename("ddtstore.HelpFrame.EnterBtn");
    this._YesButton.text = LanguageMgr.GetTranslation("ok");
    this._YesButton.x = (430 - this._YesButton.width) / 2;
    this._YesButton.y = 118;
    this.addToContent(this._txt);
    this.addToContent(this._Rankingtxt);
    this.addToContent(this._YesButton);
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this._YesButton.addEventListener(MouseEvent.CLICK, $m(this, "__yesClickHander"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this._YesButton.removeEventListener(MouseEvent.CLICK, $m(this, "__yesClickHander"));
  }

  setPromptFrameTxt(param1: string): void {
    this._txt.htmlText = param1;
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      GuildMemberWeekManager.instance.CloseShowTop10PromptFrame();
    }
  }

  __yesClickHander(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    GuildMemberWeekManager.instance.CloseShowTop10PromptFrame();
  }

  dispose(): void {
    this.removeEvents();
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    ObjectUtils.disposeAllChildren(this);
    super.dispose();
    this._Rankingtxt = null;
    this._txt = null;
    this._YesButton = null;
    if (this._YesButton) {
      ObjectUtils.disposeObject(this._YesButton);
    }
    this._YesButton = null;
  }

}
$class(GuildMemberWeekPromptFrame, "guildMemberWeek.view.mainFrame.GuildMemberWeekPromptFrame", {
  fields(this: GuildMemberWeekPromptFrame) {
    this._txt ??= null;
    this._Rankingtxt ??= null;
    this._YesButton ??= null;
  },
});
