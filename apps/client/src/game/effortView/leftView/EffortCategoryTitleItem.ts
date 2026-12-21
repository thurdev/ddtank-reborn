// Gerado de `effortView/leftView/EffortCategoryTitleItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre, $statics, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class EffortCategoryTitleItem extends Sprite {
  declare _bg: ScaleFrameImage;
  declare _title: FilterFrameText;
  declare _titleII: FilterFrameText;
  declare _isExpand: boolean;
  declare _currentType: number;

  static readonly EXPAND: string = "Expand";
  static readonly SHRINK: string = "shrink";
  declare static FULL: string;
  declare static INTEGRATION: string;
  declare static PART: string;
  declare static TASK: string;
  declare static DUNGEON: string;
  declare static FIGHT: string;
  declare static HONOR: string;

  constructor(param1: number) {
    param1 |= 0;
    var $pre__currentType: number = 0;
    $pre__currentType = param1;
    super(...$pre(new.target, { "_currentType": $pre__currentType }, []) as []);
    $init(this);
    this.init();
    this.initEvent();
    this.initTitle();
  }

  init(): void {
    this.buttonMode = true;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortMainFrame.EffortCategoryTitleItemBG");
    this._bg.mouseEnabled = true;
    this._bg.setFrame(1);
    this.addChild(this._bg);
    this._title = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortMainFrame.EffortCategoryTitleText_1");
    this._title.visible = true;
    this.addChild(this._title);
    this._titleII = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortMainFrame.EffortCategoryTitleText_2");
    this._titleII.visible = false;
    this.addChild(this._titleII);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
  }

  initTitle(): void {
    var _loc1_: string = this.getTypeTitle(this._currentType);
    this._title.text = _loc1_;
    this._titleII.text = _loc1_;
    this._title.mouseEnabled = false;
    this._titleII.mouseEnabled = false;
  }

  __itemOut(param1: MouseEvent): void {
    if (!this._isExpand) {
      this._bg.setFrame(1);
    }
  }

  __itemOver(param1: MouseEvent): void {
    if (!this._isExpand) {
      this._bg.setFrame(2);
    }
  }

  set selectState(param1: boolean) {
    this._isExpand = param1;
    this.updateSelectState();
  }

  updateSelectState(): void {
    if (this._isExpand) {
      this._bg.setFrame(3);
      this._titleII.visible = true;
      this._title.visible = false;
    }
    else {
      this._bg.setFrame(1);
      this._titleII.visible = false;
      this._title.visible = true;
    }
  }

  getTypeTitle(param1: number): string {
    param1 |= 0;
    switch (param1) {
      case 0:
        return EffortCategoryTitleItem.FULL;
      case 1:
        return EffortCategoryTitleItem.PART;
      case 2:
        return EffortCategoryTitleItem.TASK;
      case 3:
        return EffortCategoryTitleItem.DUNGEON;
      case 4:
        return EffortCategoryTitleItem.FIGHT;
      case 5:
        return EffortCategoryTitleItem.INTEGRATION;
      case 6:
        return EffortCategoryTitleItem.HONOR;
      default:
        return "null";
    }
  }

  get contentHeight(): number {
    return int(this.height);
  }

  get isExpand(): boolean {
    return this._isExpand;
  }

  get currentType(): number {
    return this._currentType;
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__itemOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__itemOut"));
    this._bg.dispose();
  }

}
$class(EffortCategoryTitleItem, "effortView.leftView.EffortCategoryTitleItem", {
  implements: [Disposeable],
  fields(this: EffortCategoryTitleItem) {
    this._bg ??= null;
    this._title ??= null;
    this._titleII ??= null;
    this._isExpand ??= false;
    this._currentType ??= 0;
  },
  describe: "a:selectState:Boolean:writeonly;a:contentHeight:int:readonly;a:isExpand:Boolean:readonly;a:currentType:int:readonly",
});
$statics(EffortCategoryTitleItem, ["FULL","INTEGRATION","PART","TASK","DUNGEON","FIGHT","HONOR"], () => {
  EffortCategoryTitleItem.FULL = LanguageMgr.GetTranslation("tank.view.effort.EffortCategoryTitleItem.FULL");
  EffortCategoryTitleItem.INTEGRATION = LanguageMgr.GetTranslation("tank.view.effort.EffortCategoryTitleItem.INTEGRATION");
  EffortCategoryTitleItem.PART = LanguageMgr.GetTranslation("tank.view.effort.EffortCategoryTitleItem.PART");
  EffortCategoryTitleItem.TASK = LanguageMgr.GetTranslation("tank.view.effort.EffortCategoryTitleItem.TASK");
  EffortCategoryTitleItem.DUNGEON = LanguageMgr.GetTranslation("tank.view.effort.EffortCategoryTitleItem.DUNGEON");
  EffortCategoryTitleItem.FIGHT = LanguageMgr.GetTranslation("tank.view.effort.EffortCategoryTitleItem.FIGHT");
  EffortCategoryTitleItem.HONOR = LanguageMgr.GetTranslation("tank.view.effort.EffortCategoryTitleItem.HONOR");
});
