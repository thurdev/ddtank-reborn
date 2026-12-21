// Gerado de `consortion/view/club/ConsortionListItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Badge } from "../selfConsortia/Badge";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ConsortiaInfo } from "../../../ddt/data/ConsortiaInfo";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ConsortionListItem extends Sprite {
  declare _info: ConsortiaInfo;
  declare _selected: boolean;
  declare _consortionName: FilterFrameText;
  declare _chairMan: FilterFrameText;
  declare _count: FilterFrameText;
  declare _level: FilterFrameText;
  declare _exploit: FilterFrameText;
  declare _light: Bitmap;
  declare _badge: Badge;

  static ITEM_LIGHT_WIDTH: number = 480;
  static ITEM_HEIGHT: number = 30;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  get height(): number {
    return ConsortionListItem.ITEM_HEIGHT;
  }

  get width(): number {
    return ConsortionListItem.ITEM_LIGHT_WIDTH;
  }

  init(): void {
    this._badge = new Badge();
    this._consortionName = ComponentFactory.Instance.creatComponentByStylename("club.consortionName");
    this._chairMan = ComponentFactory.Instance.creatComponentByStylename("club.chairMan");
    this._count = ComponentFactory.Instance.creatComponentByStylename("club.count");
    this._level = ComponentFactory.Instance.creatComponentByStylename("club.level");
    this._exploit = ComponentFactory.Instance.creatComponentByStylename("club.exploit");
    this._light = ComponentFactory.Instance.creatBitmap("asset.club.Itemlight");
    this._light.visible = false;
    this.addChild(this._badge);
    this.addChild(this._consortionName);
    this.addChild(this._chairMan);
    this.addChild(this._count);
    this.addChild(this._level);
    this.addChild(this._exploit);
    this.addChild(this._light);
    PositionUtils.setPos(this._badge, "consortionClubItem.badge.pos");
  }

  set info(param1: ConsortiaInfo) {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    this._badge.badgeID = this._info.BadgeID;
    this._badge.visible = this._info.BadgeID > 0;
    this._consortionName.text = String(param1.ConsortiaName);
    this._chairMan.text = String(param1.ChairmanName);
    this._count.text = String(param1.Count);
    this._level.text = String(param1.Level);
    this._exploit.text = String(param1.Honor);
  }

  get info(): ConsortiaInfo {
    return this._info;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    this._light.visible = this._selected;
  }

  get selected(): boolean {
    return this._selected;
  }

  set light(param1: boolean) {
    if (this._selected) {
      return;
    }
    this._light.visible = param1;
  }

  set isApply(param1: boolean) {
    if (param1) {
      this.alpha = 0.5;
      this.mouseChildren = false;
      this.mouseEnabled = false;
      this._light.visible = false;
    }
    else {
      this.alpha = 1;
      this.mouseChildren = true;
      this.mouseEnabled = true;
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._consortionName = null;
    this._chairMan = null;
    this._count = null;
    this._level = null;
    this._exploit = null;
    this._light = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
  set width(value: any) { super.width = value; }
}
$class(ConsortionListItem, "consortion.view.club.ConsortionListItem", {
  implements: [Disposeable],
  fields(this: ConsortionListItem) {
    this._info ??= null;
    this._selected ??= false;
    this._consortionName ??= null;
    this._chairMan ??= null;
    this._count ??= null;
    this._level ??= null;
    this._exploit ??= null;
    this._light ??= null;
    this._badge ??= null;
  },
  describe: "a:height:Number:readonly;a:width:Number:readonly;a:info:ddt.data::ConsortiaInfo:readwrite;a:selected:Boolean:readwrite;a:light:Boolean:writeonly;a:isApply:Boolean:writeonly",
});
