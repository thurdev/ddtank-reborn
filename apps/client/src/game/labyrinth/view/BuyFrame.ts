// Gerado de `labyrinth/view/BuyFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LabyrinthManager } from "../LabyrinthManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class BuyFrame extends BaseAlerFrame {
  declare _selectedCheckButton: SelectedCheckButton;
  declare _content: FilterFrameText;
  declare _value: number;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this.info = new AlertInfo(LanguageMgr.GetTranslation("labyrinth.view.buyFrame.title"));
    this._content = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.BuyFrameContentText");
    this.addToContent(this._content);
    this._selectedCheckButton = ComponentFactory.Instance.creatComponentByStylename("ddt.labyrinth.LabyrinthFrame.BuyFrameSelectedCheckButton");
    this._selectedCheckButton.text = LanguageMgr.GetTranslation("labyrinth.view.buyFrame.SelectedCheckButtonText");
    this._selectedCheckButton.addEventListener(MouseEvent.CLICK, $m(this, "__onselectedCheckButtoClick"));
    this.addToContent(this._selectedCheckButton);
  }

  __onselectedCheckButtoClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    LabyrinthManager.Instance.buyFrameEnable = !this._selectedCheckButton.selected;
  }

  show(): void {
    this._content.text = LanguageMgr.GetTranslation("labyrinth.view.buyFrame.content", this._value);
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  set value(param1: number) {
    param1 |= 0;
    this._value = param1;
  }

  dispose(): void {
    if (this._selectedCheckButton) {
      this._selectedCheckButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onselectedCheckButtoClick"));
    }
    ObjectUtils.disposeObject(this._selectedCheckButton);
    this._selectedCheckButton = null;
    ObjectUtils.disposeObject(this._content);
    this._content = null;
    super.dispose();
  }

}
$class(BuyFrame, "labyrinth.view.BuyFrame", {
  fields(this: BuyFrame) {
    this._selectedCheckButton ??= null;
    this._content ??= null;
    this._value ??= 0;
  },
  describe: "a:value:int:writeonly",
});
