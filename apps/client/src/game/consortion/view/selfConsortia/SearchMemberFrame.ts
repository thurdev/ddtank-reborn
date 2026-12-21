// Gerado de `consortion/view/selfConsortia/SearchMemberFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";

export class SearchMemberFrame extends BaseAlerFrame {
  declare _searchBtn: SimpleBitmapButton;
  declare _inputText: FilterFrameText;
  declare _inputBg: Scale9CornerImage;

  static readonly SEARCH: string = "search";

  constructor() {
    super();
  }

  init(): void {
    super.init();
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("consortion.view.selfConsortia.SearchMemberFrame");
    _loc1_.showCancel = false;
    _loc1_.moveEnable = false;
    this.info = _loc1_;
    this._searchBtn = ComponentFactory.Instance.creatComponentByStylename("SearchMemberFrame.memberList.searchBtn");
    this._inputBg = ComponentFactory.Instance.creatComponentByStylename("SearchMemberFrame.memberList.TextInputBg");
    this._inputText = ComponentFactory.Instance.creatComponentByStylename("SearchMemberFrame.textInput");
    this._inputText.text = LanguageMgr.GetTranslation("consortion.view.selfConsortia.SearchMemberFrame.default");
    this.addToContent(this._inputBg);
    this.addToContent(this._searchBtn);
    this.addToContent(this._inputText);
    this.initEvent();
  }

  initEvent(): void {
    this._searchBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onSearchBtnClick"));
    this._inputText.addEventListener(MouseEvent.CLICK, $m(this, "__onInputTextClick"));
    this._inputText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextChange"));
  }

  removeEvent(): void {
    if (this._searchBtn) {
      this._searchBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onSearchBtnClick"));
    }
    if (this._inputText) {
      this._inputText.removeEventListener(MouseEvent.CLICK, $m(this, "__onInputTextClick"));
    }
    if (this._inputText) {
      this._inputText.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onTextChange"));
    }
  }

  __onSearchBtnClick(param1: MouseEvent): void {
    this.dispatchEvent(new FrameEvent(FrameEvent.ENTER_CLICK));
  }

  __onTextChange(param1: KeyboardEvent): void {
    if (this._inputText.text == LanguageMgr.GetTranslation("consortion.view.selfConsortia.SearchMemberFrame.default")) {
      this._inputText.text = "";
      return;
    }
    if (param1.keyCode == Keyboard.ENTER) {
      this.dispatchEvent(new FrameEvent(FrameEvent.ENTER_CLICK));
    }
  }

  __onInputTextClick(param1: MouseEvent): void {
    if (this._inputText.text == LanguageMgr.GetTranslation("consortion.view.selfConsortia.SearchMemberFrame.default")) {
      this._inputText.setSelection(0, this._inputText.text.length);
    }
  }

  getSearchText(): string {
    return this._inputText.text;
  }

  setFocus(): void {
    this._inputText.setFocus();
    this._inputText.setSelection(this._inputText.text.length, this._inputText.text.length);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._inputBg);
    this._inputBg = null;
    ObjectUtils.disposeObject(this._searchBtn);
    this._searchBtn = null;
    ObjectUtils.disposeObject(this._inputText);
    this._inputText = null;
    super.dispose();
  }

}
$class(SearchMemberFrame, "consortion.view.selfConsortia.SearchMemberFrame", {
  implements: [Disposeable],
  fields(this: SearchMemberFrame) {
    this._searchBtn ??= null;
    this._inputText ??= null;
    this._inputBg ??= null;
  },
});
