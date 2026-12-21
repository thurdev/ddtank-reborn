// Gerado de `org/aswing/KeyMap.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { KeyType } from "./KeyType";

/*
Copyright aswing.org, see the LICENCE.txt.
*/
/**
* KeyMap is a key definition -> action map.
* @see org.aswing.KeyDefinition
* @author iiley
*/
export class KeyMap {
  declare map: Dictionary;

  /**
  * Creates a key map.
  */
  constructor() {
    $init(this);
    this.map = new Dictionary();
  }

  /**
  * Registers a key definition -> action pair to the map. If same key definition is already
  * in the map, it will be replaced with the new one.
  * @param key the key definition.
  * @param action the aciton function
  */
  registerKeyAction(key: KeyType, action: Function): void {
    var codec: string = KeyMap.getCodec(key);
    var list: any[] = this.map.get(codec);
    if (list == null) {
      list = new Array();
    }
    list.push(new KeyAction(key, action));
    this.map.set(codec, list);
  }

  /**
  * Unregisters a key and its action value.
  * @param key the key and its value to be unrigesterd.
  */
  unregisterKeyAction(key: KeyType, action: Function): void {
    var codec: string = KeyMap.getCodec(key);
    var list: any[] = this.map.get(codec);
    if (list) {
      for (var i: number = 0; i < list.length; i++) {
        var ka: KeyAction = list[i];
        if (ka.action == action) {
          list.splice(i, 1);
          i--;
        }
      }
    }
  }

  /**
  * Returns the action from the key defintion.
  * @param key the key definition
  * @return the action.
  * @see #getCodec()
  */
  getKeyAction(key: KeyType): Function {
    return this.getKeyActionWithCodec(KeyMap.getCodec(key));
  }

  getKeyActionWithCodec(codec: string): Function {
    var list: any[] = this.map.get(codec);
    if (list != null && list.length > 0) {
      return list[list.length - 1].action;
    }
    return null;
  }

  /**
  * Fires a key action with key sequence.
  * @return whether or not a key action fired with this key sequence.
  */
  fireKeyAction(keySequence: any[]): boolean {
    var codec: string = KeyMap.getCodecWithKeySequence(keySequence);
    var action: Function = this.getKeyActionWithCodec(codec);
    if (action != null) {
      action();
      return true;
    }
    return false;
  }

  /**
  * Returns whether the key definition is already registered.
  * @param key the key definition
  */
  containsKey(key: KeyType): boolean {
    return this.map.get(KeyMap.getCodec(key)) != null;
  }

  /**
  * Returns the codec of a key definition, same codec means same key definitions.
  * @param key the key definition
  * @return the codec of specified key definition
  */
  static getCodec(key: KeyType): string {
    return KeyMap.getCodecWithKeySequence(key.getCodeSequence());
  }

  /**
  * Returns the codec of a key sequence.
  * @param keySequence the key sequence
  * @return the codec of specified key sequence
  */
  static getCodecWithKeySequence(keySequence: any[]): string {
    return keySequence.join("|");
  }

}
$class(KeyMap, "org.aswing.KeyMap", {
  fields(this: KeyMap) {
    this.map ??= null;
  },
});

class KeyAction {
  declare key: KeyType;
  declare action: Function;

  constructor(key: KeyType, action: Function) {
    $init(this);
    this.key = key;
    this.action = action;
  }

}
$class(KeyAction, "org.aswing.KeyAction", {
  fields(this: KeyAction) {
    this.key ??= null;
    this.action ??= null;
  },
});
