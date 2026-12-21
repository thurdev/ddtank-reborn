// Gerado de `consortion/view/selfConsortia/BadgeShopPanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { BadgeShopList } from "./BadgeShopList";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { BadgeInfoManager } from "../../../ddt/manager/BadgeInfoManager";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";

export class BadgeShopPanel extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _levelBtn1: SelectedButton;
  declare _levelBtn2: SelectedButton;
  declare _levelBtn3: SelectedButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _list: BadgeShopList;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.shopBadge.bg");
    this.addChild(this._bg);
    this._levelBtn1 = ComponentFactory.Instance.creatComponentByStylename("consortion.levelBtn1");
    this._levelBtn2 = ComponentFactory.Instance.creatComponentByStylename("consortion.levelBtn2");
    this._levelBtn3 = ComponentFactory.Instance.creatComponentByStylename("consortion.levelBtn3");
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._levelBtn1);
    this._btnGroup.addSelectItem(this._levelBtn2);
    this._btnGroup.addSelectItem(this._levelBtn3);
    this._btnGroup.selectIndex = 0;
    this._levelBtn1.displacement = this._levelBtn2.displacement = this._levelBtn3.displacement = false;
    this.addChild(this._levelBtn1);
    this.addChild(this._levelBtn2);
    this.addChild(this._levelBtn3);
    this._list = new BadgeShopList();
    this._list.setList(BadgeInfoManager.instance.getBadgeInfoByLevel(1, 3));
    PositionUtils.setPos(this._list, "consortiaBadgeList.pos");
    this.addChild(this._list);
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "onSelectChange"));
  }

  onSelectChange(param1: Event): void {
    switch (this._btnGroup.selectIndex) {
      case 0:
        this._list.setList(BadgeInfoManager.instance.getBadgeInfoByLevel(1, 3));
        break;
      case 1:
        this._list.setList(BadgeInfoManager.instance.getBadgeInfoByLevel(4, 7));
        break;
      case 2:
        this._list.setList(BadgeInfoManager.instance.getBadgeInfoByLevel(8, 10));
        break;
      default:
        this._list.setList(BadgeInfoManager.instance.getBadgeInfoByLevel(1, 3));
    }
    SoundManager.instance.playButtonSound();
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._levelBtn1);
    this._levelBtn1 = null;
    ObjectUtils.disposeObject(this._levelBtn2);
    this._levelBtn2 = null;
    ObjectUtils.disposeObject(this._levelBtn3);
    this._levelBtn3 = null;
    ObjectUtils.disposeObject(this._btnGroup);
    this._btnGroup = null;
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BadgeShopPanel, "consortion.view.selfConsortia.BadgeShopPanel", {
  implements: [Disposeable],
  fields(this: BadgeShopPanel) {
    this._bg ??= null;
    this._levelBtn1 ??= null;
    this._levelBtn2 ??= null;
    this._levelBtn3 ??= null;
    this._btnGroup ??= null;
    this._list ??= null;
  },
});
