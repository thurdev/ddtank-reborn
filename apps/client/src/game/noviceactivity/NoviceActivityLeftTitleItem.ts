// Gerado de `noviceactivity/NoviceActivityLeftTitleItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { DisplayUtils } from "../com/pickgliss/utils/DisplayUtils";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";

export class NoviceActivityLeftTitleItem extends Sprite {
  declare _index: number;
  declare _bg: ScaleFrameImage;
  declare _titlefield: FilterFrameText;
  declare _title: string;
  declare _selected: boolean;

  constructor() {
    super();
    $init(this);
    this.buttonMode = true;
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("noviceactivity.leftitem.bg");
    this._titlefield = ComponentFactory.Instance.creatComponentByStylename("noviceactivity.leftitem.titleTxt");
    DisplayUtils.setFrame(this._bg, !!this._selected ? int(int(int(2))) : int(int(int(1))));
    this.addChild(this._bg);
    this._titlefield.htmlText = "<b>·</b> " + this._title;
    this.addChild(this._titlefield);
  }

  setInfo(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._index = param1;
    this._title = LanguageMgr.GetTranslation("noviceactivity.leftView.title.txt" + param2);
    this.initView();
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    DisplayUtils.setFrame(this._bg, !!this._selected ? int(int(int(2))) : int(int(int(1))));
    DisplayUtils.setFrame(this._titlefield, !!this._selected ? int(int(int(2))) : int(int(int(1))));
  }

  get index(): number {
    return this._index;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._titlefield);
    this._titlefield = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NoviceActivityLeftTitleItem, "noviceactivity.NoviceActivityLeftTitleItem", {
  implements: [Disposeable],
  fields(this: NoviceActivityLeftTitleItem) {
    this._index ??= 0;
    this._bg ??= null;
    this._titlefield ??= null;
    this._title ??= null;
    this._selected = false;
  },
  describe: "a:selected:Boolean:readwrite;a:index:int:readonly",
});
