// Gerado de `game/view/experience/ExpLeftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { ExpFriendItem } from "./ExpFriendItem";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { BlurFilter } from "@ddt/flash/filters/BlurFilter";
import { GameManager } from "../../GameManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Player } from "../../model/Player";

export class ExpLeftView extends Sprite {
  declare _bigCharacter: Bitmap;
  declare _characterLight: MovieClip;
  declare _lightBg: Bitmap;
  declare _title: Bitmap;
  declare _bodyBg: Bitmap;
  declare _tabName: Bitmap;
  declare _tabExp: Bitmap;
  declare _tabExploit: Bitmap;
  declare _itemList: ExpFriendItem[];
  declare _playersList: Player[];
  declare _glowFilter: GlowFilter;
  declare _blurFilter: BlurFilter;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._itemList = [];
    this._glowFilter = new GlowFilter(16750848, 1, 3, 3, 1);
    this._blurFilter = new BlurFilter(5, 5);
    this._playersList = GameManager.Instance.Current.allias;
    this._title = ComponentFactory.Instance.creatBitmap("asset.experience.friendViewTitleBg");
    this._bodyBg = ComponentFactory.Instance.creatBitmap("asset.experience.friendViewBodyBg");
    this._tabName = ComponentFactory.Instance.creatBitmap("asset.experience.tabName");
    this._tabExp = ComponentFactory.Instance.creatBitmap("asset.experience.tabExp");
    this._tabExploit = ComponentFactory.Instance.creatBitmap("asset.experience.tabExploit");
    this._characterLight = ComponentFactory.Instance.creat("asset.experience.characterLight");
    this._lightBg = ComponentFactory.Instance.creatBitmap("asset.experience.characterLightBg");
    if (GameManager.Instance.Current.selfGamePlayer.isWin) {
      this._bigCharacter = new Bitmap(GameManager.Instance.Current.selfGamePlayer.character.winCharater.clone());
      PositionUtils.setPos(this._bigCharacter, "experience.LeftViewCharacterWinPos");
    }
    else {
      this._bigCharacter = new Bitmap(GameManager.Instance.Current.selfGamePlayer.character.charaterWithoutWeapon.clone());
      PositionUtils.setPos(this._bigCharacter, "experience.LeftViewCharacterLosePos");
    }
    this._bigCharacter.smoothing = true;
    this._bigCharacter.scaleX = -1.44;
    this._bigCharacter.scaleY = 1.44;
    PositionUtils.setPos(this._characterLight, "experience.LeftViewCharacterLightPos");
    this.addChild(this._lightBg);
    this.addChild(this._characterLight);
    this.addChild(this._bigCharacter);
    this.addChild(this._title);
    this.addChild(this._bodyBg);
    this.addChild(this._tabName);
    this.addChild(this._tabExp);
    this.addChild(this._tabExploit);
    var _loc2_: number = 0;
    while (_loc2_ < this._playersList.length) {
      this._itemList.push(new ExpFriendItem(this._playersList[_loc2_]));
      PositionUtils.setPos(this._itemList[_loc2_], "experience.FriendItemPos_" + String(_loc2_ + 1));
      this.addChild(this._itemList[_loc2_]);
      _loc2_++;
    }
    this.initEffect();
  }

  initEffect(): void {
    TweenMax.to(this._glowFilter, 0.8, { "startAt": { "color": 16750848 }, "color": 16737792, "yoyo": true, "repeat": -1, "onUpdate": $m(this, "updateFilter") });
    TweenMax.to(this._blurFilter, 0.8, { "startAt": { "blurX": 5, "blurY": 5 }, "blurX": 2, "blurY": 2, "yoyo": true, "repeat": -1 });
    TweenMax.to(this._characterLight, 0.8, { "startAt": { "alpha": 0 }, "alpha": 0.6, "yoyo": true, "repeat": -1 });
  }

  updateFilter(): void {
    this._characterLight.filters = [this._glowFilter, this._blurFilter];
  }

  dispose(): void {
    TweenMax.killTweensOf(this._glowFilter);
    if (this._characterLight && this._characterLight.parent) {
      this._characterLight.parent.removeChild(this._characterLight);
      this._characterLight = null;
    }
    if (this._bigCharacter && this._bigCharacter.parent) {
      this._bigCharacter.parent.removeChild(this._bigCharacter);
      this._bigCharacter = null;
    }
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
      this._title = null;
    }
    if (this._bodyBg) {
      ObjectUtils.disposeObject(this._bodyBg);
      this._bodyBg = null;
    }
    if (this._tabName) {
      ObjectUtils.disposeObject(this._tabName);
      this._tabName = null;
    }
    if (this._tabExp) {
      ObjectUtils.disposeObject(this._tabExp);
      this._tabExp = null;
    }
    if (this._tabExploit) {
      ObjectUtils.disposeObject(this._tabExploit);
      this._tabExploit = null;
    }
    ObjectUtils.disposeObject(this._lightBg);
    this._lightBg = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._itemList.length) {
      this._itemList[_loc1_].dispose();
      this._itemList[_loc1_] = null;
      _loc1_++;
    }
    this._blurFilter = null;
    this._glowFilter = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ExpLeftView, "game.view.experience.ExpLeftView", {
  implements: [Disposeable],
  fields(this: ExpLeftView) {
    this._bigCharacter ??= null;
    this._characterLight ??= null;
    this._lightBg ??= null;
    this._title ??= null;
    this._bodyBg ??= null;
    this._tabName ??= null;
    this._tabExp ??= null;
    this._tabExploit ??= null;
    this._itemList ??= null;
    this._playersList ??= null;
    this._glowFilter ??= null;
    this._blurFilter ??= null;
  },
});
