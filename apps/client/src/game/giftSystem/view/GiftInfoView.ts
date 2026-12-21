// Gerado de `giftSystem/view/GiftInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { GiftBannerView } from "./GiftBannerView";
import type { GiftAndRecord } from "./giftAndRecord/GiftAndRecord";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class GiftInfoView extends Sprite {
  declare _banner: GiftBannerView;
  declare _giftAndRecord: GiftAndRecord;
  declare _info: PlayerInfo;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._banner = ComponentFactory.Instance.creatCustomObject("giftBannerView");
    this._giftAndRecord = ComponentFactory.Instance.creatCustomObject("giftAndRecord");
    this.addChild(this._banner);
    this.addChild(this._giftAndRecord);
  }

  set info(param1: PlayerInfo) {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    this._banner.info = this._info;
    this._giftAndRecord.info = this._info;
  }

  initEvent(): void {
  }

  removeEvent(): void {
  }

  dispose(): void {
    this.removeEvent();
    if (this._banner) {
      this._banner.dispose();
    }
    this._banner = null;
    if (this._giftAndRecord) {
      this._giftAndRecord.dispose();
    }
    this._giftAndRecord = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GiftInfoView, "giftSystem.view.GiftInfoView", {
  implements: [Disposeable],
  fields(this: GiftInfoView) {
    this._banner ??= null;
    this._giftAndRecord ??= null;
    this._info ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly",
});
