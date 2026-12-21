// Gerado de `totem/view/TotemLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TotemManager } from "../TotemManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TotemLeftWindowView } from "./TotemLeftWindowView";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TotemDataVo } from "../data/TotemDataVo";

export class TotemLeftView extends Sprite {
  declare _windowBg: Bitmap;
  declare _pageBg: Bitmap;
  declare _pageTxtBg: Bitmap;
  declare _windowView: TotemLeftWindowView;
  declare _firstBtn: SimpleBitmapButton;
  declare _forwardBtn: SimpleBitmapButton;
  declare _nextBtn: SimpleBitmapButton;
  declare _lastBtn: SimpleBitmapButton;
  declare _pageTxt: FilterFrameText;
  declare _currentPage: number;
  declare _totalPage: number;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._windowBg = ComponentFactory.Instance.creatBitmap("asset.totem.leftView.windowBg");
    this._pageBg = ComponentFactory.Instance.creatBitmap("asset.totem.leftView.pageBg");
    this._pageTxtBg = ComponentFactory.Instance.creatBitmap("asset.totem.leftview.pageTxtBg");
    this._windowView = ComponentFactory.Instance.creatCustomObject("totemLeftWindowView");
    this._firstBtn = ComponentFactory.Instance.creatComponentByStylename("totem.leftView.page.firstBtn");
    this._forwardBtn = ComponentFactory.Instance.creatComponentByStylename("totem.leftView.page.forwardBtn");
    this._nextBtn = ComponentFactory.Instance.creatComponentByStylename("totem.leftView.page.nextBtn");
    this._lastBtn = ComponentFactory.Instance.creatComponentByStylename("totem.leftView.page.lastBtn");
    this._pageTxt = ComponentFactory.Instance.creatComponentByStylename("totem.leftView.pageTxt");
    var _loc1_: TotemDataVo = TotemManager.instance.getNextInfoById(PlayerManager.Instance.Self.totemId);
    if (!_loc1_) {
      this._currentPage = 5;
    }
    else {
      this._currentPage = _loc1_.Page;
    }
    this.showPage();
    this.addChild(this._windowBg);
    this.addChild(this._pageBg);
    this.addChild(this._pageTxtBg);
    this.addChild(this._windowView);
    this.addChild(this._firstBtn);
    this.addChild(this._forwardBtn);
    this.addChild(this._nextBtn);
    this.addChild(this._lastBtn);
    this.addChild(this._pageTxt);
  }

  initEvent(): void {
    this._firstBtn.addEventListener(MouseEvent.CLICK, $m(this, "changePage"));
    this._forwardBtn.addEventListener(MouseEvent.CLICK, $m(this, "changePage"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "changePage"));
    this._lastBtn.addEventListener(MouseEvent.CLICK, $m(this, "changePage"));
  }

  changePage(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: SimpleBitmapButton = $as(param1.currentTarget, SimpleBitmapButton);
    switch (_loc2_) {
      case this._firstBtn:
        this._currentPage = 1;
        break;
      case this._forwardBtn:
        --this._currentPage;
        if (this._currentPage < 1) {
          this._currentPage = 1;
        }
        break;
      case this._nextBtn:
        ++this._currentPage;
        if (this._currentPage > this._totalPage) {
          this._currentPage = this._totalPage;
        }
        break;
      case this._lastBtn:
        this._currentPage = this._totalPage;
    }
    this.showPage();
  }

  refreshView(param1: boolean): void {
    var _loc2_: TotemDataVo = null;
    var _loc3_: TotemDataVo = null;
    if (param1) {
      _loc2_ = TotemManager.instance.getNextInfoById(PlayerManager.Instance.Self.totemId);
      if (_loc2_ && _loc2_.Page != 1 && _loc2_.Layers == 1 && _loc2_.Location == 1) {
        this._windowView.refreshView(_loc2_, $m(this, "openSuccessAutoNextPage"));
      }
      else {
        this._windowView.refreshView(_loc2_);
        this.refreshPageBtn();
      }
    }
    else {
      _loc3_ = TotemManager.instance.getNextInfoById(PlayerManager.Instance.Self.totemId);
      this._windowView.openFailHandler(_loc3_);
    }
  }

  openSuccessAutoNextPage(): void {
    ++this._currentPage;
    this.showPage();
  }

  refreshPageBtn(): void {
    var _loc1_: number = TotemManager.instance.getTotemPointLevel(PlayerManager.Instance.Self.totemId);
    this._totalPage = int(_loc1_ / 70 + 1);
    this._totalPage = this._totalPage > 5 ? int(int(int(int(5)))) : int(int(int(int(this._totalPage))));
    if (this._currentPage == this._totalPage) {
      this._nextBtn.enable = false;
      this._lastBtn.enable = false;
    }
    else {
      this._nextBtn.enable = true;
      this._lastBtn.enable = true;
    }
    if (this._currentPage == 1) {
      this._firstBtn.enable = false;
      this._forwardBtn.enable = false;
    }
    else {
      this._firstBtn.enable = true;
      this._forwardBtn.enable = true;
    }
  }

  showPage(): void {
    this.refreshPageBtn();
    this._pageTxt.text = this._currentPage.toString();
    this._windowView.show(this._currentPage, TotemManager.instance.getNextInfoById(PlayerManager.Instance.Self.totemId), true);
  }

  removeEvent(): void {
    this._firstBtn.removeEventListener(MouseEvent.CLICK, $m(this, "changePage"));
    this._forwardBtn.removeEventListener(MouseEvent.CLICK, $m(this, "changePage"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "changePage"));
    this._lastBtn.removeEventListener(MouseEvent.CLICK, $m(this, "changePage"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._windowBg = null;
    this._pageBg = null;
    this._pageTxtBg = null;
    this._windowView = null;
    this._firstBtn = null;
    this._forwardBtn = null;
    this._nextBtn = null;
    this._lastBtn = null;
    this._pageTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemLeftView, "totem.view.TotemLeftView", {
  implements: [Disposeable],
  fields(this: TotemLeftView) {
    this._windowBg ??= null;
    this._pageBg ??= null;
    this._pageTxtBg ??= null;
    this._windowView ??= null;
    this._firstBtn ??= null;
    this._forwardBtn ??= null;
    this._nextBtn ??= null;
    this._lastBtn ??= null;
    this._pageTxt ??= null;
    this._currentPage = 1;
    this._totalPage = 1;
  },
});
