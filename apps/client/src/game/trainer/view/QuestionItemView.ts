// Gerado de `trainer/view/QuestionItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class QuestionItemView extends Sprite {
  declare _bmpSel: Bitmap;
  declare _imgIcon: ScaleFrameImage;
  declare _txtContext: FilterFrameText;
  declare _index: number;
  declare _filters: any[][];

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  get index(): number {
    return this._index;
  }

  setData(param1: number, param2: string): void {
    param1 |= 0;
    this._index = param1;
    this._imgIcon.setFrame(this._index);
    this._txtContext.text = param2;
  }

  initView(): void {
    this.mouseChildren = false;
    this.buttonMode = true;
    this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__mouseHandler"));
    this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__mouseHandler"));
    this.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseHandler"));
    this.addEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseHandler"));
    this._filters = [];
    this._filters.push([ComponentFactory.Instance.model.getSet("lightFilter")]);
    this._filters.push([ComponentFactory.Instance.model.getSet("trainer.question.redFilter")]);
    this._bmpSel = ComponentFactory.Instance.creatBitmap("asset.trainer.question.sel");
    this.addChild(this._bmpSel);
    this._imgIcon = ComponentFactory.Instance.creat("trainer.question.icon");
    this.addChild(this._imgIcon);
    this._txtContext = ComponentFactory.Instance.creat("trainer.question.context");
    this.addChild(this._txtContext);
  }

  __mouseHandler(param1: MouseEvent): void {
    switch (param1.type) {
      case MouseEvent.ROLL_OVER:
      case MouseEvent.MOUSE_UP:
        this.filters = this._filters[0];
        break;
      case MouseEvent.MOUSE_DOWN:
        this.filters = this._filters[1];
        break;
      case MouseEvent.ROLL_OUT:
        this.filters = null;
    }
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__mouseHandler"));
    this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__mouseHandler"));
    this.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseHandler"));
    this.removeEventListener(MouseEvent.MOUSE_UP, $m(this, "__mouseHandler"));
    ObjectUtils.disposeAllChildren(this);
    this._bmpSel = null;
    this._imgIcon = null;
    this._txtContext = null;
    this._filters = null;
    this.filters = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(QuestionItemView, "trainer.view.QuestionItemView", {
  implements: [Disposeable],
  fields(this: QuestionItemView) {
    this._bmpSel ??= null;
    this._imgIcon ??= null;
    this._txtContext ??= null;
    this._index ??= 0;
    this._filters ??= null;
  },
  describe: "a:index:int:readonly",
});
