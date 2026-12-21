// Gerado de `roomLoading/view/RoomLoadingItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { RoomPlayerEvent } from "../../room/events/RoomPlayerEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { ShowCharacter } from "../../ddt/view/character/ShowCharacter";
import type { RoomPlayer } from "../../room/model/RoomPlayer";
import type { Point } from "@ddt/flash/geom/Point";

export class RoomLoadingItem extends Sprite {
  declare _bg: Bitmap;
  declare _teamBg: ScaleFrameImage;
  declare _okIcon: Bitmap;
  declare _nameTxt: FilterFrameText;
  declare _loadingMc: MovieClip;
  declare _percTxt: FilterFrameText;
  declare _character: ShowCharacter;
  declare _figure: Sprite;
  declare _id: number;
  declare _info: RoomPlayer;

  static readonly COLORS: any[] = ["blue", "red"];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.roomLoading.blankBgAsset");
    this.addChild(this._bg);
  }

  set info(param1: RoomPlayer) {
    var _loc2_: Point = null;
    _loc2_ = null;
    var _loc3_: Point = null;
    this._info = param1;
    if (this._info) {
      this._teamBg = ComponentFactory.Instance.creatComponentByStylename("asset.roomLoading.loadingTeamBgAsset");
      this.addChild(this._teamBg);
      this._character = param1.character;
      this._info.character.y = 0;
      this._info.character.x = 0;
      this._character.showGun = false;
      this._character.show(false, -1);
      this._character.scaleX = -1;
      this._character.setShowLight(false, null);
      this._character.stopAnimation();
      this._figure = new Sprite();
      this._figure.x = 6;
      this._figure.y = 6;
      this._figure.addChild(this._character);
      this._figure.scrollRect = ComponentFactory.Instance.creatCustomObject("asset.roomLoading.figureRect");
      if (this._info.playerInfo.getSuitsType() == 1) {
        _loc2_ = ComponentFactory.Instance.creatCustomObject("asset.roomLoading.figurePos1");
      }
      else {
        _loc2_ = ComponentFactory.Instance.creatCustomObject("asset.roomLoading.figurePos2");
      }
      this._character.x = _loc2_.x;
      this._character.y = _loc2_.y;
      this.addChild(this._figure);
      this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("roomloading.nameTxt");
      this.addChild(this._nameTxt);
      this._percTxt = ComponentFactory.Instance.creatComponentByStylename("roomloading.progressTxt");
      this.addChild(this._percTxt);
      this._nameTxt.text = String(this._info.playerInfo.NickName);
      this._percTxt.text = "0%";
      this._loadingMc = ComponentFactory.Instance.creat("asset.roomLoading.loadingMcAsset");
      this.addChild(this._loadingMc);
      _loc3_ = ComponentFactory.Instance.creatCustomObject("room.roomLoading.loadingPos");
      this._loadingMc.x = _loc3_.x;
      this._loadingMc.y = _loc3_.y;
      this._teamBg.setFrame(this._info.team);
      this._info.addEventListener(RoomPlayerEvent.PROGRESS_CHANGE, $m(this, "__progress"));
    }
  }

  get info(): RoomPlayer {
    return this._info;
  }

  get height(): number {
    return this._bg.height;
  }

  __progress(param1: RoomPlayerEvent): void {
    this._percTxt.text = String(int(this._info.progress)) + "%";
    if (this._info.progress > 99 && !this._okIcon) {
      this._okIcon = ComponentFactory.Instance.creatBitmap("asset.roomLoading.OKIconAsset");
      this.addChild(this._okIcon);
      this._percTxt.visible = false;
      this._loadingMc.visible = false;
    }
  }

  dispose(): void {
    if (this._info) {
      this._info.removeEventListener(RoomPlayerEvent.PROGRESS_CHANGE, $m(this, "__progress"));
    }
    this._info = null;
    if (this._character != null && this._figure != null && this._figure.contains(this._character)) {
      this._figure.removeChild(this._character);
    }
    this._character = null;
    if (this._figure) {
      this.removeChild(this._figure);
    }
    this._figure = null;
    this.removeChild(this._bg);
    this._bg.bitmapData.dispose();
    this._bg = null;
    ObjectUtils.disposeAllChildren(this);
    this._loadingMc = null;
    this._nameTxt = null;
    this._okIcon = null;
    this._percTxt = null;
    this._teamBg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(RoomLoadingItem, "roomLoading.view.RoomLoadingItem", {
  implements: [Disposeable],
  fields(this: RoomLoadingItem) {
    this._bg ??= null;
    this._teamBg ??= null;
    this._okIcon ??= null;
    this._nameTxt ??= null;
    this._loadingMc ??= null;
    this._percTxt ??= null;
    this._character ??= null;
    this._figure ??= null;
    this._id ??= 0;
    this._info ??= null;
  },
  describe: "a:info:room.model::RoomPlayer:readwrite;a:height:Number:readonly",
});
