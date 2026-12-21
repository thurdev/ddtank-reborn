// Gerado de `worldboss/view/BuffItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { WorldBossRoomView } from "./WorldBossRoomView";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { WorldBossManager } from "../WorldBossManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { BitmapLoader } from "../../com/pickgliss/loader/BitmapLoader";
import type { WorldBossBuffInfo } from "../model/WorldBossBuffInfo";

export class BuffItem extends Component {
  declare _buffId: number;

  constructor(param1: number) {
    param1 |= 0;
    super();
    this._buffId = param1;
    this.initView();
  }

  initView(): void {
    var _loc1_: BitmapLoader = LoaderManager.Instance.creatLoader(WorldBossRoomView.getImagePath(this._buffId), BaseLoader.BITMAP_LOADER);
    _loc1_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__buffIconComplete"));
    LoaderManager.Instance.startLoad(_loc1_);
  }

  __buffIconComplete(param1: LoaderEvent): void {
    var _loc3_: Bitmap = null;
    if (param1.loader.isSuccess) {
      param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__buffIconComplete"));
      _loc3_ = $as(param1.loader.content, Bitmap);
      _loc3_.width = 50;
      _loc3_.height = 50;
      this.addChild(_loc3_);
    }
    this.tipStyle = "ddt.view.tips.OneLineTip";
    this.tipDirctions = "5,1";
    var _loc2_: WorldBossBuffInfo = WorldBossManager.Instance.bossInfo.getbuffInfoByID(this._buffId);
    this.tipData = _loc2_.name + ":" + LanguageMgr.GetTranslation("worldboss.buff.limit") + "\n" + _loc2_.decription;
  }

}
$class(BuffItem, "worldboss.view.BuffItem", {
  fields(this: BuffItem) {
    this._buffId ??= 0;
  },
});
