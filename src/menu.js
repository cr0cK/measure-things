import * as Config from 'resource:///org/gnome/shell/misc/config.js';
import * as BoxPointer from 'resource:///org/gnome/shell/ui/boxpointer.js';

// GNOME Shell 51 takes the animation of a menu's open() and close() as {animate}, where 49 and
// 50 take a BoxPointer.PopupAnimation: each reads the other's argument wrongly.
const AT_ONCE = parseInt(Config.PACKAGE_VERSION) >= 51 ? {animate: false} : BoxPointer.PopupAnimation.NONE;

/** Opens a menu without its animation. */
export function openAtOnce(menu) {
    menu.open(AT_ONCE);
}

/** Closes a menu without its animation, so it is hidden as soon as this returns; a null menu is skipped. */
export function closeAtOnce(menu) {
    menu?.close(AT_ONCE);
}
