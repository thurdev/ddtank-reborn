// Gerado de `store/view/fusion/PreviewItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { PreviewItemCell } from "./PreviewItemCell";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { PreviewInfoII } from "../../data/PreviewInfoII";

export class PreviewItem extends Sprite {
  declare _cell: PreviewItemCell;
  declare rate_txt: FilterFrameText;
  declare title_txt: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    var _loc1_: MutipleImage = ComponentFactory.Instance.creatComponentByStylename("store.PreviewBG");
    this.addChild(_loc1_);
    this.rate_txt = ComponentFactory.Instance.creatComponentByStylename("store.PreviewSuccessRateTxt");
    this.addChild(this.rate_txt);
    this.title_txt = ComponentFactory.Instance.creatComponentByStylename("store.PreviewNameTxt");
    this.addChild(this.title_txt);
    this._cell = ComponentFactory.Instance.creatCustomObject("store.PreviewItemCell");
    this._cell.allowDrag = false;
    this.addChild(this._cell);
  }

  set info(param1: PreviewInfoII) {
    this._cell.info = param1.info;
    this.rate_txt.text = param1.rate <= 5 ? LanguageMgr.GetTranslation("store.fusion.preview.LowRate") : String(param1.rate) + "%";
    this.title_txt.text = String(param1.info.Name);
  }

  dispose(): void {
    if (this._cell) {
      ObjectUtils.disposeObject(this._cell);
    }
    this._cell = null;
    if (this.rate_txt) {
      ObjectUtils.disposeObject(this.rate_txt);
    }
    this.rate_txt = null;
    if (this.title_txt) {
      ObjectUtils.disposeObject(this.title_txt);
    }
    this.title_txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PreviewItem, "store.view.fusion.PreviewItem", {
  implements: [Disposeable],
  fields(this: PreviewItem) {
    this._cell ??= null;
    this.rate_txt ??= null;
    this.title_txt ??= null;
  },
  describe: "a:info:store.data::PreviewInfoII:writeonly",
});
