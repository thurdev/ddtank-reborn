// Gerado de `ddt/view/caddyII/badLuck/BadLuckView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { CaddyUpdate } from "../reader/CaddyUpdate";
import { SelectedButtonGroup } from "../../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { RouletteManager } from "../../../manager/RouletteManager";
import { CaddyEvent } from "../CaddyEvent";
import { PlayerPropertyEvent } from "../../../events/PlayerPropertyEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedButton } from "../../../../com/pickgliss/ui/controls/SelectedButton";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { CaddyBadLuckView } from "./CaddyBadLuckView";
import type { CaddyReadAwardsView } from "../reader/CaddyReadAwardsView";

export class BadLuckView extends Sprite {
  declare _bg1: Scale9CornerImage;
  declare _bg2: Bitmap;
  declare _awardBtn: SelectedButton;
  declare _badLuckBtn: SelectedButton;
  declare _group: SelectedButtonGroup;
  declare _lastTimeTxt: FilterFrameText;
  declare _myNumberTxt: FilterFrameText;
  declare _caddyBadLuckView: CaddyBadLuckView;
  declare _readView: CaddyReadAwardsView;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._bg1 = ComponentFactory.Instance.creatComponentByStylename("caddy.readAwardsBGI");
    this._bg2 = ComponentFactory.Instance.creatBitmap("asset.caddy.badLuck.MyNumberBG");
    this._group = new SelectedButtonGroup();
    this._awardBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.awardBtn");
    this._badLuckBtn = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.bacLuckBtn");
    this._group.addSelectItem(this._badLuckBtn);
    this._group.addSelectItem(this._awardBtn);
    this._caddyBadLuckView = ComponentFactory.Instance.creatCustomObject("card.CaddyBadLuckView");
    this._readView = ComponentFactory.Instance.creatCustomObject("caddy.CaddyReadAwardsView");
    this._lastTimeTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.lastTimeTxt");
    this._myNumberTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.MyNumberTxt");
    this.addChild(this._bg1);
    this.addChild(this._bg2);
    this.addChild(this._awardBtn);
    this.addChild(this._badLuckBtn);
    this.addChild(this._caddyBadLuckView);
    this.addChild(this._readView);
    this.addChild(this._lastTimeTxt);
    this.addChild(this._myNumberTxt);
    this._myNumberTxt.text = PlayerManager.Instance.Self.badLuckNumber.toString();
    this._group.selectIndex = 1;
    this._caddyBadLuckView.visible = false;
  }

  initEvents(): void {
    this._awardBtn.addEventListener(MouseEvent.CLICK, $m(this, "__awardBtnClick"));
    this._badLuckBtn.addEventListener(MouseEvent.CLICK, $m(this, "__badLuckBtnClick"));
    RouletteManager.instance.addEventListener(CaddyEvent.UPDATE_BADLUCK, $m(this, "__updateLastTime"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeBadLuckNumber"));
  }

  removeEvents(): void {
    this._awardBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__awardBtnClick"));
    this._badLuckBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__badLuckBtnClick"));
    RouletteManager.instance.removeEventListener(CaddyEvent.UPDATE_BADLUCK, $m(this, "__updateLastTime"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__changeBadLuckNumber"));
  }

  __awardBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._caddyBadLuckView.visible = false;
    this._readView.visible = true;
  }

  __badLuckBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._caddyBadLuckView.visible = true;
    this._readView.visible = false;
  }

  __updateLastTime(param1: CaddyEvent): void {
    this._lastTimeTxt.text = "Última atualização  " + param1.lastTime;
  }

  __changeBadLuckNumber(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("BadLuckNumber")) {
      if (PlayerManager.Instance.Self.badLuckNumber == 0) {
        this._myNumberTxt.text = PlayerManager.Instance.Self.badLuckNumber.toString();
      }
    }
  }

  update(): void {
    this._readView.update();
    this._myNumberTxt.text = PlayerManager.Instance.Self.badLuckNumber.toString();
  }

  dispose(): void {
    this.removeEvents();
    if (this._bg1) {
      ObjectUtils.disposeObject(this._bg1);
    }
    this._bg1 = null;
    if (this._bg2) {
      ObjectUtils.disposeObject(this._bg2);
    }
    this._bg2 = null;
    if (this._awardBtn) {
      ObjectUtils.disposeObject(this._awardBtn);
    }
    this._awardBtn = null;
    if (this._badLuckBtn) {
      ObjectUtils.disposeObject(this._badLuckBtn);
    }
    this._badLuckBtn = null;
    this._group = null;
    if (this._lastTimeTxt) {
      ObjectUtils.disposeObject(this._lastTimeTxt);
    }
    this._lastTimeTxt = null;
    if (this._myNumberTxt) {
      ObjectUtils.disposeObject(this._myNumberTxt);
    }
    this._myNumberTxt = null;
    if (this._caddyBadLuckView) {
      ObjectUtils.disposeObject(this._caddyBadLuckView);
    }
    this._caddyBadLuckView = null;
    if (this._readView) {
      ObjectUtils.disposeObject(this._readView);
    }
    this._readView = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BadLuckView, "ddt.view.caddyII.badLuck.BadLuckView", {
  implements: [Disposeable, CaddyUpdate],
  fields(this: BadLuckView) {
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._awardBtn ??= null;
    this._badLuckBtn ??= null;
    this._group ??= null;
    this._lastTimeTxt ??= null;
    this._myNumberTxt ??= null;
    this._caddyBadLuckView ??= null;
    this._readView ??= null;
  },
});
