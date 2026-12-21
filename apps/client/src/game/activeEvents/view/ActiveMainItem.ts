// Gerado de `activeEvents/view/ActiveMainItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ActiveConductEvent } from "../ActiveConductEvent";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { ActiveEventsInfo } from "../data/ActiveEventsInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class ActiveMainItem extends Sprite {
  declare _info: ActiveEventsInfo;
  declare _isSelect: boolean;
  declare _itemBg: Bitmap;
  declare _iconHot: Bitmap;
  declare _iconNew: Bitmap;
  declare _text: FilterFrameText;

  constructor() {
    super();
    $init(this);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this.removeEvent();
    this._info = null;
    this._itemBg = null;
    this._text = null;
    this._iconNew = null;
    this._iconHot = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get info(): ActiveEventsInfo {
    return this._info;
  }

  set info(param1: ActiveEventsInfo) {
    this._info = param1;
    this.init();
    this.setText();
  }

  set selectState(param1: boolean) {
    this._itemBg.visible = param1;
    this._isSelect = param1;
    this.setText();
  }

  setText(): void {
    if (!this._info) {
      return;
    }
    this._text.text = this._info.Title;
    if (this._isSelect) {
      this._text.setFrame(2);
    }
    else {
      this._text.setFrame(1);
    }
    this.updatIconPos();
  }

  updatIconPos(): void {
    if (this._text.width < 190) {
      this._iconHot.x = this._iconNew.x = this._text.x + this._text.width;
      this._iconHot.y = this._text.y - 5;
      this._iconNew.y = this._iconHot.y + 10;
    }
    else {
      this._iconHot.x = this._iconNew.x = this._text.width / 2 - 30;
      this._iconHot.y = this._text.y + this._text.height / 2;
      this._iconNew.y = this._iconHot.y + 10;
    }
  }

  _mouseClickHd(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._itemBg.visible = true;
    this._isSelect = true;
    this._text.setFrame(2);
    this.updatIconPos();
    this.dispatchEvent(new ActiveConductEvent(ActiveConductEvent.ONLINK, this._info));
  }

  _mouseOutHd(param1: MouseEvent): void {
    if (!this._isSelect) {
      this._itemBg.visible = false;
      this._text.setFrame(1);
      this.updatIconPos();
      this.setText();
    }
  }

  _mouseOverHd(param1: MouseEvent): void {
    this._itemBg.visible = true;
    this._text.setFrame(2);
    this.updatIconPos();
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "_mouseOverHd"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "_mouseOutHd"));
    this.addEventListener(MouseEvent.CLICK, $m(this, "_mouseClickHd"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "_mouseOverHd"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "_mouseOutHd"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "_mouseClickHd"));
  }

  init(): void {
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(0, 0, 270, 40);
    this.graphics.endFill();
    this.buttonMode = true;
    this._itemBg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.btnBg");
    this._itemBg.visible = false;
    this.addChild(this._itemBg);
    this._iconHot = ComponentFactory.Instance.creatBitmap("asset.activeEvents.iconHot");
    this.addChild(this._iconHot);
    this._iconNew = ComponentFactory.Instance.creatBitmap("asset.activeEvents.iconNew");
    this.addChild(this._iconNew);
    this._text = ComponentFactory.Instance.creatComponentByStylename("activeEvents.activeTitleText");
    this.addChild(this._text);
    this.addEvent();
    if (this._info.Type == 1) {
      this._iconNew.visible = false;
      this._iconHot.visible = true;
    }
    else if (this._info.Type == 2) {
      this._iconNew.visible = true;
      this._iconHot.visible = false;
    }
    else {
      this._iconHot.visible = false;
      this._iconNew.visible = false;
    }
  }

}
$class(ActiveMainItem, "activeEvents.view.ActiveMainItem", {
  implements: [Disposeable],
  fields(this: ActiveMainItem) {
    this._info ??= null;
    this._isSelect = false;
    this._itemBg ??= null;
    this._iconHot ??= null;
    this._iconNew ??= null;
    this._text ??= null;
  },
  describe: "a:info:activeEvents.data::ActiveEventsInfo:readwrite;a:selectState:Boolean:writeonly",
});
